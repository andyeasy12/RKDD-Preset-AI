import React, { useState } from 'react';
import { UploadedImage, PresetStyle, PresetResponse } from './types';
import ImageUploader from './components/ImageUploader';
import StyleSelector from './components/StyleSelector';
import PresetResult from './components/PresetResult';
import { generatePreset } from './services/geminiService';
import { Wand2, Loader2, AlertCircle, Camera } from 'lucide-react';

const App: React.FC = () => {
  const [image, setImage] = useState<UploadedImage | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<PresetStyle>(PresetStyle.NATURAL);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<PresetResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = (img: UploadedImage | null) => {
    setImage(img);
    setResult(null);
    setError(null);
  };

  const handleGenerate = async () => {
    if (!image) return;

    setIsGenerating(true);
    setError(null);

    try {
      const parameters = await generatePreset(image.base64, image.mimeType, selectedStyle);
      setResult({
        parameters,
        style: selectedStyle,
        timestamp: Date.now()
      });
    } catch (err) {
      setError("Failed to generate preset. Please try again or check your API key.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setImage(null);
    setResult(null);
    setError(null);
    setSelectedStyle(PresetStyle.NATURAL);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 pb-20">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-teal-500/10 p-2 rounded-lg">
              <Camera className="w-6 h-6 text-teal-500" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight">RKDD AI</h1>
              <span className="text-xs text-teal-500 font-medium uppercase tracking-wider">Preset Generator</span>
            </div>
          </div>
          <div className="text-xs text-slate-500 font-mono hidden sm:block">
            v2.5 Flash Image
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 pt-10 space-y-12">
        
        {/* Intro */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Turn Photos into Professional Presets
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Upload a reference photo. Our AI analyzes lighting, colors, and mood to generate a custom Adobe Lightroom (.xmp) preset instantly.
          </p>
        </div>

        {/* Main Content Area */}
        <div className="space-y-8">
          
          {/* Step 1: Upload */}
          <section className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-3 mb-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 text-xs font-bold text-slate-300">1</span>
              <h3 className="font-semibold text-slate-200">Upload Reference Image</h3>
            </div>
            <ImageUploader 
              currentImage={image} 
              onImageSelected={handleImageSelected} 
            />
          </section>

          {/* Step 2: Style Selection */}
          <section className={`space-y-4 transition-all duration-500 ${image ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
             <div className="flex items-center gap-3 mb-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-800 text-xs font-bold text-slate-300">2</span>
              <h3 className="font-semibold text-slate-200">Select Target Style</h3>
            </div>
            <StyleSelector 
              selectedStyle={selectedStyle} 
              onStyleSelect={setSelectedStyle}
              disabled={!image || isGenerating}
            />
          </section>

          {/* Action & Error */}
          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {/* Generate Button */}
          {!result && (
            <div className={`flex justify-center pt-4 transition-all duration-500 ${image ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <button
                onClick={handleGenerate}
                disabled={!image || isGenerating}
                className={`
                  relative group flex items-center gap-3 px-8 py-4 rounded-full font-bold text-lg transition-all
                  ${isGenerating 
                    ? 'bg-slate-800 text-slate-400 cursor-wait' 
                    : 'bg-white text-slate-950 hover:bg-teal-400 hover:shadow-[0_0_30px_-5px_rgba(45,212,191,0.4)] hover:scale-105 active:scale-95'
                  }
                `}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing Image...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Generate Preset
                  </>
                )}
              </button>
            </div>
          )}

          {/* Result Section */}
          {result && (
            <section className="animate-in fade-in zoom-in-95 duration-500 scroll-mt-24" id="result">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-teal-500 text-xs font-bold text-slate-950">3</span>
                <h3 className="font-semibold text-teal-400">Analysis Complete</h3>
              </div>
              <PresetResult result={result} onReset={handleReset} />
            </section>
          )}

        </div>
      </main>
    </div>
  );
};

export default App;
