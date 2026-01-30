'use client';

import { useDispatch, useSelector } from 'react-redux';
import { setSelectedColor } from '@/store/slices/editorSlice';
import { RootState } from '@/store';

const nobleGases = [
  { name: 'Helium', color: '#FFF4E6' },
  { name: 'Neon', color: '#FF073A' },
  { name: 'Argon', color: '#00FFFF' },
  { name: 'Krypton', color: '#39FF14' },
  { name: 'Xenon', color: '#9D00FF' },
  { name: 'Radon', color: '#FF00FF' },
];

const neonRainbow = [
  { name: 'Red', color: '#FF0040' },
  { name: 'Orange', color: '#FF8C00' },
  { name: 'Yellow', color: '#FFFF00' },
  { name: 'Green', color: '#39FF14' },
  { name: 'Cyan', color: '#00FFFF' },
  { name: 'Blue', color: '#0080FF' },
  { name: 'Purple', color: '#8A2BE2' },
  { name: 'Pink', color: '#FF10F0' },
  { name: 'Magenta', color: '#FF00FF' },
];

export default function ColorPalette() {
  const dispatch = useDispatch();
  const selectedColor = useSelector((state: RootState) => state.editor.selectedColor);

  const handleColorSelect = (color: string) => {
    dispatch(setSelectedColor(color));
  };

  return (
    <div className="h-full bg-darkPanel p-4 space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">
          Noble Gases
        </h3>
        <div className="space-y-2">
          {nobleGases.map((gas) => (
            <button
              key={gas.name}
              onClick={() => handleColorSelect(gas.color)}
              className={`w-full flex items-center gap-3 p-2 rounded transition-all ${
                selectedColor === gas.color
                  ? 'bg-gridLine ring-2 ring-offset-2 ring-offset-darkPanel'
                  : 'hover:bg-gridLine'
              }`}
              style={selectedColor === gas.color ? {
                ['--tw-ring-color' as string]: gas.color,
              } : undefined}
            >
              <div
                className="w-6 h-6 rounded border-2 border-white"
                style={{ backgroundColor: gas.color }}
              />
              <span className="text-sm" style={{ color: gas.color }}>
                {gas.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-gridLine pt-4">
        <h3 className="text-sm font-semibold text-gray-400 mb-3 uppercase tracking-wide">
          Neon Rainbow
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {neonRainbow.map((color) => (
            <button
              key={color.name}
              onClick={() => handleColorSelect(color.color)}
              className={`aspect-square rounded transition-all ${
                selectedColor === color.color
                  ? 'ring-2 ring-white scale-110'
                  : 'hover:scale-105'
              }`}
              style={{ backgroundColor: color.color }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      <div className="border-t border-gridLine pt-4">
        <h3 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wide">
          Selected
        </h3>
        <div
          className="w-full h-12 rounded border-2 border-white"
          style={{ backgroundColor: selectedColor }}
        />
        <p className="text-xs text-gray-500 mt-2 text-center font-mono">
          {selectedColor}
        </p>
      </div>
    </div>
  );
}
