import React, { useState } from 'react';
import { Download, Copy, Check, FileCode, RefreshCw } from 'lucide-react';
import { PresetResponse } from '../types';
import { createXmpFileContent } from '../services/geminiService';

interface PresetResultProps {
  result: PresetResponse;
  onReset: () => void;
}

const PresetResult: React.FC<PresetResultProps> = ({ result, onReset }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result.parameters);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleDownload = () => {
    const xmpContent = createXmpFileContent(result.parameters);
    const blob = new Blob([xmpContent], { type: 'application/rdf+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `RKDD_${result.style}_${result.timestamp}.xmp`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl animate-fade-in">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-teal-500/20 rounded-lg">
            <FileCode className="w-5 h-5 text-teal-400" />
          </div>
          <div>
            <h3 className="font-semibold text-white">Generated Preset</h3>
            <p className="text-xs text-slate-400">Style: {result.style}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            title="Start Over"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-6">
        <div className="bg-slate-950 rounded-xl border border-slate-800 relative group">
           <div className="absolute top-3 right-3 flex gap-2">
            <button
              onClick={handleCopy}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-all shadow-lg border border-slate-700"
              title="Copy to clipboard"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
           </div>
          <pre className="p-4 overflow-x-auto text-xs sm:text-sm font-mono text-teal-300 leading-relaxed max-h-[300px]">
            {result.parameters}
          </pre>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleDownload}
            className="flex-1 flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-3 px-6 rounded-xl transition-all shadow-lg shadow-teal-500/20 active:scale-95"
          >
            <Download className="w-5 h-5" />
            Download .XMP
          </button>
        </div>
        
        <p className="mt-4 text-xs text-center text-slate-500">
          Import the .XMP file into Adobe Lightroom Desktop or Mobile (via Cloud).
        </p>
      </div>
    </div>
  );
};

export default PresetResult;
