import { useAccessibility } from "./use-accessibility";
import { useEffect } from "react";

export function useSpeech() {
  const { speechEnabled, speakText } = useAccessibility();

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (speechEnabled && (target.tagName === 'P' || target.tagName === 'H1' || target.tagName === 'H2' || target.tagName === 'H3' || target.tagName === 'SPAN')) {
        speakText(target.textContent || '');
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [speechEnabled, speakText]);

  return { speakText };
}
