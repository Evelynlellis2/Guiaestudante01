import { useState, useEffect } from "react";
import { useSpeech } from "@/hooks/use-speech";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Edit, 
  BookOpen, 
  Clock, 
  Calendar, 
  FileText, 
  ExternalLink,
  CheckCircle,
  Info,
  Star,
  Target,
  Users,
  Award,
  DollarSign
} from "lucide-react";

// Countdown Component
function CountdownTimer({ targetDate, label }: { targetDate: string; label: string }) {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const target = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        };
      }
      return null;
    };

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    setTimeLeft(calculateTimeLeft());

    return () => clearInterval(timer);
  }, [targetDate]);

  if (!timeLeft) {
    return (
      <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
        <Badge className="bg-green-100 text-green-800 text-sm">
          ✅ {label} - Concluído
        </Badge>
      </div>
    );
  }

  return (
    <div className="text-center p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border glass-effect">
      <h4 className="font-semibold text-lg mb-3 text-primary">{label}</h4>
      <div className="grid grid-cols-4 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary pulse-animation">{timeLeft.days}</div>
          <div className="text-xs text-muted-foreground">Dias</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary pulse-animation">{timeLeft.hours}</div>
          <div className="text-xs text-muted-foreground">Horas</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary pulse-animation">{timeLeft.minutes}</div>
          <div className="text-xs text-muted-foreground">Min</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary pulse-animation">{timeLeft.seconds}</div>
          <div className="text-xs text-muted-foreground">Seg</div>
        </div>
      </div>
    </div>
  );
}

