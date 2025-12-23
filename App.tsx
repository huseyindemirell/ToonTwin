import React, { useState, useRef } from 'react';
import { TOON_STYLES, AppState, ToonStyleId, ToonCategory } from './types';
import { generateToonVersion } from './services/geminiService';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    originalImage: null,
    generatedImage: null,
    selectedStyle: 'simpsons',
    isGenerating: false,
    error: null,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setState(prev => ({
          ...prev,
          originalImage: reader.result as string,
          generatedImage: null,
          error: null
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleStyleSelect = (styleId: ToonStyleId) => {
    setState(prev => ({ ...prev, selectedStyle: styleId }));
  };

  const handleGenerate = async () => {
    if (!state.originalImage) return;

    setState(prev => ({ ...prev, isGenerating: true, error: null }));

    try {
      const resultImage = await generateToonVersion(state.originalImage, state.selectedStyle);
      setState(prev => ({
        ...prev,
        generatedImage: resultImage,
        isGenerating: false
      }));
    } catch (err: any) {
      setState(prev => ({
        ...prev,
        isGenerating: false,
        error: err.message || "Failed to generate toon version. Please try again."
      }));
    }
  };

  const handleReset = () => {
    setState({
      originalImage: null,
      generatedImage: null,
      selectedStyle: 'simpsons',
      isGenerating: false,
      error: null
    });
  };

  const renderStyleGroup = (category: ToonCategory, title: string, subtitle: string) => {
    const styles = TOON_STYLES.filter(s => s.category === category);
    return (
      <div className="mb-8">
        <div className="mb-4 ml-1">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider">{title}</h4>
          <p className="text-slate-400 text-xs">{subtitle}</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {styles.map((style) => (
            <button
              key={style.id}
              onClick={() => handleStyleSelect(style.id)}
              className={`
                relative p-3 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-2 h-28 justify-center
                ${state.selectedStyle === style.id 
                  ? 'border-pink-500 bg-pink-500/10 shadow-[0_0_20px_rgba(236,72,153,0.3)] scale-[1.02]' 
                  : 'border-slate-700 hover:border-slate-500 bg-slate-800'
                }
              `}
              disabled={state.isGenerating}
            >
              <span className="text-3xl mb-1">{style.emoji}</span>
              <span className="text-xs font-bold text-center leading-tight text-slate-200">{style.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center py-10 px-4 font-sans text-slate-200">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-6xl font-bold mb-2 tracking-tight fun-font">
          <span className="text-white">Toon</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500">Twin</span>
        </h1>
        <p className="text-slate-400 text-lg">Feature Extraction & Style Transfer Pipeline</p>
      </header>

      <main className="w-full max-w-6xl bg-slate-800/50 backdrop-blur-sm rounded-3xl p-6 md:p-8 shadow-2xl border border-slate-700">
        
        {/* Step 1: Upload */}
        {!state.originalImage && (
          <div 
            onClick={triggerFileUpload}
            className="border-4 border-dashed border-slate-600 rounded-2xl h-80 flex flex-col items-center justify-center cursor-pointer hover:border-pink-500 hover:bg-slate-800 transition-all duration-300 group"
          >
            <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-slate-300">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
              </svg>
            </div>
            <p className="text-xl font-medium text-slate-300 group-hover:text-white">Input Source Image</p>
            <p className="text-slate-500 mt-2 text-sm font-mono">Initiate Feature Extraction...</p>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              accept="image/*" 
              className="hidden" 
            />
          </div>
        )}

        {/* Step 2 & 3: Selection and Result */}
        {state.originalImage && (
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left Column: Images */}
            <div className="flex-1 flex flex-col gap-6">
               {/* Comparison Area */}
               <div className="flex gap-4 h-[400px]">
                  {/* Original */}
                  <div className="relative w-1/2 rounded-2xl overflow-hidden border-2 border-slate-600 shadow-lg group">
                    <img 
                      src={state.originalImage} 
                      alt="Original" 
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider font-mono">Source Domain</div>
                    <button 
                      onClick={handleReset}
                      className="absolute bottom-3 right-3 bg-red-500/80 hover:bg-red-600 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all"
                      title="Reset"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  {/* Result */}
                  <div className="relative w-1/2 rounded-2xl overflow-hidden border-2 border-slate-600 bg-slate-900 flex items-center justify-center shadow-lg">
                    {state.isGenerating ? (
                      <div className="text-center p-4">
                          <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                          <p className="text-pink-400 font-bold text-sm animate-pulse font-mono">Pipeline Running...</p>
                          <div className="text-xs text-slate-500 mt-2 font-mono text-left space-y-1">
                            <p>• Extracting Landmarks...</p>
                            <p>• Calculating Style Gap...</p>
                            <p>• Adapting Domain...</p>
                          </div>
                      </div>
                    ) : state.generatedImage ? (
                      <>
                        <img 
                          src={state.generatedImage} 
                          alt="Generated" 
                          className="w-full h-full object-cover animate-fade-in" 
                        />
                        <div className="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-violet-500 px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider font-mono">
                          Target Domain
                        </div>
                        <a 
                          href={state.generatedImage} 
                          download={`toontwin-${state.selectedStyle}.png`}
                          className="absolute bottom-3 right-3 bg-white text-slate-900 p-2 rounded-full shadow-lg hover:bg-slate-200 transition-colors"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M12 12.75l-3-3m0 0l3-3m-3 3h7.5" />
                          </svg>
                        </a>
                      </>
                    ) : (
                      <div className="text-slate-600 text-center">
                        <span className="text-4xl block mb-2 opacity-50">🧬</span>
                        <span className="text-sm font-mono">Waiting for Style Selection</span>
                      </div>
                    )}
                  </div>
               </div>
            </div>

            {/* Right Column: Controls */}
            <div className="flex-1 bg-slate-900/50 rounded-2xl p-6 border border-slate-700/50 h-full overflow-y-auto max-h-[600px] custom-scrollbar">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2 fun-font">
                <span className="w-2 h-6 bg-pink-500 rounded-full"></span>
                Select Target Dataset
              </h3>
              
              {renderStyleGroup('western', 'Batı Animasyonu', 'Stylized & Simple Geometry')}
              {renderStyleGroup('anime', 'Anime & Manga', 'Detailed & Exaggerated Emotion')}
              {renderStyleGroup('modern', 'Hedef Kitle Odaklı', 'Children & Modern Animation')}

              {state.error && (
                <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-3 rounded-lg mb-4 text-xs">
                  {state.error}
                </div>
              )}

              <button
                onClick={handleGenerate}
                disabled={state.isGenerating}
                className={`
                  w-full py-4 rounded-xl font-bold text-lg tracking-wide uppercase transition-all mt-2
                  ${state.isGenerating 
                    ? 'bg-slate-700 text-slate-500 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-pink-600 to-violet-600 hover:from-pink-500 hover:to-violet-500 text-white shadow-lg hover:shadow-pink-500/25 active:scale-[0.99]'
                  }
                `}
              >
                {state.isGenerating ? 'Processing Pipeline...' : 'Run Style Transfer'}
              </button>
            </div>

          </div>
        )}
      </main>
    </div>
  );
};

export default App;