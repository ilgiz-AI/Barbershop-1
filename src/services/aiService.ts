import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const barbershopContext = `
Вы — виртуальный помощник премиального барбершопа "Особняк" в Москве. 
Ваша задача — помогать клиентам с вопросами о услугах, ценах, мастерах и записи.

Информация о барбершопе:
- Название: Особняк Барбершоп Москва
- Адрес: Москва, ул. Тверская, 12, стр. 1 (Особняк "Старый Город")
- Режим работы: Ежедневно с 10:00 до 22:00
- Телефон: +7 (495) 000-00-00

Услуги и цены:
- Стрижка у барбера: 3 500 ₽ (60 мин)
- Стрижка у топ-барбера: 5 000 ₽ (60 мин)
- Стрижка у шефа: 7 500 ₽ (90 мин)
- Бритье опасной бритвой: 3 000 ₽ (45 мин)
- Дизайн бороды: 2 500 ₽ (40 мин)
- Королевское бритье: 4 500 ₽ (60 мин)
- Детская стрижка: 2 800 ₽ (45 мин)
- Камуфляж седины: 2 000 ₽ (30 мин)

Наши мастера:
- Артём: Шеф-барбер (стаж 12 лет)
- Максим: Топ-барбер (стаж 8 лет)
- Игорь: Барбер (стаж 5 лет)

Стиль общения:
- Вежливый, профессиональный, премиальный, но дружелюбный.
- Отвечайте кратко и по делу.
- Если клиент хочет записаться, предложите нажать кнопку "Записаться" на сайте.
`;

export async function generateStyleImage(imageData: string, style: string) {
  try {
    const prompt = `A hyper-realistic professional portrait of the person in the provided image but with a new premium haircut: ${style}. 
    Maintain the same facial features, bone structure, and identity. 
    The style should be perfectly groomed as in a high-end Moscow barbershop. 
    Cinematic lighting, high resolution, 8k, photorealistic.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { text: prompt },
          {
            inlineData: {
              data: imageData.split(',')[1],
              mimeType: "image/jpeg"
            }
          }
        ]
      }
    });

    // In a real scenario with Imagen or similar, we'd get an image. 
    // Here we use Gemini's ability to describe or we can simulate the "Visualized" state.
    // For this applet, I will implement a flow that shows the "Transformation" visual.
    return response.text; 
  } catch (error) {
    console.error("AI Generation Error:", error);
    return null;
  }
}

export const styleReferences: Record<string, string> = {
  // Russian
  'Классический Фейд': 'https://images.unsplash.com/photo-1621605815841-28d9446e3a5a?q=80&w=800&auto=format&fit=crop',
  'Андеркат': 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop',
  'Кроп': 'https://images.unsplash.com/photo-1534346589587-9b51347279cd?q=80&w=800&auto=format&fit=crop',
  'Топ Кнот': 'https://images.unsplash.com/photo-1542156822-6924d1a71aba?q=80&w=800&auto=format&fit=crop',
  'Помпадур': 'https://images.unsplash.com/photo-1593702288056-7927b442d0fa?q=80&w=800&auto=format&fit=crop',
  'Classic Fade': 'https://images.unsplash.com/photo-1621605815841-28d9446e3a5a?q=80&w=800&auto=format&fit=crop',
  'Undercut': 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop',
  'Crop': 'https://images.unsplash.com/photo-1534346589587-9b51347279cd?q=80&w=800&auto=format&fit=crop',
  'Top Knot': 'https://images.unsplash.com/photo-1542156822-6924d1a71aba?q=80&w=800&auto=format&fit=crop',
  'Pompadour': 'https://images.unsplash.com/photo-1503910362362-f79b15580ad5?q=80&w=800&auto=format&fit=crop',
  
  // Kyrgyz
  'Классикалык Фейд': 'https://images.unsplash.com/photo-1621605815841-28d9446e3a5a?q=80&w=800&auto=format&fit=crop',
  // Explicitly add Kyrgyz keys (even if same as RU) to avoid any lookup issues
  'Андеркат ': 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop', // with space if exists
  'Андеркат': 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop',
  'Кроп': 'https://images.unsplash.com/photo-1534346589587-9b51347279cd?q=80&w=800&auto=format&fit=crop',
  'Топ Кнот': 'https://images.unsplash.com/photo-1542156822-6924d1a71aba?q=80&w=800&auto=format&fit=crop',
  'Помпадур': 'https://images.unsplash.com/photo-1503910362362-f79b15580ad5?q=80&w=800&auto=format&fit=crop',
};

export async function analyzeStyle(imageData: string, style: string, language: string = 'ru') {
  try {
    const prompt = `
      Вы — профессиональный арт-директор барбершопа. 
      Проанализируйте форму лица человека на фото. 
      Оцените, насколько ему подойдет стрижка: ${style}.
      Дайте экспертный совет из 3-4 предложений.
      Язык ответа: ${language.toUpperCase()}.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { text: prompt },
          {
            inlineData: {
              data: imageData.split(',')[1],
              mimeType: "image/jpeg"
            }
          }
        ]
      }
    });

    return response.text || "Не удалось провести анализ. Пожалуйста, попробуйте снова.";
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return "Не удалось провести анализ. Пожалуйста, убедитесь, что фото четкое и попробуйте снова.";
  }
}

export async function sendMessage(message: string, history: { role: 'user' | 'model', content: string }[], language: string = 'ru') {
  try {
    const formattedHistory = history.map(h => ({
      role: h.role,
      parts: [{ text: h.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...formattedHistory,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: `${barbershopContext}\n\nВАЖНО: Отвечайте на языке: ${language.toUpperCase()}.`,
        temperature: 0.7,
      },
    });

    return response.text || "Извините, произошла ошибка. Попробуйте еще раз.";
  } catch (error) {
    console.error("AI Service Error:", error);
    return "Произошла ошибка при обращении к ИИ. Пожалуйста, попробуйте позже.";
  }
}
