import { useSpeech } from "@/hooks/use-speech";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  University, 
  Users, 
  Calendar, 
  FileText, 
  ExternalLink,
  CheckCircle,
  Info,
  Star,
  Target,
  BookOpen,
  Award
} from "lucide-react";

export default function ProvaoP() {
  useSpeech();

  const universities = [
    {
      name: "USP",
      fullName: "Universidade de São Paulo",
      description: "A maior universidade brasileira em número de cursos oferecidos",
      color: "bg-blue-100 text-blue-800"
    },
    {
      name: "UNICAMP",
      fullName: "Universidade Estadual de Campinas",
      description: "Referência em pesquisa e inovação tecnológica",
      color: "bg-purple-100 text-purple-800"
    },
    {
      name: "UNESP",
      fullName: "Universidade Estadual Paulista",
      description: "Presente em 24 cidades do estado de São Paulo",
      color: "bg-green-100 text-green-800"
    }
  ];

  const features = [
    {
      icon: University,
      title: "3 Universidades",
      description: "USP, UNICAMP e UNESP",
      color: "text-purple-600"
    },
    {
      icon: BookOpen,
      title: "300+ Cursos",
      description: "Diversas áreas do conhecimento",
      color: "text-blue-600"
    },
    {
      icon: Award,
      title: "Excelência",
      description: "Reconhecimento internacional",
      color: "text-green-600"
    }
  ];

  const examPhases = [
    {
      phase: "1ª Fase",
      description: "Prova de conhecimentos gerais com questões objetivas",
      characteristics: [
        "90 questões de múltipla escolha",
        "Todas as áreas do conhecimento",
        "Caráter eliminatório e classificatório",
        "Duração: 5 horas"
      ]
    },
    {
      phase: "2ª Fase",
      description: "Provas específicas conforme o curso escolhido",
      characteristics: [
        "Questões dissertativas",
        "Específicas por área de conhecimento",
        "Redação obrigatória",
        "Duração: varia por curso"
      ]
    }
  ];

  const timeline = [
    { 
      period: "Maio", 
      event: "Abertura das inscrições", 
      status: "pending",
      description: "Período de inscrições no site da FUVEST"
    },
    { 
      period: "Setembro", 
      event: "Encerramento das inscrições", 
      status: "pending",
      description: "Data limite para inscrições e pagamento da taxa"
    },
    { 
      period: "Novembro", 
      event: "1ª Fase", 
      status: "pending",
      description: "Aplicação da primeira fase do vestibular"
    },
    { 
      period: "Dezembro", 
      event: "Resultado da 1ª Fase", 
      status: "pending",
      description: "Divulgação dos aprovados para a segunda fase"
    },
    { 
      period: "Janeiro", 
      event: "2ª Fase", 
      status: "pending",
      description: "Aplicação das provas da segunda fase"
    },
    { 
      period: "Fevereiro", 
      event: "Resultado Final", 
      status: "pending",
      description: "Divulgação das listas de aprovados"
    }
  ];

  const studyTips = [
    {
      title: "Foque nas disciplinas básicas",
      description: "Matemática, Português, História, Geografia, Física, Química e Biologia são fundamentais."
    },
    {
      title: "Pratique redação regularmente",
      description: "A redação tem peso significativo na 2ª fase. Pratique temas atuais e dissertativos."
    },
    {
      title: "Resolva provas anteriores",
      description: "O estilo das questões da FUVEST é característico. Familiarize-se com ele."
    },
    {
      title: "Tenha estratégia para a 1ª fase",
      description: "Gerencie bem o tempo e foque primeiro nas questões que tem mais segurança."
    },
    {
      title: "Prepare-se para a interdisciplinaridade",
      description: "As questões frequentemente conectam diferentes áreas do conhecimento."
    },
    {
      title: "Mantenha-se atualizado",
      description: "Questões sobre atualidades e temas contemporâneos são recorrentes."
    }
  ];

  const quotaSystem = [
    {
      category: "Escola Pública",
      percentage: "Varia por curso",
      description: "Estudantes que cursaram integralmente o ensino médio em escolas públicas"
    },
    {
      category: "Autodeclarados PPI",
      percentage: "Dentro das cotas EP",
      description: "Pretos, pardos e indígenas oriundos de escola pública"
    }
  ];

  const subjects = [
    "Português e Literatura",
    "Matemática",
    "História",
    "Geografia", 
    "Física",
    "Química",
    "Biologia",
    "Inglês",
    "Atualidades",
    "Conhecimentos Gerais"
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-purple-600 rounded-lg flex items-center justify-center mr-4">
              <MapPin className="text-white text-2xl" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground" data-testid="text-provao-title">
                Provão Paulista
              </h1>
              <p className="text-lg text-muted-foreground mt-2">Vestibular das Universidades Estaduais Paulistas</p>
            </div>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-provao-subtitle">
            Seu acesso às melhores universidades públicas de São Paulo
          </p>
        </div>

        {/* Overview */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Info className="h-5 w-5 text-purple-600" />
              <span>O que é o Provão Paulista?</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6" data-testid="text-provao-overview">
              O Provão Paulista, organizado pela FUVEST, é o vestibular que dá acesso às três principais universidades estaduais de São Paulo: USP (Universidade de São Paulo), UNICAMP (Universidade Estadual de Campinas) e UNESP (Universidade Estadual Paulista). É considerado um dos vestibulares mais concorridos e prestigiosos do Brasil.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="text-center p-4 bg-muted/30 rounded-lg" data-testid={`feature-${index}`}>
                  <feature.icon className={`h-8 w-8 ${feature.color} mx-auto mb-2`} />
                  <div className="text-lg font-bold">{feature.title}</div>
                  <div className="text-sm text-muted-foreground">{feature.description}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Universities */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <University className="h-5 w-5 text-purple-600" />
              <span>Universidades Participantes</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {universities.map((university, index) => (
                <div key={index} className="border border-border rounded-lg p-4 text-center" data-testid={`university-${index}`}>
                  <Badge className={`mb-3 ${university.color} text-lg px-3 py-1`}>
                    {university.name}
                  </Badge>
                  <h4 className="font-medium mb-2">{university.fullName}</h4>
                  <p className="text-sm text-muted-foreground">{university.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Exam Structure */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-purple-600" />
              <span>Estrutura do Exame</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {examPhases.map((phase, index) => (
                <div key={index} className="border border-border rounded-lg p-6" data-testid={`exam-phase-${index}`}>
                  <h4 className="font-bold text-lg mb-3 text-purple-600">{phase.phase}</h4>
                  <p className="text-muted-foreground mb-4">{phase.description}</p>
                  <div className="space-y-2">
                    {phase.characteristics.map((char, charIndex) => (
                      <div key={charIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full" />
                        <span className="text-sm">{char}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Timeline */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-purple-600" />
              <span>Cronograma 2024</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-start space-x-4" data-testid={`timeline-item-${index}`}>
                  <div className="w-20 text-sm font-medium text-muted-foreground">
                    {item.period}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="w-3 h-3 bg-purple-600 rounded-full" />
                      <span className="text-sm font-medium">{item.event}</span>
                    </div>
                    <p className="text-sm text-muted-foreground ml-5">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Subject Areas */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-purple-600" />
              <span>Disciplinas Cobradas</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4" data-testid="text-subjects-intro">
              A 1ª fase abrange conhecimentos de todas as disciplinas do ensino médio:
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {subjects.map((subject, index) => (
                <div key={index} className="flex items-center space-x-2 p-2 bg-purple-50 rounded-lg" data-testid={`subject-${index}`}>
                  <CheckCircle className="h-4 w-4 text-purple-500 flex-shrink-0" />
                  <span className="text-sm">{subject}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quota System */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-purple-600" />
              <span>Sistema de Cotas</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6" data-testid="text-quota-intro">
              As universidades estaduais paulistas possuem sistemas de ação afirmativa com reserva de vagas:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {quotaSystem.map((quota, index) => (
                <div key={index} className="border border-border rounded-lg p-4" data-testid={`quota-${index}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{quota.category}</h4>
                    <Badge variant="outline">{quota.percentage}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{quota.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start space-x-2">
                <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-800 font-medium">Importante:</p>
                  <p className="text-sm text-blue-700">
                    Cada universidade tem critérios específicos para suas cotas. Consulte o edital da instituição desejada.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Study Tips */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-purple-600" />
              <span>Dicas de Preparação</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {studyTips.map((tip, index) => (
                <div key={index} className="border border-border rounded-lg p-4" data-testid={`tip-${index}`}>
                  <h4 className="font-medium mb-2">{tip.title}</h4>
                  <p className="text-sm text-muted-foreground">{tip.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Official Link */}
        <Card>
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-bold text-foreground mb-4" data-testid="text-official-link-title">
              Acesse o Site Oficial
            </h3>
            <p className="text-muted-foreground mb-6" data-testid="text-official-link-description">
              Para se inscrever no vestibular e acessar informações detalhadas.
            </p>
            <Button className="bg-purple-600 hover:bg-purple-700 text-white" asChild data-testid="button-official-site">
              <a href="https://www.fuvest.br/" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                Acessar FUVEST
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
