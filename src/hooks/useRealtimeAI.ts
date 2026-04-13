import { useState, useEffect, useCallback, useRef } from 'react';

export type InteractionState = 'idle' | 'initializing' | 'listening' | 'thinking' | 'speaking' | 'error';

export const useRealtimeAI = () => {
  const [state, setState] = useState<InteractionState>('idle');
  const [transcript, setTranscript] = useState('');
  const [lastAIResponse, setLastAIResponse] = useState('');
  const [effect, setEffect] = useState<'stars' | 'bubbles' | 'none'>('none');
  
  const recognitionRef = useRef<any>(null);
  const silenceRef = useRef<any>(null);
  const synthRef = useRef<typeof window.speechSynthesis | null>(null);

  const stateRef = useRef<InteractionState>(state);
  const transcriptRef = useRef<string>(transcript);

  useEffect(() => {
    stateRef.current = state;
    transcriptRef.current = transcript;
  }, [state, transcript]);

  useEffect(() => {
    // Initialize Web Speech API
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition && !recognitionRef.current) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        let fullTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          fullTranscript += event.results[i][0].transcript;
        }
        setTranscript(fullTranscript);

        // Reset silence detection timer
        if (silenceRef.current) clearTimeout(silenceRef.current);
        silenceRef.current = setTimeout(() => {
          if (stateRef.current === 'listening' && fullTranscript.trim()) {
            try { recognition.stop(); } catch(e) {}
            processUserSpeech(fullTranscript);
          }
        }, 1500); 
      };

      recognition.onend = () => {
        if (stateRef.current === 'listening') {
          if (transcriptRef.current.trim()) {
            processUserSpeech(transcriptRef.current);
          } else {
            try { recognition.start(); } catch (e) {}
          }
        }
      };

      recognitionRef.current = recognition;
    }
    synthRef.current = window.speechSynthesis;

    return () => {
      if (silenceRef.current) clearTimeout(silenceRef.current);
      try { recognitionRef.current?.stop(); } catch(e) {}
    };
  }, []); // Run only once

  const speak = (text: string) => {
    return new Promise<void>((resolve) => {
      if (!synthRef.current) return resolve();
      
      // Cancel any ongoing speech
      synthRef.current.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9; // Slightly slower for children
      utterance.pitch = 1.2; // Higher pitch for a friendly robot
      
      // Try to find a nice voice
      const voices = synthRef.current.getVoices();
      const preferredVoice = voices.find(v => v.name.includes('Google') || v.name.includes('Female')) || voices[0];
      if (preferredVoice) utterance.voice = preferredVoice;

      utterance.onstart = () => {
        setState('speaking');
        setLastAIResponse(text);
      };
      
      utterance.onend = () => {
        setState('listening');
        recognitionRef.current?.start();
        resolve();
      };

      synthRef.current.speak(utterance);
    });
  };

  const processUserSpeech = async (text: string) => {
    if (!text || state === 'thinking' || state === 'speaking') return;

    if (silenceRef.current) clearTimeout(silenceRef.current);
    setState('thinking');
    setTranscript(''); // Clear UI transcript immediately
    
    // Simulate AI thinking logic
    setTimeout(() => {
      let response = "That sounds wonderful! I love how imaginative you are.";
      const lowerText = text.toLowerCase();
      
      if (lowerText.includes('star') || lowerText.includes('magic')) {
        response = "Oh! You found the magic word! Let me show you a star shower!";
        setEffect('stars');
        setTimeout(() => setEffect('none'), 5000);
      } else if (lowerText.includes('bubble') || lowerText.includes('water')) {
        response = "Bubbles? I love bubbles! Here they come!";
        setEffect('bubbles');
        setTimeout(() => setEffect('none'), 5000);
      } else if (lowerText.includes('who are you')) {
        response = "I am Zorb, your cosmic robot friend! I come from a galaxy far away to play and learn with you.";
      } else if (lowerText.includes('robot')) {
        response = "Yes, I am a robot, but I have a warm battery heart just for you!";
      }

      speak(response);
      setTranscript('');
    }, 400); // Reduced from 1500ms to 400ms for "turant" response
  };

  const startInteraction = async () => {
    setState('initializing');
    // Initial delay for dramatic effect
    setTimeout(() => {
      speak("Hello there! I'm Zorb, your cosmic friend. I love this beautiful garden, don't you? Look at all the glowing plants! What's your favorite thing about this place?");
    }, 1000);
  };

  const forceProcess = () => {
    if (state === 'listening' && transcript.trim()) {
      recognitionRef.current?.stop();
      processUserSpeech(transcript);
    }
  };

  return {
    state,
    transcript,
    lastAIResponse,
    effect,
    startInteraction,
    forceProcess
  };
};
