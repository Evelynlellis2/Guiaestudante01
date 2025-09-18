import type { Express } from "express";
import { createServer, type Server } from "http";
import OpenAI from "openai";
import { chatMessageSchema, calculatorSchema } from "@shared/schema";
import type { ChatResponse, CalculatorResult } from "@shared/schema";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key"
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Chatbot endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = chatMessageSchema.parse(req.body);
      
      const response = await openai.chat.completions.create({
        model: "gpt-5",
        messages: [
          {
            role: "system",
            content: `Você é um assistente educacional especializado em programas de ingresso ao ensino superior brasileiro. 
            Você deve ajudar estudantes com informações sobre PROUNI, SISU, ENEM, FIES e Provão Paulista.
            
            Sempre responda de forma clara, objetiva e útil. Use linguagem acessível e, quando apropriado, 
            forneça links oficiais ou dicas práticas. Se não souber algo específico, seja honesto sobre isso
            e sugira que o usuário consulte fontes oficiais.
            
            Responda sempre em português brasileiro e de forma educativa e encorajadora.`
          },
          {
            role: "user",
            content: message
          }
        ],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || '{"response": "Desculpe, não consegui processar sua pergunta. Tente novamente."}');
      
      const chatResponse: ChatResponse = {
        response: result.response || "Desculpe, ocorreu um erro ao processar sua mensagem.",
        sessionId: Date.now().toString()
      };

      res.json(chatResponse);
    } catch (error) {
      console.error("Erro no chatbot:", error);
      res.status(500).json({ 
        response: "Desculpe, ocorreu um erro interno. Tente novamente mais tarde.",
        sessionId: Date.now().toString()
      });
    }
  });

  // Calculator endpoint for PROUNI
  app.post("/api/calculator", async (req, res) => {
    try {
      const { rendaFamiliar, numPessoas } = calculatorSchema.parse(req.body);
      
      const rendaPerCapita = rendaFamiliar / numPessoas;
      const salarioMinimo = 1320; // Valor referencial 2024
      const rendaEmSalarios = rendaPerCapita / salarioMinimo;
      
      const elegibilidadeBolsaIntegral = rendaEmSalarios <= 1.5;
      const elegibilidadeBolsaParcial = rendaEmSalarios <= 3.0;
      
      let resultado = "";
      if (elegibilidadeBolsaIntegral) {
        resultado = `✅ Você pode concorrer a bolsa INTEGRAL (100%)! Sua renda per capita é de R$ ${rendaPerCapita.toFixed(2)} (${rendaEmSalarios.toFixed(2)} salários mínimos).`;
      } else if (elegibilidadeBolsaParcial) {
        resultado = `⚠️ Você pode concorrer a bolsa PARCIAL (50%)! Sua renda per capita é de R$ ${rendaPerCapita.toFixed(2)} (${rendaEmSalarios.toFixed(2)} salários mínimos).`;
      } else {
        resultado = `❌ Infelizmente sua renda está acima do limite do PROUNI. Sua renda per capita é de R$ ${rendaPerCapita.toFixed(2)} (${rendaEmSalarios.toFixed(2)} salários mínimos). Considere o FIES!`;
      }
      
      const calculatorResult: CalculatorResult = {
        rendaPerCapita,
        rendaEmSalarios,
        elegibilidadeBolsaIntegral,
        elegibilidadeBolsaParcial,
        resultado
      };

      res.json(calculatorResult);
    } catch (error) {
      console.error("Erro na calculadora:", error);
      res.status(400).json({ 
        error: "Dados inválidos fornecidos para o cálculo" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
