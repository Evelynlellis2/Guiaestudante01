import { useAccessibility } from "@/hooks/use-accessibility";
import { Minus, Plus, Volume2, Palette } from "lucide-react";

export default function AccessibilityControls() {
  const { toggleHighContrast, increaseFontSize, decreaseFontSize, toggleSpeech } = useAccessibility();

  return (
    <div className="bg-muted/50 border-b border-border">
      <div className="container mx-auto px-4 py-2">
        <div className="flex justify-between items-center text-sm">
          <div className="flex space-x-4">
            <button 
              onClick={toggleHighContrast}
              className="flex items-center space-x-1 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-ring rounded"
              data-testid="button-high-contrast"
              title="Alternar alto contraste"
            >
              <Palette className="h-4 w-4" />
              <span>Alto Contraste</span>
            </button>
            <button 
              onClick={decreaseFontSize}
              className="flex items-center space-x-1 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-ring rounded"
              data-testid="button-decrease-font"
              title="Diminuir fonte"
            >
              <Minus className="h-4 w-4" />
              <span>A-</span>
            </button>
            <button 
              onClick={increaseFontSize}
              className="flex items-center space-x-1 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-ring rounded"
              data-testid="button-increase-font"
              title="Aumentar fonte"
            >
              <Plus className="h-4 w-4" />
              <span>A+</span>
            </button>
            <button 
              onClick={toggleSpeech}
              className="flex items-center space-x-1 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-ring rounded"
              data-testid="button-toggle-speech"
              title="Alternar leitura de texto"
            >
              <Volume2 className="h-4 w-4" />
              <span>Leitura</span>
            </button>
          </div>
          <div className="hidden md:block text-muted-foreground">
            Acessibilidade • Pressione Tab para navegar
          </div>
        </div>
      </div>
    </div>
  );
}
