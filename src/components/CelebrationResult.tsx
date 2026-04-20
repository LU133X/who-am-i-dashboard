import { useMemo, useRef } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { toPng } from "html-to-image";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import type { InsightReport, QuizResult, StoredResult } from "../types/domain";

interface CelebrationResultProps {
  result: QuizResult | StoredResult;
  insights: InsightReport;
  onClose?: () => void;
}

export function CelebrationResult({ result, insights, onClose }: CelebrationResultProps) {
  const captureRef = useRef<HTMLDivElement>(null);

  const radarData = useMemo(() => {
    const traits = result.character.traits;
    return Object.entries(traits)
      .map(([key, value]) => ({
        dimension: key.charAt(0).toUpperCase() + key.slice(1),
        value: value,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [result.character.traits]);

  const celebrate = () => {
    confetti({ 
      particleCount: 150, 
      spread: 90, 
      origin: { y: 0.55 },
      colors: ['#c9a53b', '#e2c87d', '#ffffff', '#8b691b']
    });
  };

  const downloadAsImage = async () => {
    if (!captureRef.current) return;
    try {
      const dataUrl = await toPng(captureRef.current, { 
        cacheBust: true, 
        pixelRatio: 2,
        backgroundColor: '#06070b'
      });
      const anchor = document.createElement("a");
      anchor.download = `who-am-i-${result.character.name.toLowerCase().replace(/\s+/g, '-')}.png`;
      anchor.href = dataUrl;
      anchor.click();
    } catch (error) {
      console.error("Failed to download image:", error);
    }
  };

  const share = async () => {
    const text = `🪞 ${result.character.name} (${result.score}% match)\n\n${insights.summary}`;
    
    if (navigator.share) {
      try {
        await navigator.share({ 
          title: "Who Am I - Identity Revealed", 
          text,
          url: window.location.href 
        });
      } catch {}
      return;
    }
    
    try {
      await navigator.clipboard.writeText(text);
      alert("Result copied to clipboard!");
    } catch {
      console.error("Failed to copy");
    }
  };

  return (
    <motion.section
      ref={captureRef}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6 rounded-2xl border border-[#c9a53b]/20 bg-black/40 p-6 backdrop-blur-xl"
    >
      <div className="space-y-2 text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-[#c9a53b]">
          🪞 Identity Revealed 🪞
        </p>
        <h2 className="text-4xl font-bold text-white">
          {result.character.name}
        </h2>
        <p className="text-lg text-[#c9a53b]">
          {result.score}% Match
        </p>
        <p className="text-sm text-white/50">
          {result.character.archetype}
        </p>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer>
          <RadarChart data={radarData}>
            <PolarGrid stroke="rgba(201, 165, 59, 0.2)" />
            <PolarAngleAxis 
              dataKey="dimension" 
              stroke="rgba(255,255,255,0.6)"
              tick={{ fontSize: 11 }}
            />
            <PolarRadiusAxis stroke="rgba(201, 165, 59, 0.3)" />
            <Radar 
              dataKey="value" 
              fill="#c9a53b" 
              fillOpacity={0.3} 
              stroke="#c9a53b"
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-3 text-sm">
        <p className="font-medium text-white text-center text-base">
          {insights.summary}
        </p>
        
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="border border-white/10 p-3 rounded-lg">
            <p className="text-white/50">Dominant Archetype</p>
            <p className="text-[#c9a53b] font-medium">{insights.dominantArchetype}</p>
          </div>
          <div className="border border-white/10 p-3 rounded-lg">
            <p className="text-white/50">Top Traits</p>
            <p className="text-[#c9a53b] font-medium">
              {insights.dominantTraits.slice(0, 2).join(", ")}
            </p>
          </div>
        </div>
        
        {insights.conflictAreas.length > 0 && (
          <div className="border border-white/10 p-3 rounded-lg">
            <p className="text-white/50 text-xs">Inner Conflicts</p>
            <p className="text-white/70 text-sm">
              {insights.conflictAreas.join(" • ")}
            </p>
          </div>
        )}
      </div>

      <div className="flex gap-3 justify-center">
        <button 
          type="button" 
          onClick={celebrate} 
          className="border border-[#c9a53b]/60 bg-[#c9a53b]/10 px-4 py-2 text-sm text-white hover:bg-[#c9a53b]/20 transition-colors rounded-lg"
        >
          🎉 Celebrate
        </button>
        <button 
          type="button" 
          onClick={share} 
          className="border border-white/30 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors rounded-lg"
        >
          📤 Share
        </button>
        <button 
          type="button" 
          onClick={downloadAsImage} 
          className="border border-white/30 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors rounded-lg"
        >
          📸 Download
        </button>
        {onClose && (
          <button 
            type="button" 
            onClick={onClose} 
            className="border border-white/30 bg-white/5 px-4 py-2 text-sm text-white hover:bg-white/10 transition-colors rounded-lg"
          >
            Continue
          </button>
        )}
      </div>
    </motion.section>
  );
}