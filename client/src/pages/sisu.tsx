import { useSpeech } from "@/hooks/use-speech";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  University, 
  Users, 
  Calendar, 
  FileText, 
  ExternalLink,
  CheckCircle,
  Info,
  Star,
  BookOpen
} from "lucide-react";

export default function Sisu() {
  useSpeech();

  const features = [
    {
      icon: University,
      title: "130+ Universidades",
      description: "Instituições federais de ensino superior",
      color: "text-primary"
    },
    {
      icon: BookOpen,
      title: "6000+ Cursos",
      description: "Opções em todas as áreas do conhecimento",
      color: "text-secondary"
    },
    {
      icon: Users,
      title: "Sistema de Cotas",
      description: "Reserva de vagas para grupos específicos",
      color: "text-green-600"
    }
  ];

  const timeline = [
    { 
      period: "Janeiro", 
      event: "Inscrições do 1º semestre", 
      status: "active",
      description: "Período de inscrições para vagas do primeiro semestre"
    },
    { 
      period: "Fevereiro", 
      event: "Resultado e matrícula", 
      status: "pending",
      description: "Divulgação dos resultados e período de matrícula"
    },
    { 
      period: "Junho", 
      event: "Inscrições do 2º semestre", 
      status: "pending",
      description: "Período de inscrições para vagas do segundo semestre"
    },
    { 
      period: "Julho", 
      event: "Resultado e matrícula", 
      status: "pending",
      description: "Divulgação dos resultados e período de matrícula"
    }
  ];

  const quotaTypes = [
    {
      name: "Cotas Raciais",
      description: "Para candidatos pretos, pardos e indígenas",
      percentage: "Varia por instituição"
    },
    {
      name: "Cotas Sociais",
      description: "Para candidatos de escolas públicas",
      percentage: "Mínimo de 50%"
    },
    {
      name: "Cotas por Renda",
      description: "Para famílias com renda até 1,5 salário mínimo per capita",
      percentage: "Dentro das cotas sociais"
    },
    {
      name: "Pessoa com Deficiência",
      description: "Para candidatos com deficiência",
      percentage: "Conforme demanda"
    }
  ];

  const tips = [
    {
      title: "Use sua melhor nota do ENEM",
      description: "O SISU permite usar a nota do ENEM dos últimos anos, escolha a melhor."
    },
    {
      title: "Acompanhe as notas de corte",
      description: "As notas de corte são atualizadas diariamente durante as inscrições."
    },
    {
      title: "Pesquise sobre os cursos",
      description: "Conheça bem os cursos e universidades antes de fazer sua escolha."
    },
    {
      title: "Fique atento aos pesos",
      description: "Algumas instituições atribuem pesos diferentes às áreas de conhecimento."
    }
  ];

  const documents = [
    "Certificado de conclusão do ensino médio",
    "Histórico escolar do ensino médio",
    "Documento de identidade",
    "CPF",
    "Comprovante de residência",
    "Documentos específicos para cotas (se aplicável)",
    "Certificado de reservista (para homens)",
    "Título de eleitor (se maior de 18 anos)"
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-secondary rounded-lg flex items-center justify-center mr-4">
              <TrendingUp className="text-secondary-foreground text-2xl" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground" data-testid="text-sisu-title">
                SISU
              </h1>
              <p className="text-lg text-muted-foreground mt-2">Sistema de Seleção Unificada</p>
            </div>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-sisu-subtitle">
            Sua porta de entrada para as universidades federais brasileiras
          </p>
        </div>

        {/* Overview */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Info className="h-5 w-5 text-secondary" />
              <span>O que é o SISU?</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6" data-testid="text-sisu-overview">
              O Sistema de Seleção Unificada (SISU) é um sistema informatizado do Ministério da Educação (MEC) 
              por meio do qual instituições públicas de ensino superior oferecem vagas para candidatos participantes 
              do Exame Nacional do Ensino Médio (ENEM). A seleção é baseada na nota obtida no ENEM.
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

        {/* How It Works */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle>Como Funciona?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-start space-x-4" data-testid="step-1">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                  1
                </div>
                <div>
                  <h4 className="font-medium mb-2">Faça o ENEM</h4>
                  <p className="text-sm text-muted-foreground">
                    Primeiro, você deve ter participado do ENEM e não ter zerado a redação.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4" data-testid="step-2">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                  2
                </div>
                <div>
                  <h4 className="font-medium mb-2">Inscreva-se no SISU</h4>
                  <p className="text-sm text-muted-foreground">
                    Durante o período de inscrições, escolha até 2 opções de curso.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4" data-testid="step-3">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                  3
                </div>
                <div>
                  <h4 className="font-medium mb-2">Acompanhe as notas de corte</h4>
                  <p className="text-sm text-muted-foreground">
                    As notas de corte são atualizadas diariamente. Você pode alterar suas opções.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4" data-testid="step-4">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                  4
                </div>
                <div>
                  <h4 className="font-medium mb-2">Aguarde o resultado</h4>
                  <p className="text-sm text-muted-foreground">
                    Se selecionado, você terá um prazo para efetuar a matrícula.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Timeline */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-secondary" />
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
                      <div className={`w-3 h-3 rounded-full ${
                        item.status === 'active' ? 'bg-secondary' : 'bg-primary/20'
                      }`} />
                      <span className="text-sm font-medium">{item.event}</span>
                      {item.status === 'active' && (
                        <Badge className="bg-secondary text-secondary-foreground">
                          Em andamento
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground ml-5">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quota System */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-secondary" />
              <span>Sistema de Cotas</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6" data-testid="text-quota-intro">
              As universidades federais devem reservar pelo menos 50% das vagas para estudantes de escolas públicas, 
              com subdivisões por renda e critérios étnico-raciais.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quotaTypes.map((quota, index) => (
                <div key={index} className="border border-border rounded-lg p-4" data-testid={`quota-type-${index}`}>
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium">{quota.name}</h4>
                    <Badge variant="outline">{quota.percentage}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{quota.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Required Documents */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-secondary" />
              <span>Documentos para Matrícula</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4" data-testid="text-documents-intro">
              Após ser selecionado, você precisará apresentar os seguintes documentos para efetuar a matrícula:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {documents.map((document, index) => (
                <div key={index} className="flex items-center space-x-2" data-testid={`document-${index}`}>
                  <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                  <span className="text-sm">{document}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tips */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Star className="h-5 w-5 text-secondary" />
              <span>Dicas para o Sucesso</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tips.map((tip, index) => (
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
              Para se inscrever no SISU e acompanhar as notas de corte em tempo real.
            </p>
            <Button className="bg-secondary hover:bg-secondary/90" asChild data-testid="button-official-site">
              <a href="https://sisu.mec.gov.br/" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                Acessar Portal SISU
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
