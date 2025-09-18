import { useSpeech } from "@/hooks/use-speech";
import { useAccessibility } from "@/hooks/use-accessibility";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Eye, 
  Volume2, 
  Type, 
  Keyboard, 
  Monitor, 
  Palette,
  Plus,
  Minus,
  Check
} from "lucide-react";

export default function Acessibilidade() {
  useSpeech();
  const { 
    isHighContrast, 
    fontSize, 
    speechEnabled, 
    toggleHighContrast, 
    increaseFontSize, 
    decreaseFontSize, 
    toggleSpeech 
  } = useAccessibility();

  const accessibilityFeatures = [
    {
      icon: Palette,
      title: "Alto Contraste",
      description: "Aumenta o contraste entre texto e fundo para melhor legibilidade",
      active: isHighContrast,
      action: toggleHighContrast,
      buttonText: isHighContrast ? "Desativar" : "Ativar"
    },
    {
      icon: Type,
      title: "Tamanho da Fonte",
      description: "Ajuste o tamanho do texto para sua preferência de leitura",
      active: fontSize !== 1,
      customComponent: (
        <div className="flex items-center space-x-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={decreaseFontSize}
            disabled={fontSize <= 0.8}
            data-testid="button-decrease-font-page"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium">{Math.round(fontSize * 100)}%</span>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={increaseFontSize}
            disabled={fontSize >= 1.5}
            data-testid="button-increase-font-page"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      )
    },
    {
      icon: Volume2,
      title: "Leitura de Texto",
      description: "Ative a leitura em voz alta clicando em qualquer texto",
      active: speechEnabled,
      action: toggleSpeech,
      buttonText: speechEnabled ? "Desativar" : "Ativar"
    }
  ];

  const wcagGuidelines = [
    {
      principle: "Perceptível",
      description: "As informações devem ser apresentadas de forma que os usuários possam percebê-las",
      items: [
        "Contraste adequado entre texto e fundo",
        "Imagens com texto alternativo",
        "Conteúdo adaptável a diferentes tamanhos de tela"
      ]
    },
    {
      principle: "Operável",
      description: "Os elementos da interface devem ser operáveis por todos os usuários",
      items: [
        "Navegação por teclado",
        "Tempo suficiente para leitura",
        "Conteúdo não causa convulsões"
      ]
    },
    {
      principle: "Compreensível",
      description: "As informações devem ser compreensíveis",
      items: [
        "Texto legível e compreensível",
        "Interface previsível",
        "Assistência na entrada de dados"
      ]
    },
    {
      principle: "Robusto",
      description: "O conteúdo deve ser robusto o suficiente para diferentes tecnologias assistivas",
      items: [
        "Compatibilidade com leitores de tela",
        "Código semântico válido",
        "Suporte a diferentes navegadores"
      ]
    }
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16 hero-gradient py-12 rounded-xl slide-in-up">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 floating" data-testid="text-accessibility-title">
            <span className="animated-bg bg-clip-text text-transparent">Acessibilidade</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-accessibility-subtitle">
            Ferramentas e recursos para garantir que todos possam acessar e usar nossa plataforma de forma eficiente
          </p>
        </div>

        {/* Accessibility Controls */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="text-controls-title">
            Controles de Acessibilidade
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accessibilityFeatures.map((feature, index) => (
              <Card key={index} className="relative feature-card neon-glow" data-testid={`card-accessibility-${index}`}>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <feature.icon className={`h-5 w-5 text-primary floating`} style={{animationDelay: `${index * 0.3}s`}} />
                    <span>{feature.title}</span>
                    {feature.active && (
                      <Badge variant="secondary" className="ml-auto pulse-animation">
                        <Check className="h-3 w-3 mr-1" />
                        Ativo
                      </Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{feature.description}</p>
                  {feature.customComponent || (
                    <Button 
                      onClick={feature.action}
                      variant={feature.active ? "default" : "outline"}
                      className="w-full transition-all duration-300 hover:scale-105"
                      data-testid={`button-accessibility-${index}`}
                    >
                      {feature.buttonText}
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Keyboard Navigation */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Keyboard className="h-5 w-5 text-primary" />
              <span>Navegação por Teclado</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6" data-testid="text-keyboard-description">
              Você pode navegar por todo o site usando apenas o teclado. Use as seguintes teclas:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">Tab</Badge>
                  <span className="text-sm">Navegar para o próximo elemento</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">Shift + Tab</Badge>
                  <span className="text-sm">Navegar para o elemento anterior</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">Enter</Badge>
                  <span className="text-sm">Ativar links e botões</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">Espaço</Badge>
                  <span className="text-sm">Ativar botões e checkboxes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">Setas</Badge>
                  <span className="text-sm">Navegar em menus e listas</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline">Esc</Badge>
                  <span className="text-sm">Fechar modais e menus</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* WCAG Guidelines */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="text-wcag-title">
            Diretrizes WCAG 2.1
          </h2>
          <p className="text-muted-foreground mb-8" data-testid="text-wcag-description">
            Seguimos as Diretrizes de Acessibilidade para Conteúdo Web (WCAG) 2.1 nível AA para garantir a melhor experiência para todos os usuários.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {wcagGuidelines.map((guideline, index) => (
              <Card key={index} data-testid={`card-wcag-${index}`}>
                <CardHeader>
                  <CardTitle>{guideline.principle}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{guideline.description}</p>
                  <ul className="space-y-2">
                    {guideline.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start space-x-2">
                        <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Screen Reader Information */}
        <Card className="mb-16">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Monitor className="h-5 w-5 text-primary" />
              <span>Leitores de Tela</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6" data-testid="text-screen-reader-description">
              Nosso site é totalmente compatível com leitores de tela. Utilizamos HTML semântico e ARIA labels para garantir que todas as informações sejam acessíveis.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <h4 className="font-semibold mb-2">NVDA</h4>
                <p className="text-sm text-muted-foreground">Testado e compatível</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">JAWS</h4>
                <p className="text-sm text-muted-foreground">Testado e compatível</p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">VoiceOver</h4>
                <p className="text-sm text-muted-foreground">Testado e compatível</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact for Accessibility Issues */}
        <Card>
          <CardHeader>
            <CardTitle>Encontrou um Problema de Acessibilidade?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4" data-testid="text-contact-description">
              Estamos sempre trabalhando para melhorar a acessibilidade de nossa plataforma. Se você encontrou algum problema ou tem sugestões, entre em contato conosco.
            </p>
            <div className="space-y-2">
              <p className="text-sm">
                <strong>Email:</strong> acessibilidade@guiaestudante.com.br
              </p>
              <p className="text-sm">
                <strong>Telefone:</strong> (11) 9999-9999
              </p>
              <p className="text-sm">
                <strong>Horário de Atendimento:</strong> Segunda a Sexta, 8h às 18h
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
