import React from 'react';
import { PresetStyle } from '../types';
import { 
  Sun, 
  ThermometerSun, 
  Snowflake, 
  CloudRain, 
  Film, 
  User, 
  Mountain 
} from 'lucide-react';

interface StyleSelectorProps {
  selectedStyle: PresetStyle;
  onStyleSelect: (style: PresetStyle) => void;
  disabled?: boolean;
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onStyleSelect, disabled }) => {
  const styles = [
    { id: PresetStyle.NATURAL, icon: Sun, label: 'Natural', desc: 'Balanced & Realistic' },
    { id: PresetStyle.WARM, icon: ThermometerSun, label: 'Warm', desc: 'Golden & Soft' },
    { id: PresetStyle.COOL, icon: Snowflake, label: 'Cool', desc: 'Clean & Modern' },
    { id: PresetStyle.MOODY, icon: CloudRain, label: 'Moody', desc: 'Dark & Muted' },
    { id: PresetStyle.CINEMATIC, icon: Film, label: 'Cinematic', desc: 'Teal & Orange' },
    { id: PresetStyle.PORTRAIT, icon: User, label: 'Portrait', desc: 'Skin Tones Focus' },
    { id: PresetStyle.LANDSCAPE, icon: Mountain, label: 'Landscape', desc: 'Vibrant & Deep' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {styles.map((style) => {
        const isSelected = selectedStyle === style.id;
        const Icon = style.icon;
        
        return (
          <button
            key={style.id}
            onClick={() => onStyleSelect(style.id)}
            disabled={disabled}
            className={`
              relative flex flex-col items-center p-4 rounded-xl border text-left transition-all duration-200
              ${disabled ? 'opacity-50 cursor-not-allowed grayscale' : 'cursor-pointer'}
              ${isSelected 
                ? 'bg-teal-500/10 border-teal-500 ring-1 ring-teal-500/50' 
                : 'bg-slate-900/30 border-slate-800 hover:border-slate-600 hover:bg-slate-800/50'
              }
            `}
          >
            <div className={`p-2 rounded-full mb-3 ${isSelected ? 'bg-teal-500 text-white' : 'bg-slate-800 text-slate-400'}`}>
              <Icon className="w-5 h-5" />
            </div>
            <span className={`text-sm font-semibold mb-1 ${isSelected ? 'text-teal-400' : 'text-slate-200'}`}>
              {style.label}
            </span>
            <span className="text-xs text-slate-500">
              {style.desc}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default StyleSelector;