export default function Enem() {
  useSpeech();
  const [lastUpdated, setLastUpdated] = useState<string>("");

  useEffect(() => {
    // Auto-update timestamp every minute
    const updateTimer = setInterval(() => {
      setLastUpdated(new Date().toLocaleString('pt-BR'));
    }, 60000);

    setLastUpdated(new Date().toLocaleString('pt-BR'));
    
    return () => clearInterval(updateTimer);
  }, []);

  const features = [
    {
      icon: Users,
      title: "5+ Milhões",
      description: "Participantes por ano",
      color: "text-green-600"
    },
    {
      icon: BookOpen,
      title: "4 Áreas",
      description: "Linguagens, Matemática, Ciências Humanas e da Natureza",
      color: "text-blue-600"
    },
    {
      icon: Edit,
      title: "Redação",
      description: "Prova discursiva obrigatória",
      color: "text-purple-600"
    }
  ];

  const subjects = [
    {
      area: "Linguagens, Códigos e suas Tecnologias",
      color: "bg-blue-100 text-blue-800",
      topics: [
        "Língua Portuguesa",
        "Literatura",
        "Língua Estrangeira (Inglês ou Espanhol)",
        "Artes",
        "Educação Física",
        "Tecnologias da Informação"
      ]
    },
    {
      area: "Matemática e suas Tecnologias",
      color: "bg-green-100 text-green-800",
      topics: [
        "Álgebra",
        "Geometria",
        "Estatística",
        "Probabilidade",
        "Matemática Financeira",
        "Trigonometria"
      ]
    },
    {
      area: "Ciências da Natureza e suas Tecnologias",
      color: "bg-orange-100 text-orange-800",
      topics: [
        "Química",
        "Física",
        "Biologia",
        "Ecologia",
        "Meio Ambiente",
        "Saúde"
      ]
    },
    {
      area: "Ciências Humanas e suas Tecnologias",
      color: "bg-purple-100 text-purple-800",
      topics: [
        "História",
        "Geografia",
        "Filosofia",
        "Sociologia",
        "Atualidades",
        "Cidadania"
      ]
    }
  ];

  // Updated timeline with real dates for 2024/2025
  const timeline = [
    { 
      period: "Maio 2024", 
      event: "Abertura das inscrições", 
      status: "completed",
      date: "2024-05-27",
      description: "Período de inscrições no site oficial do INEP"
    },
    { 
      period: "Junho 2024", 
      event: "Encerramento das inscrições", 
      status: "completed",
      date: "2024-06-14",
      description: "Data limite para inscrições e pagamento da taxa"
    },
    { 
      period: "Outubro 2024", 
      event: "Cartão de confirmação", 
      status: "completed",
      date: "2024-10-23",
      description: "Disponibilização dos locais de prova"
    },
    { 
      period: "Novembro 2024", 
      event: "Aplicação das provas", 
      status: "completed",
      date: "2024-11-03",
      description: "1º dia: Linguagens e Ciências Humanas + Redação<br>2º dia: Matemática e Ciências da Natureza"
    },
    { 
      period: "Janeiro 2025", 
      event: "Divulgação dos resultados", 
      status: "active",
      date: "2025-01-13",
      description: "Notas individuais disponíveis na Página do Participante"
    },
    { 
      period: "Maio 2025", 
      event: "Próximas inscrições ENEM 2025", 
      status: "upcoming",
      date: "2025-05-26",
      description: "Início das inscrições para o ENEM 2025"
    }
  ];

  const studyTips = [
    {
      title: "Crie um cronograma de estudos",
      description: "Organize seu tempo dividindo as matérias ao longo da semana, dedicando mais tempo às suas dificuldades."
    },
    {
      title: "Pratique redação regularmente",
      description: "Escreva pelo menos uma redação por semana e peça para alguém corrigir ou use plataformas online."
    },
    {
      title: "Resolva provas anteriores",
      description: "Pratique com questões dos anos anteriores para se familiarizar com o estilo da prova."
    },
    {
      title: "Mantenha-se atualizado",
      description: "Leia notícias, acompanhe atualidades e temas que podem aparecer na redação."
    },
    {
      title: "Cuide da saúde mental",
      description: "Mantenha uma rotina equilibrada com descanso, exercícios e momentos de lazer."
    },
    {
      title: "Simule o dia da prova",
      description: "Faça simulados completos respeitando o tempo de prova para treinar seu ritmo."
    }
  ];

  const examInfo = [
    {
      day: "1º Dia",
      duration: "5h30min",
      subjects: "Linguagens e Ciências Humanas + Redação",
      questions: "90 questões + Redação"
    },
    {
      day: "2º Dia", 
      duration: "5h",
      subjects: "Matemática e Ciências da Natureza",
      questions: "90 questões"
    }
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16 slide-in-up hero-gradient py-12 rounded-xl">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-green-600 rounded-lg flex items-center justify-center mr-4 floating">
              <Edit className="text-white text-2xl" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground" data-testid="text-enem-title">
                ENEM
              </h1>
              <p className="text-lg text-muted-foreground mt-2">Exame Nacional do Ensino Médio</p>
            </div>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-4" data-testid="text-enem-subtitle">
            A principal porta de entrada para o ensino superior brasileiro
          </p>
          {lastUpdated && (
            <div className="glass-effect rounded-lg p-3 inline-block">
              <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Última atualização: {lastUpdated}</span>
                <div className="w-2 h-2 bg-green-500 rounded-full pulse-animation"></div>
              </div>
            </div>
          )}
        </div>

        {/* Overview */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Info className="h-5 w-5 text-green-600" />
              <span>O que é o ENEM?</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6" data-testid="text-enem-overview">
              O Exame Nacional do Ensino Médio (ENEM) foi criado em 1998 pelo Instituto Nacional de Estudos e Pesquisas Educacionais Anísio Teixeira (INEP) com o objetivo de avaliar o desempenho escolar dos estudantes ao término da educação básica. Atualmente, é a principal forma de acesso ao ensino superior no Brasil.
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

        {/* Exam Structure */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-green-600" />
              <span>Estrutura da Prova</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {examInfo.map((info, index) => (
                <div key={index} className="border border-border rounded-lg p-4" data-testid={`exam-day-${index}`}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-lg">{info.day}</h4>
                    <Badge className="bg-green-100 text-green-800">{info.duration}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{info.subjects}</p>
                  <p className="text-sm font-medium">{info.questions}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start space-x-2">
                <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-800 font-medium">Importante:</p>
                  <p className="text-sm text-blue-700">
                    O ENEM utiliza a Teoria de Resposta ao Item (TRI), que considera não apenas o número de acertos, 
                    mas também a coerência das respostas e o nível de dificuldade das questões.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subject Areas */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BookOpen className="h-5 w-5 text-green-600" />
              <span>Áreas de Conhecimento</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {subjects.map((subject, index) => (
                <div key={index} className="border border-border rounded-lg p-4" data-testid={`subject-area-${index}`}>
                  <Badge className={`mb-3 ${subject.color}`}>
                    {subject.area}
                  </Badge>
                  <div className="space-y-2">
                    {subject.topics.map((topic, topicIndex) => (
                      <div key={topicIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                        <span className="text-sm">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Timeline with Countdown */}
        <Card className="mb-12 neon-glow">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-green-600 floating" />
              <span>Cronograma ENEM 2024/2025</span>
              <Badge className="bg-green-100 text-green-800">Atualização Automática</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Active Events Countdown */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4 text-center">⏰ Próximos Eventos Importantes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {timeline
                  .filter(item => item.status === 'active' || item.status === 'upcoming')
                  .map((item, index) => (
                    <CountdownTimer
                      key={index}
                      targetDate={item.date}
                      label={item.event}
                    />
                  ))}
              </div>
            </div>

            {/* Complete Timeline */}
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-start space-x-4 feature-card p-4 rounded-lg" data-testid={`timeline-item-${index}`}>
                  <div className="w-24 text-sm font-medium text-muted-foreground">
                    {item.period}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <div className={`w-3 h-3 rounded-full ${
                        item.status === 'completed' ? 'bg-green-500' :
                        item.status === 'active' ? 'bg-blue-500 pulse-animation' :
                        'bg-gray-300'
                      }`} />
                      <span className="text-sm font-medium">{item.event}</span>
                      <Badge 
                        className={`text-xs ${
                          item.status === 'completed' ? 'bg-green-100 text-green-800' :
                          item.status === 'active' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {item.status === 'completed' ? '✅ Concluído' :
                         item.status === 'active' ? '🔴 Ativo' : '⏳ Próximo'}
                      </Badge>
                    </div>
                    <p 
                      className="text-sm text-muted-foreground ml-5" 
                      dangerouslySetInnerHTML={{ __html: item.description }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Study Tips */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-green-600" />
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

        {/* Uses of ENEM Score */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Award className="h-5 w-5 text-green-600" />
              <span>Para que serve a nota do ENEM?</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-primary/5 rounded-lg" data-testid="enem-use-sisu">
                <Target className="h-8 w-8 text-primary mx-auto mb-2" />
                <h4 className="font-medium mb-1">SISU</h4>
                <p className="text-sm text-muted-foreground">Universidades públicas federais</p>
              </div>
              <div className="text-center p-4 bg-secondary/5 rounded-lg" data-testid="enem-use-prouni">
                <Award className="h-8 w-8 text-secondary mx-auto mb-2" />
                <h4 className="font-medium mb-1">PROUNI</h4>
                <p className="text-sm text-muted-foreground">Bolsas em universidades privadas</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg" data-testid="enem-use-fies">
                <DollarSign className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <h4 className="font-medium mb-1">FIES</h4>
                <p className="text-sm text-muted-foreground">Financiamento estudantil</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg" data-testid="enem-use-certificate">
                <FileText className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <h4 className="font-medium mb-1">Certificação</h4>
                <p className="text-sm text-muted-foreground">Conclusão do Ensino Médio</p>
              </div>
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
              Para se inscrever no ENEM e acessar materiais de estudo oficiais.
            </p>
            <Button className="bg-green-600 hover:bg-green-700 text-white" asChild data-testid="button-official-site">
              <a href="https://enem.inep.gov.br/" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                Acessar Portal ENEM
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
