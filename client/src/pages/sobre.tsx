import { useSpeech } from "@/hooks/use-speech";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Users, Target, Heart } from "lucide-react";

export default function Sobre() {
  useSpeech();

  const values = [
    {
      icon: Target,
      title: "Missão",
      description: "Democratizar o acesso à informação sobre programas de ingresso no ensino superior brasileiro, oferecendo orientação clara e acessível a todos os estudantes."
    },
    {
      icon: Heart,
      title: "Visão",
      description: "Ser a principal plataforma de referência para estudantes que buscam ingressar no ensino superior, contribuindo para a redução da desigualdade educacional."
    },
    {
      icon: Users,
      title: "Valores",
      description: "Transparência, acessibilidade, inclusão, qualidade da informação e compromisso com a educação pública e democrática."
    }
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16 hero-gradient py-12 rounded-xl slide-in-up">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mr-4 floating">
              <GraduationCap className="text-primary-foreground text-2xl" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground" data-testid="text-about-title">
                Sobre o <span className="animated-bg bg-clip-text text-transparent">Guia Estudante</span>
              </h1>
              <p className="text-lg text-muted-foreground mt-2">Portal do Ensino Superior</p>
            </div>
          </div>
        </div>

        {/* Introduction */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="text-intro-title">
                Quem Somos
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p data-testid="text-intro-paragraph-1">
                  O <strong>Guia Estudante</strong> é uma plataforma digital criada com o objetivo de facilitar o acesso à informação sobre os principais programas de ingresso ao ensino superior no Brasil. Nascemos da necessidade de centralizar e organizar informações que muitas vezes estão dispersas e são difíceis de compreender.
                </p>
                <p data-testid="text-intro-paragraph-2">
                  Nossa equipe é composta por profissionais da educação, desenvolvedores e especialistas em acessibilidade digital, todos unidos pelo compromisso de tornar a educação superior mais acessível a todos os brasileiros, independentemente de sua origem socioeconômica ou necessidades especiais.
                </p>
                <p data-testid="text-intro-paragraph-3">
                  Através de nossa plataforma, oferecemos informações atualizadas sobre PROUNI, SISU, ENEM, FIES e Provão Paulista, além de ferramentas práticas como calculadoras de elegibilidade e um assistente virtual inteligente para esclarecer dúvidas em tempo real.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {values.map((value, index) => (
            <Card key={index} className="text-center" data-testid={`card-value-${index}`}>
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-primary text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Impact Statistics */}
        <Card className="mb-16">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center" data-testid="text-impact-title">
              Nosso Impacto
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div data-testid="stat-programs">
                <div className="text-3xl font-bold text-primary mb-2">5</div>
                <div className="text-muted-foreground">Programas Cobertos</div>
              </div>
              <div data-testid="stat-accessibility">
                <div className="text-3xl font-bold text-secondary mb-2">100%</div>
                <div className="text-muted-foreground">Acessível</div>
              </div>
              <div data-testid="stat-free">
                <div className="text-3xl font-bold text-green-600 mb-2">Gratuito</div>
                <div className="text-muted-foreground">Sempre</div>
              </div>
              <div data-testid="stat-support">
                <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
                <div className="text-muted-foreground">Assistente IA</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Commitment to Accessibility */}
        <Card>
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="text-commitment-title">
              Compromisso com a Acessibilidade
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p data-testid="text-commitment-paragraph-1">
                Acreditamos que a educação é um direito de todos, por isso desenvolvemos nossa plataforma seguindo as melhores práticas de acessibilidade digital. Nossa interface oferece recursos como:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Modo de alto contraste para pessoas com deficiência visual</li>
                <li>Ajuste de tamanho de fonte</li>
                <li>Leitura de texto via síntese de voz</li>
                <li>Navegação por teclado</li>
                <li>Compatibilidade com leitores de tela</li>
              </ul>
              <p data-testid="text-commitment-paragraph-2">
                Estamos sempre trabalhando para melhorar nossa acessibilidade e acolhemos sugestões da comunidade para tornar nossa plataforma cada vez mais inclusiva.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
