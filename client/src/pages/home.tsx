import { Link } from "wouter";
import { useSpeech } from "@/hooks/use-speech";
import Carousel from "@/components/carousel";
import ProuniCalculator from "@/components/prouni-calculator";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  GraduationCap, 
  TrendingUp, 
  Edit, 
  DollarSign, 
  MapPin,
  RefreshCw,
  Bot,
  Accessibility,
  Smartphone
} from "lucide-react";

export default function Home() {
  useSpeech();

  const programs = [
    {
      id: "prouni",
      icon: GraduationCap,
      title: "PROUNI",
      subtitle: "Programa Universidade para Todos",
      description: "Bolsas de estudo integrais e parciais em universidades privadas para estudantes de baixa renda.",
      features: ["Bolsas de 50% e 100%", "Critério de renda familiar", "Calculadora inclusa"],
      color: "bg-primary",
      textColor: "text-primary-foreground",
      href: "/prouni"
    },
    {
      id: "sisu",
      icon: TrendingUp,
      title: "SISU",
      subtitle: "Sistema de Seleção Unificada",
      description: "Acesso a universidades públicas federais utilizando a nota do ENEM.",
      features: ["Universidades federais", "Baseado na nota do ENEM", "Sistema de cotas"],
      color: "bg-secondary",
      textColor: "text-secondary-foreground",
      href: "/sisu"
    },
    {
      id: "enem",
      icon: Edit,
      title: "ENEM",
      subtitle: "Exame Nacional do Ensino Médio",
      description: "Exame que avalia competências e habilidades dos estudantes do ensino médio.",
      features: ["Porta de entrada principal", "Dicas de preparação", "Cronograma atualizado"],
      color: "bg-green-600",
      textColor: "text-white",
      href: "/enem"
    },
    {
      id: "fies",
      icon: DollarSign,
      title: "FIES",
      subtitle: "Fundo de Financiamento Estudantil",
      description: "Financiamento estudantil para cursos superiores em instituições privadas.",
      features: ["Financiamento até 100%", "Juros baixos", "Carência pós-formatura"],
      color: "bg-blue-600",
      textColor: "text-white",
      href: "/fies"
    },
    {
      id: "provao",
      icon: MapPin,
      title: "Provão Paulista",
      subtitle: "Sistema Estadual de São Paulo",
      description: "Processo seletivo para universidades estaduais paulistas (USP, UNICAMP, UNESP).",
      features: ["Universidades estaduais", "Prova específica", "Alta concorrência"],
      color: "bg-purple-600",
      textColor: "text-white",
      href: "/provao-paulista"
    }
  ];

  const features = [
    {
      icon: RefreshCw,
      title: "Informações Atualizadas",
      description: "Cronogramas e editais sempre em dia",
      color: "bg-primary/10 text-primary"
    },
    {
      icon: Bot,
      title: "Chatbot Inteligente",
      description: "Tire dúvidas 24/7 com nossa IA",
      color: "bg-secondary/10 text-secondary"
    },
    {
      icon: Accessibility,
      title: "Totalmente Acessível",
      description: "Interface adaptada para todos",
      color: "bg-green-100 text-green-600"
    },
    {
      icon: Smartphone,
      title: "Mobile First",
      description: "Acesse de qualquer dispositivo",
      color: "bg-blue-100 text-blue-600"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Carousel */}
      <section className="py-16 hero-gradient">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 slide-in-up">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 floating" data-testid="text-hero-title">
              Seu Futuro Começa <span className="text-primary animated-bg bg-clip-text text-transparent">Aqui</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-hero-subtitle">
              Descubra todas as oportunidades de ingresso no ensino superior brasileiro. 
              Informações atualizadas, calculadoras e orientação personalizada.
            </p>
          </div>

          <div className="neon-glow rounded-xl">
            <Carousel />
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-programs-title">
              Programas de Ingresso
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-programs-subtitle">
              Conheça os principais programas que podem abrir as portas da universidade para você
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {programs.map((program) => (
              <Card key={program.id} className="program-card shadow-sm" data-testid={`card-program-${program.id}`}>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 ${program.color}/10 rounded-lg flex items-center justify-center mr-4`}>
                      <program.icon className={`${program.color.replace('bg-', 'text-')} text-xl`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-card-foreground">{program.title}</h3>
                      <p className="text-sm text-muted-foreground">{program.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6" data-testid={`text-program-description-${program.id}`}>
                    {program.description}
                  </p>
                  <div className="space-y-3 mb-6">
                    {program.features.map((feature, index) => (
                      <div key={index} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Link href={program.href}>
                    <Button className={`w-full ${program.color} ${program.textColor} hover:${program.color}/90`} data-testid={`button-program-${program.id}`}>
                      Saiba Mais
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}

            {/* PROUNI Calculator Card */}
            <ProuniCalculator />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5"></div>
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-12 slide-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-features-title">
              Por Que Escolher o Guia Estudante?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-features-subtitle">
              Oferecemos as ferramentas e informações necessárias para sua jornada educacional
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center feature-card p-6 rounded-xl" data-testid={`feature-${index}`}>
                <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4 floating`} style={{animationDelay: `${index * 0.2}s`}}>
                  <feature.icon className="text-2xl" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
