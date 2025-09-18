import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface AccessibilityContextType {
  isHighContrast: boolean;
  fontSize: number;
  speechEnabled: boolean;
  toggleHighContrast: () => void;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  toggleSpeech: () => void;
  speakText: (text: string) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [isHighContrast, setIsHighContrast] = useState(false);
  const [fontSize, setFontSize] = useState(1);
  const [speechEnabled, setSpeechEnabled] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('high-contrast', isHighContrast);
  }, [isHighContrast]);

  useEffect(() => {
    document.documentElement.style.setProperty('--font-size', fontSize + 'rem');
  }, [fontSize]);

  const toggleHighContrast = () => {
    setIsHighContrast(!isHighContrast);
  };

  const increaseFontSize = () => {
    setFontSize(Math.min(fontSize + 0.1, 1.5));
  };

  const decreaseFontSize = () => {
    setFontSize(Math.max(fontSize - 0.1, 0.8));
  };

  const toggleSpeech = () => {
    const newSpeechEnabled = !speechEnabled;
    setSpeechEnabled(newSpeechEnabled);
    
    if (newSpeechEnabled) {
      speakText("Leitura de texto ativada. Clique em qualquer texto para ouvi-lo.");
    } else {
      window.speechSynthesis.cancel();
    }
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window && speechEnabled) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      window.speechSynthesis.speak(utterance);
    }
  };

  const value = {
    isHighContrast,
    fontSize,
    speechEnabled,
    toggleHighContrast,
    increaseFontSize,
    decreaseFontSize,
    toggleSpeech,
    speakText,
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}
