import React, { useState, useRef, useEffect } from 'react';
import { Square, RotateCcw, CheckCircle } from 'lucide-react';
import Button from './Button';
import AudioVisualizer from './AudioVisualizer';

interface RecorderProps {
  onRecordingComplete: (blob: Blob) => void;
  onCancel: () => void;
}

const RECORDING_DURATION_MS = 10000; // 10 seconds

const Recorder: React.FC<RecorderProps> = ({ onRecordingComplete, onCancel }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [timeLeft, setTimeLeft] = useState(RECORDING_DURATION_MS / 1000);
  const [stream, setStream] = useState<MediaStream | null>(null);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    startRecording();
    return () => {
      stopMediaTracks();
      if (timerRef.current) clearInterval(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopMediaTracks = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
  };

  const startRecording = async () => {
    try {
      const audioStream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: false,
          noiseSuppression: false, // We want raw sound mostly
          autoGainControl: true
        } 
      });
      
      setStream(audioStream);
      
      const mediaRecorder = new MediaRecorder(audioStream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        // Small delay to ensure UI updates before processing
        setTimeout(() => onRecordingComplete(blob), 500);
      };

      mediaRecorder.start();
      setIsRecording(true);

      // Start Countdown
      timerRef.current = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
             stopRecording();
             return 0;
          }
          return prev - 1;
        });
      }, 1000);

    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Could not access microphone. Please ensure you have granted permission.");
      onCancel();
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    if (timerRef.current) clearInterval(timerRef.current);
    setIsRecording(false);
    stopMediaTracks();
  };

  return (
    <div className="flex flex-col items-center justify-center h-full max-w-lg mx-auto p-6">
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-slate-800 tabular-nums">00:{timeLeft.toString().padStart(2, '0')}</h2>
        <p className="text-slate-500 mt-2">Recording heart sounds...</p>
      </div>

      <div className="w-full mb-10 relative">
        <AudioVisualizer stream={stream} isRecording={isRecording} />
        <div className="absolute top-2 right-2">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
            </span>
        </div>
      </div>

      <div className="flex gap-4 w-full">
         <Button variant="ghost" onClick={onCancel} className="flex-1">
            <RotateCcw size={20} /> Cancel
         </Button>
         <Button variant="danger" onClick={stopRecording} className="flex-1" disabled={!isRecording}>
            <Square size={20} fill="currentColor" /> Stop Early
         </Button>
      </div>
      
      <p className="text-xs text-center text-slate-400 mt-8 max-w-xs">
        Ensure the phone is pressed firmly against your bare skin.
      </p>
    </div>
  );
};

export default Recorder;
