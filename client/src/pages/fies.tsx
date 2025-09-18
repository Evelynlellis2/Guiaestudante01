import { useSpeech } from "@/hooks/use-speech";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign, 
  Calculator, 
  Users, 
  Calendar, 
  FileText, 
  ExternalLink,
  CheckCircle,
  Info,
  Star,
  Percent,
  Clock,
  GraduationCap
} from "lucide-react";

export default function Fies() {
  useSpeech();

  const features = [
    {
      icon: Percent,
      title: "Até 100%",
      description: "Financiamento do curso",
      color: "text-blue-600"
    },
    {
      icon: Clock,
      title: "18 meses",
      description: "Período de carência após formatura",
      color: "text-green-600"
    },
    {
      icon: Calculator,
      title: "Juros Baixos",
      description: "Taxa de juros reduzida",
      color: "text-purple-600"
    }
  ];

  const modalidades = [
    {
      name: "FIES",
      description: "Modalidade com juros zero para renda familiar per capita até 3 salários mínimos",
      color: "bg-blue-100 text-blue-800",
      characteristics: [
        "Juros zero",
        "Renda até 3 salários mínimos per capita",
        "Financiamento de até 100%",
        "Garantia do FGEDUC"
      ]
    },
    {
      name: "P-FIES",
      description: "Programa de financiamento com recursos de bancos privados",
      color: "bg-green-100 text-green-800",
      characteristics: [
        "Juros variáveis por banco",
        "Renda até 5 salários mínimos per capita", 
        "Financiamento de 50% a 100%",
        "Garantia convencional"
      ]
    }
  ];

  const timeline = [
    { 
      period: "1º Semestre", 
      event: "Inscrições abertas", 
      status: "pending",
      description: "Período de inscrições para vagas do primeiro semestre letivo"
    },
    { 
      period: "Fevereiro", 
      event: "Resultado e pré-seleção", 
      status: "pending",
      description: "Divulgação dos pré-selecionados na primeira chamada"
    },
    { 
      period: "2º Semestre", 
      event: "Inscrições do meio do ano", 
      status: "pending",
      description: "Novo período de inscrições para o segundo semestre"
    },
    { 
      period: "Julho", 
      event: "Resultado e pré-seleção", 
      status: "pending",
      description: "Divulgação dos pré-selecionados da segunda chamada"
    }
  ];

  const requirements = [
    "Ter participado do ENEM a partir de 2010",
    "Ter obtido média das notas igual ou superior a 450 pontos",
    "Não ter zerado na redação do ENEM",
    "Ter renda familiar per capita de até 5 salários mínimos",
    "Não possuir diploma de curso superior",
    "Estar matriculado em curso superior não gratuito"
  ];

  const documents = [
    "RG e CPF do estudante e do fiador (se houver)",
    "Comprovante de residência",
    "Comprovante de renda de todos os membros da família",
    "Certidão de nascimento ou casamento",
    "Histórico escolar do ensino médio",
    "Certificado de conclusão do ensino médio",
    "Título de eleitor",
    "Certificado de reservista (para homens)"
  ];

  const repaymentPhases = [
    {
      phase: "1. Utilização",
      description: "Durante o curso, o estudante paga apenas os juros (FIES) ou uma parcela reduzida (P-FIES)",
      duration: "Duração do curso",
      color: "bg-blue-50 border-blue-200 text-blue-800"
    },
    {
      phase: "2. Carência",
      description: "Após a formatura, período sem pagamento de parcelas para organização financeira",
      duration: "18 meses",
      color: "bg-green-50 border-green-200 text-green-800"
    },
    {
      phase: "3. Amortização",
      description: "Pagamento das parcelas do financiamento por um período de até 3 vezes a duração do curso",
      duration: "Até 3x duração do curso",
      color: "bg-orange-50 border-orange-200 text-orange-800"
    }
  ];

  const tips = [
    {
      title: "Mantenha sua situação regular",
      description: "É fundamental manter a frequência e as notas em dia para não perder o benefício do financiamento."
    },
    {
      title: "Planeje o pagamento",
      description: "Use o período de carência para se organizar financeiramente e planejar o pagamento das parcelas."
    },
    {
      title: "Considere o mercado de trabalho",
      description: "Pesquise sobre as oportunidades de trabalho na sua área antes de escolher o curso."
    },
    {
      title: "Compare as modalidades",
      description: "Analise se o FIES tradicional ou P-FIES é mais vantajoso para seu perfil socioeconômico."
    },
    {
      title: "Negocie quando necessário",
      description: "Em caso de dificuldades, procure renegociar as condições antes de se tornar inadimplente."
    },
    {
      title: "Guarde toda documentação",
      description: "Mantenha organizados todos os documentos relacionados ao financiamento."
    }
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
              <DollarSign className="text-white text-2xl" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground" data-testid="text-fies-title">
                FIES
              </h1>
              <p className="text-lg text-muted-foreground mt-2">Fundo de Financiamento Estudantil</p>
            </div>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-fies-subtitle">
            Financie seus estudos e pague depois de formado
          </p>
        </div>

        {/* Overview */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Info className="h-5 w-5 text-blue-600" />
              <span>O que é o FIES?</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6" data-testid="text-fies-overview">
              O Fundo de Financiamento Estudantil (FIES) é um programa do Ministério da Educação destinado a financiar a graduação na educação superior de estudantes matriculados em cursos superiores não gratuitos na forma da Lei 10.260/2001. O programa possui duas modalidades: FIES e P-FIES.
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

        {/* Program Modalities */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle>Modalidades do Programa</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {modalidades.map((modalidade, index) => (
                <div key={index} className="border border-border rounded-lg p-6" data-testid={`modality-${index}`}>
                  <Badge className={`mb-3 ${modalidade.color}`}>
                    {modalidade.name}
                  </Badge>
                  <p className="text-muted-foreground mb-4">{modalidade.description}</p>
                  <div className="space-y-2">
                    {modalidade.characteristics.map((char, charIndex) => (
                      <div key={charIndex} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm">{char}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Requirements */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5 text-blue-600" />
              <span>Requisitos para Participar</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4" data-testid="text-requirements-intro">
              Para se candidatar ao FIES, o estudante deve atender aos seguintes critérios:
            </p>
            <div className="space-y-3">
              {requirements.map((requirement, index) => (
                <div key={index} className="flex items-start space-x-2" data-testid={`requirement-${index}`}>
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{requirement}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Timeline */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              <span>Cronograma 2024</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-start space-x-4" data-testid={`timeline-item-${index}`}>
                  <div className="w-24 text-sm font-medium text-muted-foreground">
                    {item.period}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <div className="w-3 h-3 bg-blue-600 rounded-full" />
                      <span className="text-sm font-medium">{item.event}</span>
                    </div>
                    <p className="text-sm text-muted-foreground ml-5">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Repayment Phases */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calculator className="h-5 w-5 text-blue-600" />
              <span>Como Funciona o Pagamento</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-6" data-testid="text-repayment-intro">
              O FIES possui três fases de pagamento, cada uma com características específicas:
            </p>
            
            <div className="space-y-6">
              {repaymentPhases.map((phase, index) => (
                <div key={index} className={`border rounded-lg p-4 ${phase.color}`} data-testid={`repayment-phase-${index}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{phase.phase}</h4>
                    <Badge variant="outline">{phase.duration}</Badge>
                  </div>
                  <p className="text-sm">{phase.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Required Documents */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-blue-600" />
              <span>Documentos Necessários</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4" data-testid="text-documents-intro">
              Para formalizar o contrato do FIES, você precisará apresentar:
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
              <Star className="h-5 w-5 text-blue-600" />
              <span>Dicas Importantes</span>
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
              Para se inscrever no FIES e acompanhar seu financiamento.
            </p>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white" asChild data-testid="button-official-site">
              <a href="https://fies.mec.gov.br/" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                Acessar Portal FIES
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
