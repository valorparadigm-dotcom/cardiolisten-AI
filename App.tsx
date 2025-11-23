import React, { useState } from 'react';
import { Activity, Heart, ShieldCheck } from 'lucide-react';
import { AppState, AnalysisResult, HeartStatus } from './types';
import Button from './components/Button';
import Instructions from './components/Instructions';
import Recorder from './components/Recorder';
import ResultDashboard from './components/ResultDashboard';
import { analyzeHeartSound } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.WELCOME);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const handleStart = () => {
    setAppState(AppState.INSTRUCTIONS);
  };

  const handleInstructionsNext = () => {
    setAppState(AppState.RECORDING);
  };

  const handleRecordingComplete = async (blob: Blob) => {
    setAppState(AppState.ANALYZING);
    // Simulate upload/processing delay visually
    try {
      const result = await analyzeHeartSound(blob);
      setAnalysisResult(result);
      setAppState(AppState.RESULT);
    } catch (error) {
      console.error(error);
      setAppState(AppState.ERROR);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setAppState(AppState.WELCOME);
  };

  // --- Render Functions ---

  const renderWelcome = () => (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center max-w-md mx-auto">
      <div className="bg-rose-100 p-6 rounded-full mb-8 animate-pulse">
        <Heart className="w-16 h-16 text-rose-600" fill="currentColor" />
      </div>
      <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
        CardioListen AI
      </h1>
      <p className="text-lg text-slate-600 mb-8 leading-relaxed">
        Turn your smartphone into a digital stethoscope. Record and analyze your heart sounds instantly with AI.
      </p>
      
      <div className="flex flex-col w-full gap-4">
        <Button onClick={handleStart} className="w-full text-lg py-4">
          Start Heart Check
        </Button>
        <p className="text-xs text-slate-400 mt-4">
          <ShieldCheck className="inline w-3 h-3 mr-1" />
          Privacy First: Analysis happens securely.
        </p>
      </div>
    </div>
  );

  const renderAnalyzing = () => (
    <div className="flex flex-col items-center justify-center h-[80vh] p-6 text-center">
      <div className="relative">
        <div className="w-24 h-24 border-4 border-slate-200 border-t-rose-500 rounded-full animate-spin"></div>
        <Activity className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-rose-500" />
      </div>
      <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-2">Analyzing Heart Sounds</h2>
      <p className="text-slate-500">Our AI is processing the audio signals for irregularities...</p>
    </div>
  );

  const renderError = () => (
    <div className="flex flex-col items-center justify-center h-[80vh] p-6 text-center">
       <div className="bg-red-100 p-4 rounded-full mb-4">
         <Activity className="w-10 h-10 text-red-500" />
       </div>
       <h2 className="text-xl font-bold text-slate-900 mb-2">Something went wrong</h2>
       <p className="text-slate-600 mb-6">We couldn't process the audio. Please try again.</p>
       <Button variant="secondary" onClick={handleReset}>Try Again</Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-rose-100">
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-sm z-50 border-b border-slate-200">
        <div className="max-w-screen-xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
            <Activity className="text-rose-600" />
            <span className="font-bold text-lg tracking-tight">CardioListen</span>
          </div>
          {appState !== AppState.WELCOME && (
             <button onClick={handleReset} className="text-sm font-medium text-slate-500 hover:text-rose-600 transition-colors">
               Exit
             </button>
          )}
        </div>
      </header>

      <main className="pt-20 pb-10 min-h-screen">
        {appState === AppState.WELCOME && renderWelcome()}
        {appState === AppState.INSTRUCTIONS && (
          <Instructions onNext={handleInstructionsNext} onBack={() => setAppState(AppState.WELCOME)} />
        )}
        {appState === AppState.RECORDING && (
          <Recorder onRecordingComplete={handleRecordingComplete} onCancel={() => setAppState(AppState.INSTRUCTIONS)} />
        )}
        {appState === AppState.ANALYZING && renderAnalyzing()}
        {appState === AppState.RESULT && analysisResult && (
          <ResultDashboard result={analysisResult} onReset={handleReset} />
        )}
        {appState === AppState.ERROR && renderError()}
      </main>

      {/* Disclaimer Footer */}
      {(appState === AppState.WELCOME || appState === AppState.RESULT) && (
        <footer className="w-full bg-slate-100 py-6 border-t border-slate-200">
          <div className="max-w-2xl mx-auto px-6 text-center">
             <p className="text-xs text-slate-400 leading-relaxed">
               <strong>Disclaimer:</strong> This application is for educational and informational purposes only. 
               It is not a medical device and does not provide medical advice or diagnosis. 
               The analysis results are generated by AI and may be inaccurate. 
               Always consult a qualified healthcare professional for any health concerns. 
               Do not rely on this app for emergency situations.
             </p>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
