import React from 'react';
import { ArrowRight, Mic, ShieldAlert, Smartphone } from 'lucide-react';
import Button from './Button';

interface InstructionsProps {
  onNext: () => void;
  onBack: () => void;
}

const PlacementDiagram = () => (
  <div className="relative w-full max-w-[320px] h-80 mx-auto my-4 select-none">
    <svg viewBox="0 0 300 400" className="w-full h-full drop-shadow-xl" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skinGradient" x1="150" y1="0" x2="150" y2="400" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE6D6" />
          <stop offset="1" stopColor="#E2C1A8" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
           <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.15"/>
        </filter>
        <marker id="arrowhead-red" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
          <polygon points="0 0, 6 2, 0 4" fill="#E11D48" />
        </marker>
        <marker id="arrowhead-blue" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
          <polygon points="0 0, 6 2, 0 4" fill="#3B82F6" />
        </marker>
      </defs>

      {/* --- BODY BASE --- */}
      {/* Head */}
      <path d="M 150 30 C 128 30 118 55 118 85 C 118 105 125 120 150 120 C 175 120 182 105 182 85 C 182 55 172 30 150 30 Z" fill="url(#skinGradient)" stroke="#CD9B7F" strokeWidth="1"/>
      
      {/* Ears */}
      <path d="M 118 80 Q 112 85 118 95" fill="url(#skinGradient)" stroke="#CD9B7F" strokeWidth="1"/>
      <path d="M 182 80 Q 188 85 182 95" fill="url(#skinGradient)" stroke="#CD9B7F" strokeWidth="1"/>

      {/* Neck */}
      <path d="M 132 115 L 132 135 Q 150 145 168 135 L 168 115" fill="url(#skinGradient)" stroke="#CD9B7F" strokeWidth="1"/>

      {/* Torso & Shoulders */}
      <path d="
        M 132 135 
        Q 100 140 85 160 
        L 85 400 
        L 215 400 
        L 215 160 
        Q 200 140 168 135 
      " fill="url(#skinGradient)" stroke="#CD9B7F" strokeWidth="1"/>
      
      {/* Collarbones */}
      <path d="M 132 145 Q 150 155 168 145" stroke="#CD9B7F" strokeWidth="1" fill="none" opacity="0.4"/>

      {/* --- TARGET AREA HIGHLIGHT (Left Chest - Viewer's Right) --- */}
      <circle cx="172" cy="195" r="32" fill="#FECDD3" fillOpacity="0.3" stroke="#F43F5E" strokeWidth="2" strokeDasharray="6 4" className="animate-pulse" />

      {/* --- RIGHT ARM (Viewer's Left - Relaxed) --- */}
      <path d="M 85 160 Q 65 170 65 220 L 75 230 L 85 400" fill="url(#skinGradient)" stroke="#CD9B7F" strokeWidth="1" opacity="0.8"/>

      {/* --- LEFT ARM (Viewer's Right - Holding Phone) --- */}
      {/* Upper Arm: Shoulder to Elbow */}
      <path d="M 215 160 Q 240 170 240 240" fill="none" stroke="#CD9B7F" strokeWidth="20" strokeLinecap="round" strokeOpacity="0.0" /> {/* Invisible guide */}
      <path d="M 215 160 Q 245 180 245 230 C 245 250 230 250 215 240" fill="url(#skinGradient)" stroke="#CD9B7F" strokeWidth="1" />

      {/* Forearm: Elbow to Hand */}
      <path d="M 245 230 L 190 220 L 165 180 L 220 180" fill="url(#skinGradient)" stroke="#CD9B7F" strokeWidth="1" opacity="0" /> 
      {/* Better Forearm shape */}
      <path d="M 245 230 L 200 240 L 175 190 L 210 170 Z" fill="url(#skinGradient)" stroke="#CD9B7F" strokeWidth="1" />

      {/* --- PHONE DEVICE --- */}
      <g transform="translate(148, 140) rotate(-15)">
         {/* Mic Waves Animation */}
         <circle cx="32.5" cy="115" r="10" stroke="#3B82F6" strokeWidth="2" fill="none" opacity="0">
            <animate attributeName="r" from="5" to="50" dur="1.5s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.8;0" dur="1.5s" repeatCount="indefinite" />
         </circle>

         {/* Phone Body */}
         <rect x="0" y="0" width="65" height="120" rx="10" fill="#1E293B" filter="url(#shadow)" stroke="#334155" strokeWidth="2" />
         
         {/* Screen Reflection */}
         <path d="M 4 10 L 61 10 L 61 110 L 4 110 Z" fill="#334155" opacity="0.4" />
         
         {/* Heart Icon on Screen */}
         <path d="M 32.5 55 C 25 45 15 50 15 60 C 15 70 32.5 85 32.5 85 C 32.5 85 50 70 50 60 C 50 50 40 45 32.5 55" fill="#E11D48" fillOpacity="0.8" />
         
         {/* Mic Label */}
         <text x="32.5" y="105" fontSize="9" fill="#94A3B8" textAnchor="middle">Mic Bottom</text>
         <path d="M 32.5 110 L 32.5 118" stroke="#3B82F6" strokeWidth="2" />
      </g>

      {/* --- HAND --- */}
      <g transform="translate(148, 140) rotate(-15)">
         {/* Fingers (Back of phone) */}
         <g fill="url(#skinGradient)" stroke="#CD9B7F" strokeWidth="1">
            <path d="M 64 30 L 76 35 L 76 45 L 64 40 Z" />
            <path d="M 64 48 L 78 53 L 78 63 L 64 58 Z" />
            <path d="M 64 66 L 76 71 L 76 81 L 64 76 Z" />
         </g>
         
         {/* Thumb (Front/Side) */}
         <path d="M -5 65 C -12 70 -12 90 -2 95 C 8 100 12 90 5 75" fill="url(#skinGradient)" stroke="#CD9B7F" strokeWidth="1" />
      </g>

      {/* --- LABELS --- */}
      <g transform="translate(240, 95)">
        <text x="0" y="0" fontSize="12" fill="#E11D48" fontWeight="bold">Heart Area</text>
        <path d="M -10 5 L -55 80" stroke="#E11D48" strokeWidth="1.5" markerEnd="url(#arrowhead-red)" strokeDasharray="3 2" />
      </g>

      <g transform="translate(50, 200)">
         <text x="0" y="0" fontSize="12" fill="#3B82F6" fontWeight="bold" textAnchor="end">Press Firmly</text>
         <path d="M 10 0 L 80 0" stroke="#3B82F6" strokeWidth="1.5" markerEnd="url(#arrowhead-blue)" />
      </g>

    </svg>
  </div>
);

const Instructions: React.FC<InstructionsProps> = ({ onNext, onBack }) => {
  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto p-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-900 mb-2">How to Record</h2>
      <p className="text-slate-500 mb-4 text-sm">Follow these steps to ensure a high-quality heart sound recording.</p>
      
      <div className="flex-1 overflow-y-auto pb-4 scrollbar-hide">
        
        {/* Diagram Section */}
        <div className="bg-gradient-to-b from-white to-slate-50 p-6 rounded-3xl shadow-sm border border-slate-100 mb-6 flex flex-col items-center relative overflow-hidden">
             <PlacementDiagram />
             <div className="bg-white/80 backdrop-blur px-4 py-2 rounded-full border border-slate-200 mt-[-20px] z-10 shadow-sm">
                <p className="text-xs text-slate-600 font-medium text-center">
                    Hold phone against <span className="text-rose-600 font-bold">Left Chest</span>
                </p>
             </div>
        </div>

        <div className="space-y-4">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex gap-4 items-start transition-colors hover:border-blue-200 group">
            <div className="bg-blue-50 p-2.5 rounded-full h-fit text-blue-600 mt-1 shrink-0 group-hover:bg-blue-100 transition-colors">
                <Smartphone size={20} />
            </div>
            <div>
                <h3 className="font-semibold text-slate-800 text-sm mb-1">Position Your Phone</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                Place the <strong>bottom microphone</strong> directly against your bare skin on the <strong>left side</strong> of your chest. The screen should face away from your chest.
                </p>
            </div>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex gap-4 items-start transition-colors hover:border-rose-200 group">
            <div className="bg-rose-50 p-2.5 rounded-full h-fit text-rose-600 mt-1 shrink-0 group-hover:bg-rose-100 transition-colors">
                <Mic size={20} />
            </div>
            <div>
                <h3 className="font-semibold text-slate-800 text-sm mb-1">Pressure & Silence</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  <strong>Press firmly</strong> to create a seal, but don't bruise yourself. Find a silent room and do not speak or move.
                </p>
            </div>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex gap-4 items-start transition-colors hover:border-amber-200 group">
            <div className="bg-amber-50 p-2.5 rounded-full h-fit text-amber-600 mt-1 shrink-0 group-hover:bg-amber-100 transition-colors">
                <ShieldAlert size={20} />
            </div>
            <div>
                <h3 className="font-semibold text-slate-800 text-sm mb-1">Stay Still</h3>
                <p className="text-slate-600 text-xs leading-relaxed">Breathe quietly and hold your breath for a few seconds if the signal is noisy.</p>
            </div>
            </div>
        </div>
      </div>

      <div className="flex gap-4 mt-4 pt-4 border-t border-slate-100">
        <Button variant="ghost" onClick={onBack} className="flex-1">Back</Button>
        <Button onClick={onNext} className="flex-1">
          I'm Ready <ArrowRight size={20} />
        </Button>
      </div>
    </div>
  );
};

export default Instructions;