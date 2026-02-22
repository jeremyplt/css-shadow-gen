"use client";

import { useState } from "react";

interface Shadow {
  x: number; y: number; blur: number; spread: number; color: string; opacity: number; inset: boolean;
}

const PRESETS = [
  { name: "Subtle", shadows: [{ x: 0, y: 1, blur: 3, spread: 0, color: "#000000", opacity: 10, inset: false }] },
  { name: "Medium", shadows: [{ x: 0, y: 4, blur: 6, spread: -1, color: "#000000", opacity: 10, inset: false }, { x: 0, y: 2, blur: 4, spread: -2, color: "#000000", opacity: 10, inset: false }] },
  { name: "Large", shadows: [{ x: 0, y: 10, blur: 15, spread: -3, color: "#000000", opacity: 10, inset: false }, { x: 0, y: 4, blur: 6, spread: -4, color: "#000000", opacity: 10, inset: false }] },
  { name: "Brutalist", shadows: [{ x: 4, y: 4, blur: 0, spread: 0, color: "#000000", opacity: 100, inset: false }] },
  { name: "Neon", shadows: [{ x: 0, y: 0, blur: 20, spread: 0, color: "#8b5cf6", opacity: 80, inset: false }] },
  { name: "Inner", shadows: [{ x: 0, y: 2, blur: 4, spread: 0, color: "#000000", opacity: 15, inset: true }] },
];

function shadowToCSS(shadows: Shadow[]): string {
  return shadows.map((s) => {
    const r = parseInt(s.color.slice(1, 3), 16);
    const g = parseInt(s.color.slice(3, 5), 16);
    const b = parseInt(s.color.slice(5, 7), 16);
    return `${s.inset ? "inset " : ""}${s.x}px ${s.y}px ${s.blur}px ${s.spread}px rgba(${r}, ${g}, ${b}, ${s.opacity / 100})`;
  }).join(", ");
}

export default function Home() {
  const [shadows, setShadows] = useState<Shadow[]>([{ x: 0, y: 4, blur: 6, spread: -1, color: "#000000", opacity: 10, inset: false }]);
  const [bgColor, setBgColor] = useState("#ffffff");
  const [boxColor, setBoxColor] = useState("#ffffff");
  const [borderRadius, setBorderRadius] = useState(12);
  const [copied, setCopied] = useState(false);

  const css = `box-shadow: ${shadowToCSS(shadows)};`;

  const update = (idx: number, key: keyof Shadow, value: any) => {
    setShadows((prev) => prev.map((s, i) => i === idx ? { ...s, [key]: value } : s));
  };

  const copy = () => { navigator.clipboard.writeText(css); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold">CSS Shadow Generator</h1>

        <div className="grid grid-cols-2 gap-6">
          {/* Preview */}
          <div className="rounded-xl border border-gray-200 dark:border-gray-800 p-8 flex items-center justify-center min-h-[400px]"
            style={{ backgroundColor: bgColor }}>
            <div className="w-48 h-48 flex items-center justify-center text-sm text-gray-500"
              style={{ backgroundColor: boxColor, borderRadius, boxShadow: shadowToCSS(shadows) }}>
              Preview
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            {/* Presets */}
            <div className="flex gap-2 flex-wrap">
              {PRESETS.map((p) => (
                <button key={p.name} onClick={() => setShadows(p.shadows.map((s) => ({ ...s })))}
                  className="text-xs bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 px-3 py-1.5 rounded-lg">{p.name}</button>
              ))}
            </div>

            {/* Shadow layers */}
            {shadows.map((shadow, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold">Layer {idx + 1}</span>
                  <div className="flex gap-2">
                    <label className="flex items-center gap-1 text-xs">
                      <input type="checkbox" checked={shadow.inset} onChange={(e) => update(idx, "inset", e.target.checked)} />Inset
                    </label>
                    {shadows.length > 1 && <button onClick={() => setShadows(shadows.filter((_, i) => i !== idx))} className="text-xs text-red-500">✕</button>}
                  </div>
                </div>
                {(["x", "y", "blur", "spread"] as const).map((prop) => (
                  <div key={prop} className="flex items-center gap-2">
                    <span className="text-xs w-12 capitalize">{prop}</span>
                    <input type="range" min={-50} max={50} value={shadow[prop]} onChange={(e) => update(idx, prop, parseInt(e.target.value))} className="flex-1" />
                    <span className="text-xs font-mono w-8">{shadow[prop]}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2">
                  <span className="text-xs w-12">Opacity</span>
                  <input type="range" min={0} max={100} value={shadow.opacity} onChange={(e) => update(idx, "opacity", parseInt(e.target.value))} className="flex-1" />
                  <span className="text-xs font-mono w-8">{shadow.opacity}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs w-12">Color</span>
                  <input type="color" value={shadow.color} onChange={(e) => update(idx, "color", e.target.value)} className="w-8 h-8 rounded" />
                </div>
              </div>
            ))}

            <button onClick={() => setShadows([...shadows, { x: 0, y: 4, blur: 6, spread: 0, color: "#000000", opacity: 10, inset: false }])}
              className="w-full py-2 border border-dashed border-gray-300 dark:border-gray-700 rounded-lg text-sm">+ Add Layer</button>

            {/* Colors */}
            <div className="flex gap-4">
              <div className="flex items-center gap-2"><input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="w-8 h-8 rounded" /><span className="text-xs">Background</span></div>
              <div className="flex items-center gap-2"><input type="color" value={boxColor} onChange={(e) => setBoxColor(e.target.value)} className="w-8 h-8 rounded" /><span className="text-xs">Box</span></div>
              <div className="flex items-center gap-2">
                <input type="range" min={0} max={32} value={borderRadius} onChange={(e) => setBorderRadius(parseInt(e.target.value))} className="w-20" />
                <span className="text-xs">{borderRadius}px</span>
              </div>
            </div>

            {/* CSS output */}
            <div className="flex items-center gap-2 bg-gray-900 rounded-lg p-3">
              <code className="text-sm text-green-400 font-mono flex-1 break-all">{css}</code>
              <button onClick={copy} className="text-xs bg-white/10 px-3 py-1 rounded shrink-0">{copied ? "✓" : "Copy"}</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
