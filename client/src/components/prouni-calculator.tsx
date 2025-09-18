import { useState } from "react";
import { Calculator, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { CalculatorInput, CalculatorResult } from "@shared/schema";

export default function ProuniCalculator() {
  const [isOpen, setIsOpen] = useState(false);
  const [rendaFamiliar, setRendaFamiliar] = useState('');
  const [numPessoas, setNumPessoas] = useState('');
  const [result, setResult] = useState<CalculatorResult | null>(null);

  const calculatorMutation = useMutation({
    mutationFn: async (data: CalculatorInput): Promise<CalculatorResult> => {
      const response = await apiRequest('POST', '/api/calculator', data);
      return response.json();
    },
    onSuccess: (data) => {
      setResult(data);
    }
  });

  const handleCalculate = () => {
    const rendaNum = parseFloat(rendaFamiliar);
    const pessoasNum = parseInt(numPessoas);
    
    if (!rendaNum || !pessoasNum || pessoasNum <= 0) {
      alert('Por favor, preencha todos os campos corretamente.');
      return;
    }

    calculatorMutation.mutate({
      rendaFamiliar: rendaNum,
      numPessoas: pessoasNum
    });
  };

  const resetForm = () => {
    setRendaFamiliar('');
    setNumPessoas('');
    setResult(null);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Card className="program-card bg-gradient-to-br from-secondary/10 to-primary/10 rounded-xl border border-border p-6 shadow-sm cursor-pointer" data-testid="card-calculator">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mr-4">
              <Calculator className="text-secondary text-xl" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-card-foreground">Calculadora PROUNI</h3>
              <p className="text-sm text-muted-foreground">Renda Per Capita</p>
            </div>
          </div>
          <p className="text-muted-foreground mb-6">
            Descubra se sua renda familiar se enquadra nos critérios do PROUNI.
          </p>
          <Button className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90" data-testid="button-open-calculator">
            Calcular Agora
          </Button>
        </Card>
      </DialogTrigger>

      <DialogContent className="max-w-md" data-testid="calculator-modal">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Calculator className="h-5 w-5 text-secondary" />
            <span>Calculadora PROUNI</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <Label htmlFor="renda-familiar" className="text-sm font-semibold">
              Renda Familiar Bruta (R$)
            </Label>
            <Input
              id="renda-familiar"
              type="number"
              placeholder="Ex: 3000"
              value={rendaFamiliar}
              onChange={(e) => setRendaFamiliar(e.target.value)}
              data-testid="input-renda-familiar"
            />
          </div>
          
          <div>
            <Label htmlFor="num-pessoas" className="text-sm font-semibold">
              Número de Pessoas na Família
            </Label>
            <Input
              id="num-pessoas"
              type="number"
              placeholder="Ex: 4"
              value={numPessoas}
              onChange={(e) => setNumPessoas(e.target.value)}
              data-testid="input-num-pessoas"
            />
          </div>
          
          <Button 
            onClick={handleCalculate} 
            className="w-full" 
            disabled={calculatorMutation.isPending}
            data-testid="button-calculate"
          >
            {calculatorMutation.isPending ? 'Calculando...' : 'Calcular'}
          </Button>
          
          {result && (
            <Alert data-testid="calculator-result">
              <AlertDescription className="text-sm">
                <div className={`font-semibold ${
                  result.elegibilidadeBolsaIntegral 
                    ? 'text-green-600' 
                    : result.elegibilidadeBolsaParcial 
                    ? 'text-orange-600' 
                    : 'text-red-600'
                }`}>
                  {result.resultado}
                </div>
                <div className="mt-2 text-muted-foreground">
                  <p>Renda per capita: R$ {result.rendaPerCapita.toFixed(2)}</p>
                  <p>Equivale a {result.rendaEmSalarios.toFixed(2)} salários mínimos</p>
                </div>
              </AlertDescription>
            </Alert>
          )}

          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              onClick={resetForm}
              className="flex-1"
              data-testid="button-reset"
            >
              Limpar
            </Button>
            <Button 
              variant="outline" 
              onClick={() => setIsOpen(false)}
              className="flex-1"
              data-testid="button-close-modal"
            >
              Fechar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
