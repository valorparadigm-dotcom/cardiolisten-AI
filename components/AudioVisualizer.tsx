import React, { useEffect, useRef } from 'react';

interface AudioVisualizerProps {
  stream: MediaStream | null;
  isRecording: boolean;
}

const AudioVisualizer: React.FC<AudioVisualizerProps> = ({ stream, isRecording }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!stream || !canvasRef.current) return;

    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const audioCtx = new AudioContextClass();
    audioContextRef.current = audioCtx;

    const analyser = audioCtx.createAnalyser();
    // High FFT size for better frequency resolution
    analyser.fftSize = 2048; 
    analyser.smoothingTimeConstant = 0.6;
    analyserRef.current = analyser;

    const source = audioCtx.createMediaStreamSource(stream);
    
    // Low-pass filter to simulate stethoscope range (mostly < 1500Hz for visual clarity)
    const biquadFilter = audioCtx.createBiquadFilter();
    biquadFilter.type = "lowpass";
    biquadFilter.frequency.value = 1500; 

    source.connect(biquadFilter);
    biquadFilter.connect(analyser);
    sourceRef.current = source;

    const canvas = canvasRef.current;
    const canvasCtx = canvas.getContext('2d');
    
    if (!canvasCtx) return;

    const bufferLength = analyser.frequencyBinCount;
    const timeData = new Uint8Array(bufferLength);
    const freqData = new Uint8Array(bufferLength);

    const draw = () => {
      animationIdRef.current = requestAnimationFrame(draw);

      analyser.getByteTimeDomainData(timeData);
      analyser.getByteFrequencyData(freqData);

      // 1. Clear Background
      canvasCtx.fillStyle = '#f8fafc';
      canvasCtx.fillRect(0, 0, canvas.width, canvas.height);

      const w = canvas.width;
      const h = canvas.height;

      // 2. Frequency Bars (Spectrogram) at Bottom
      // We visualize the lower frequency spectrum more prominently (0-1500Hz)
      // 1024 bins spread over Nyquist (22kHz-24kHz). 1500Hz is roughly the first 70-80 bins.
      const meaningfulBins = 80;
      const barWidth = (w / meaningfulBins) - 1; 

      for (let i = 0; i < meaningfulBins; i++) {
        // Use a small window average for smoother bars
        let value = 0;
        // Map the visual bar 'i' to the actual freq data. 
        // We do a slight non-linear mapping to show more bass detail.
        const binIndex = Math.floor(i * 1.5); 
        value = freqData[binIndex] || 0;

        const percent = value / 255;
        const barHeight = percent * (h * 0.5); // Max height is 50% of canvas

        // Color Logic based on Frequency
        let fillStyle;
        if (binIndex < 8) { 
            // Very Low Freq (< ~150Hz): S1/S2 Heart Sounds -> Red/Rose
            fillStyle = `rgba(225, 29, 72, ${0.5 + percent * 0.5})`; 
        } else if (binIndex < 30) { 
            // Mid Freq (~150-600Hz): Murmurs/Pathology -> Amber
            fillStyle = `rgba(251, 191, 36, ${0.5 + percent * 0.5})`; 
        } else { 
            // High Freq (> 600Hz): Noise/Artifacts -> Slate
            fillStyle = `rgba(148, 163, 184, ${0.5 + percent * 0.5})`; 
        }

        canvasCtx.fillStyle = fillStyle;
        
        // Draw bars growing from bottom
        if (value > 0) {
            canvasCtx.fillRect(i * (barWidth + 1), h - barHeight, barWidth, barHeight);
        }
      }

      // 3. Waveform (Time Domain)
      // Overlaying on top portion
      canvasCtx.lineWidth = 2;
      canvasCtx.strokeStyle = '#1e293b'; // Slate-800
      canvasCtx.beginPath();

      const sliceWidth = w * 1.0 / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = timeData[i] / 128.0; 
        // Scale and center in the top 60% of canvas
        const y = (v * h) / 3 + (h * 0.15); 

        if (i === 0) {
          canvasCtx.moveTo(x, y);
        } else {
          canvasCtx.lineTo(x, y);
        }

        x += sliceWidth;
      }
      canvasCtx.stroke();
      
      // Grid line for zero crossing
      canvasCtx.strokeStyle = 'rgba(203, 213, 225, 0.5)'; // Slate-300
      canvasCtx.beginPath();
      canvasCtx.moveTo(0, h * 0.15 + (h/3));
      canvasCtx.lineTo(w, h * 0.15 + (h/3));
      canvasCtx.stroke();
    };

    draw();

    return () => {
      if (animationIdRef.current) cancelAnimationFrame(animationIdRef.current);
      if (sourceRef.current) sourceRef.current.disconnect();
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close();
      }
    };
  }, [stream]);

  return (
    <div className="relative w-full flex justify-center">
       <canvas 
        ref={canvasRef} 
        width={window.innerWidth > 600 ? 550 : window.innerWidth - 64} 
        height={240} 
        className="rounded-xl bg-slate-50 border border-slate-200 shadow-inner"
      />
      
      {/* Legend Overlay */}
      <div className="absolute bottom-3 right-3 flex gap-3 pointer-events-none bg-white/60 p-1.5 rounded-lg backdrop-blur-sm border border-slate-100">
        <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-600"></div>
            <span className="text-[10px] text-slate-600 font-bold uppercase tracking-tight">Heart Sound</span>
        </div>
        <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-amber-400"></div>
            <span className="text-[10px] text-slate-600 font-bold uppercase tracking-tight">Murmur</span>
        </div>
        <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-400"></div>
            <span className="text-[10px] text-slate-600 font-bold uppercase tracking-tight">Noise</span>
        </div>
      </div>
    </div>
  );
};

export default AudioVisualizer;