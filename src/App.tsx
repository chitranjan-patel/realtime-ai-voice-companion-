import React from 'react';
import { Mic, Zap, Sparkles, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import RobotCharacter from './components/RobotCharacter';
import VoiceVisualizer from './components/VoiceVisualizer';
import SpecialEffects from './components/SpecialEffects';
import { useRealtimeAI } from './hooks/useRealtimeAI';

function App() {
  const { state, transcript, lastAIResponse, effect, startInteraction, forceProcess } = useRealtimeAI();

  return (
    <div className="app-container">
      {/* Background Image Layer */}
      <img 
        src="/character.png" 
        className="background-image" 
        alt="Cosmic Garden" 
      />
      
      {/* Dynamic Special Effects Layer */}
      <SpecialEffects type={effect} />

      <div className="content-overlay">
        {/* Top Header */}
        <div className="top-bar">
          <div className="status-badge">
            <div className={`status-dot ${state !== 'idle' ? 'active' : ''}`} />
            <span>{state.toUpperCase()}</span>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="status-badge"
          >
            <Sparkles size={16} className="text-yellow-400" />
            <span>Cosmic Assistant</span>
          </motion.div>
        </div>

        {/* Main Character Section */}
        <RobotCharacter 
          isSpeaking={state === 'speaking'} 
          imagePath="/character.png" 
        />

        {/* Interaction Panel */}
        <div className="interaction-box">
          <AnimatePresence mode="wait">
            <motion.div
              key={state === 'speaking' ? 'ai' : 'user'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="transcript-text"
            >
              {state === 'speaking' && (
                <div className="flex items-start gap-2">
                  <Zap size={20} className="text-purple-400" />
                  <span>{lastAIResponse || "I'm listening..."}</span>
                </div>
              )}
              {state === 'listening' && (
                <div className="flex items-start gap-2">
                  <MessageCircle size={20} className="text-pink-400" />
                  <span>{transcript || "Your turn! Say something..."}</span>
                </div>
              )}
              {state === 'idle' && (
                <span className="text-gray-400">Press the button to start our adventure!</span>
              )}
              {state === 'thinking' && (
                <span className="italic text-purple-300">Processing your cosmic magic...</span>
              )}
            </motion.div>
          </AnimatePresence>

          <VoiceVisualizer isActive={state === 'speaking' || state === 'listening'} />

          {state === 'idle' ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startInteraction}
              className="mic-button"
            >
              <Mic size={24} />
              <span>START ADVENTURE</span>
            </motion.button>
          ) : (
            <div className="flex gap-4">
               <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={forceProcess}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className={`mic-button ${state === 'listening' ? 'active cursor-pointer' : ''}`}
                disabled={state !== 'listening'}
               >
                 {state === 'speaking' ? <Zap size={24} /> : <Mic size={24} />}
                 <span>{state === 'listening' ? 'TAP TO SEND' : state.toUpperCase()}</span>
               </motion.button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
