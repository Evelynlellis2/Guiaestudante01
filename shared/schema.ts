import { z } from "zod";

export const chatMessageSchema = z.object({
  message: z.string().min(1, "Mensagem não pode estar vazia"),
  sessionId: z.string().optional(),
});

export const calculatorSchema = z.object({
  rendaFamiliar: z.number().min(0, "Renda familiar deve ser positiva"),
  numPessoas: z.number().min(1, "Número de pessoas deve ser pelo menos 1"),
});

export type ChatMessage = z.infer<typeof chatMessageSchema>;
export type CalculatorInput = z.infer<typeof calculatorSchema>;

export interface ChatResponse {
  response: string;
  sessionId: string;
}

export interface CalculatorResult {
  rendaPerCapita: number;
  rendaEmSalarios: number;
  elegibilidadeBolsaIntegral: boolean;
  elegibilidadeBolsaParcial: boolean;
  resultado: string;
}
