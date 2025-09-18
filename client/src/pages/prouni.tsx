import { useSpeech } from "@/hooks/use-speech";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ProuniCalculator from "@/components/prouni-calculator";
import { 
  GraduationCap, 
  DollarSign, 
  Users, 
  Calendar, 
  FileText, 
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Info
} from "lucide-react";

export default function Prouni() {
  useSpeech();

  const requirements = [
    "Ter cursado o ensino médio completo em escola pública",
    "Ter cursado o ensino médio completo em escola privada com bolsa integral",
    "Ser pessoa com deficiência",
    "Ser professor da rede pública de ensino básico (apenas para cursos de licenciatura)"
  ];

  const income_criteria = [
    {
      type: "Bolsa Integral (100%)",
      requirement: "Renda familiar per capita de até 1,5 salário mínimo",
      color: "bg-green-100 text-green-800"
    },
    {
      type: "Bolsa Parcial (50%)",
      requirement: "Renda familiar per capita de até 3 salários mínimos",
      color: "bg-blue-100 text-blue-800"
    }
  ];

  const documents = [
    "RG e CPF",
    "Comprovante de residência",
    "Certidão de nascimento ou casamento",
    "Histórico escolar do ensino médio",
    "Comprovantes de renda de todos os membros da família",
    "Declaração de imposto de renda (se houver)",
    "Extrato do FGTS (se houver)",
    "Comprovante de recebimento de benefícios sociais (se houver)"
  ];

  const timeline = [
    { period: "Janeiro", event: "Inscrições abertas", status: "pending" },
    { period: "Fevereiro", event: "Primeira chamada", status: "pending" },
    { period: "Março", event: "Segunda chamada", status: "pending" },
    { period: "Durante o ano", event: "Lista de espera", status: "pending" }
  ];

  const tips = [
    {
      title: "Organize sua documentação",
      description: "Prepare todos os documentos necessários com antecedência para evitar problemas na matrícula."
    },
    {
      title: "Fique atento aos prazos",
      description: "As chamadas têm prazos específicos para matrícula. Não perca essas datas importantes."
    },
    {
      title: "Considere várias opções",
      description: "Escolha até 2 cursos na inscrição, priorizando suas preferências reais."
    },
    {
      title: "Verifique os critérios das instituições",
      description: "Cada universidade pode ter requisitos específicos além dos critérios gerais do PROUNI."
    }
  ];

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mr-4">
              <GraduationCap className="text-primary-foreground text-2xl" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground" data-testid="text-prouni-title">
                PROUNI
              </h1>
              <p className="text-lg text-muted-foreground mt-2">Programa Universidade para Todos</p>
            </div>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-prouni-subtitle">
            Conheça o programa que oferece bolsas de estudo integrais e parciais em universidades privadas
          </p>
        </div>

        {/* Overview */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Info className="h-5 w-5 text-primary" />
              <span>O que é o PROUNI?</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4" data-testid="text-prouni-overview">
              O Programa Universidade para Todos (PROUNI) foi criado pelo Governo Federal em 2004 e oferece bolsas de estudo integrais e parciais (50%) em instituições privadas de educação superior, em cursos de graduação e sequenciais de formação específica, a estudantes brasileiros sem diploma de nível superior.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-primary/5 rounded-lg">
                <DollarSign className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Bolsas Integrais</div>
              </div>
              <div className="text-center p-4 bg-secondary/5 rounded-lg">
                <Users className="h-8 w-8 text-secondary mx-auto mb-2" />
                <div className="text-2xl font-bold text-secondary">50%</div>
                <div className="text-sm text-muted-foreground">Bolsas Parciais</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <GraduationCap className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-green-600">2,5M+</div>
                <div className="text-sm text-muted-foreground">Bolsas Concedidas</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Calculator Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6" data-testid="text-calculator-section-title">
            Verifique sua Elegibilidade
          </h2>
          <ProuniCalculator />
        </div>

        {/* Income Criteria */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle>Critérios de Renda</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {income_criteria.map((criteria, index) => (
                <div key={index} className="border border-border rounded-lg p-4" data-testid={`card-income-criteria-${index}`}>
                  <Badge className={`mb-2 ${criteria.color}`}>
                    {criteria.type}
                  </Badge>
                  <p className="text-sm text-muted-foreground">{criteria.requirement}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start space-x-2">
                <Info className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <p className="text-sm text-blue-800 font-medium">Importante:</p>
                  <p className="text-sm text-blue-700">
                    A renda per capita é calculada dividindo a renda bruta familiar pelo número de pessoas que compõem o grupo familiar.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Requirements */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle>Quem Pode Participar?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4" data-testid="text-requirements-intro">
              Para participar do PROUNI, o candidato deve atender a pelo menos um dos critérios abaixo:
            </p>
            <div className="space-y-3">
              {requirements.map((requirement, index) => (
                <div key={index} className="flex items-start space-x-2" data-testid={`requirement-${index}`}>
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{requirement}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
              <div className="flex items-start space-x-2">
                <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
                <div>
                  <p className="text-sm text-amber-800 font-medium">Atenção:</p>
                  <p className="text-sm text-amber-700">
                    Candidatos que já possuem diploma de curso superior não podem participar do PROUNI.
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
              <Calendar className="h-5 w-5 text-primary" />
              <span>Cronograma 2024</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-center space-x-4" data-testid={`timeline-item-${index}`}>
                  <div className="w-20 text-sm font-medium text-muted-foreground">
                    {item.period}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-primary/20 rounded-full" />
                      <span className="text-sm">{item.event}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Dica:</strong> Fique sempre atento ao site oficial do PROUNI para datas atualizadas e alterações no cronograma.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Required Documents */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-primary" />
              <span>Documentos Necessários</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4" data-testid="text-documents-intro">
              Para a matrícula, você precisará apresentar os seguintes documentos:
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
            <CardTitle>Dicas Importantes</CardTitle>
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
              Para se inscrever no PROUNI e obter informações oficiais atualizadas, acesse o portal do MEC.
            </p>
            <Button className="bg-primary hover:bg-primary/90" asChild data-testid="button-official-site">
              <a href="https://prouniportal.mec.gov.br/" target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4 mr-2" />
                Acessar PROUNI Portal
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
