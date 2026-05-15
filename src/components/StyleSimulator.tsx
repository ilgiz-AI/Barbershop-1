import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Upload, Scissors, Loader2, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../lib/utils';
import { analyzeStyle, styleReferences } from '../services/aiService';

export function StyleSimulator() {
  const { t, language } = useLanguage();
  const [image, setImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState(t.simulator.styles[0]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [visualizedImage, setVisualizedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync selected style when language changes
  React.useEffect(() => {
    if (!t.simulator.styles.includes(selectedStyle)) {
      setSelectedStyle(t.simulator.styles[0]);
    }
  }, [language, t.simulator.styles, selectedStyle]);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setVisualizedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    setResult(null);
    setVisualizedImage(null);

    try {
      const response = await analyzeStyle(image, selectedStyle, language);
      setResult(response);
      // Simulate visual transformation by setting the original as "visualized" 
      // but we will apply a "Style" filter in the CSS to mock the professional look
      setVisualizedImage(image);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section id="ai-studio" className="py-24 md:py-40 px-6 md:px-12 bg-neutral-950/50 backdrop-blur-sm border-y border-gold/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-20 items-start">
          <div className="md:w-1/2">
            <p className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold mb-4">{t.simulator.subtitle}</p>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">{t.simulator.title}</h2>
            <p className="text-neutral-400 font-light mb-12 max-w-lg leading-relaxed">
              {t.simulator.description}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {t.simulator.styles.map((style) => (
                <button
                  key={style}
                  onClick={() => setSelectedStyle(style)}
                  className={cn(
                    "px-4 py-3 text-[10px] uppercase tracking-widest font-bold border transition-all",
                    selectedStyle === style 
                      ? "bg-gold text-black border-gold" 
                      : "bg-transparent text-neutral-500 border-neutral-800 hover:border-gold/30"
                  )}
                >
                  {style}
                </button>
              ))}
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 bg-neutral-900 border border-neutral-800 hover:border-gold/50 text-white px-6 py-4 flex items-center justify-center gap-3 transition-all"
              >
                <Upload size={18} className="text-gold" />
                <span className="text-[10px] uppercase tracking-widest font-bold">{t.simulator.upload}</span>
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleUpload} 
                accept="image/*" 
                className="hidden" 
              />
            </div>
          </div>

          <div className="md:w-1/2 w-full">
            <div className="grid grid-cols-1 gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* User Photo with Analysis */}
                <div className="aspect-[3/4] bg-neutral-900 border border-gold/20 relative overflow-hidden flex items-center justify-center group">
                  {image ? (
                    <>
                        <img 
                          src={image} 
                          alt="User Photo" 
                          referrerPolicy="no-referrer"
                          className={cn(
                            "w-full h-full object-cover transition-all duration-1000",
                            result ? "brightness-75 grayscale-[0.5]" : "opacity-80"
                          )} 
                        />
                      
                      {/* Analysis Grid Overlay */}
                      {isAnalyzing && (
                        <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
                          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(197,160,89,0.1)_0%,_transparent_70%)]" />
                          <svg className="absolute inset-0 w-full h-full opacity-30">
                            <defs>
                              <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#c5a059" strokeWidth="0.5"/>
                              </pattern>
                            </defs>
                            <rect width="100%" height="100%" fill="url(#grid)" />
                          </svg>
                          <motion.div 
                            initial={{ top: "-10%" }}
                            animate={{ top: "110%" }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                            className="absolute left-0 right-0 h-[2px] bg-gold shadow-[0_0_20px_rgba(197,160,89,1)] z-30"
                          />
                        </div>
                      )}

                      {result && (
                        <div className="absolute inset-0 flex items-center justify-center">
                           <div className="w-full h-full relative p-4">
                             {/* Decorative face mapping points */}
                             <div className="absolute top-1/4 left-1/3 w-1.5 h-1.5 bg-gold rounded-full shadow-[0_0_5px_gold] animate-pulse" />
                             <div className="absolute top-1/4 right-1/3 w-1.5 h-1.5 bg-gold rounded-full shadow-[0_0_5px_gold] animate-pulse" />
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-gold rounded-full shadow-[0_0_5px_gold] animate-pulse" />
                             <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-8 h-8 border border-gold/40 rounded-full" />
                           </div>
                        </div>
                      )}

                      <div className="absolute top-4 left-4 bg-black/80 px-2 py-1 text-[7px] uppercase tracking-widest text-gold border border-gold/20">
                        Camera Input
                      </div>
                    </>
                  ) : (
                    <div className="text-center p-8">
                       <Camera className="text-gold/20 w-8 h-8 mx-auto mb-4" />
                       <p className="text-neutral-600 text-[8px] uppercase tracking-widest">Wait for input</p>
                    </div>
                  )}
                </div>

                {/* Reference Visualization */}
                <div key={`ref-${selectedStyle}-${language}`} className="aspect-[3/4] bg-neutral-900 border border-gold/20 relative overflow-hidden flex items-center justify-center">
                  {selectedStyle && styleReferences[selectedStyle] ? (
                    <>
                      <img 
                        src={styleReferences[selectedStyle]} 
                        alt="Style Reference" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover animate-in fade-in zoom-in-95 duration-700"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          if (!target.src.includes('placeholder')) {
                            target.src = 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop';
                          }
                        }}
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent opacity-60" />
                      <div className="absolute bottom-4 left-4 right-4 bg-gold text-black p-2 text-center text-[8px] uppercase tracking-widest font-bold">
                        {language === 'ru' ? 'Образец' : language === 'ky' ? 'Үлгү' : 'Target'}: {selectedStyle}
                      </div>
                    </>
                  ) : (
                    <div className="text-center p-8">
                       <Scissors className="text-gold/20 w-8 h-8 mx-auto mb-4" />
                       <p className="text-neutral-600 text-[8px] uppercase tracking-widest">
                         {language === 'ru' ? 'Выберите стиль' : language === 'ky' ? 'Стиль тандаңыз' : 'Choose Style'}
                       </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Control / Result Area */}
              <div className="min-h-[100px]">
                {!result && image && !isAnalyzing && (
                  <button 
                    onClick={handleAnalyze}
                    className="w-full bg-gold text-black py-4 text-[10px] uppercase tracking-widest font-bold hover:bg-white transition-all shadow-xl"
                  >
                    Проанализировать совместимость с {selectedStyle}
                  </button>
                )}

                {isAnalyzing && (
                  <div className="text-center py-4">
                    <p className="text-gold uppercase tracking-[0.2em] text-[10px] font-bold animate-pulse">
                      {t.simulator.analyzing}
                    </p>
                  </div>
                )}

                {result && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-neutral-900 p-6 border border-gold/30"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <CheckCircle2 className="text-gold w-4 h-4" />
                      <h4 className="text-gold uppercase tracking-widest text-[9px] font-bold">
                        Вердикт стилиста
                      </h4>
                    </div>
                    <p className="text-white text-[13px] leading-relaxed font-light mb-4 italic">
                      "{result}"
                    </p>
                    <div className="flex gap-4">
                      <button 
                        onClick={() => {
                          setResult(null);
                        }}
                        className="text-neutral-500 hover:text-gold text-[8px] uppercase tracking-widest font-bold flex items-center gap-2"
                      >
                        <RefreshCw size={10} /> {language === 'ru' ? 'Попробовать снова' : 'Try again'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
