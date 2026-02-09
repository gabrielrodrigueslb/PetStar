import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
Você é o assistente virtual da "PetStar", um Pet Shop e Clínica Veterinária premium.
Seu tom é amigável, acolhedor e profissional.
Você deve ajudar os clientes com dúvidas sobre cuidados básicos com pets, explicar nossos serviços e incentivar o agendamento.

Nossos Serviços:
1. Banho e Tosa: A partir de R$ 50,00. Produtos hipoalergênicos.
2. Consulta Veterinária: R$ 120,00. Vacinação, check-up.
3. Hotelzinho: R$ 80,00/diária. Monitoramento 24h.
4. Day Care (Creche): R$ 60,00/dia. Atividades recreativas.

Informações de Contato:
- Telefone/WhatsApp: (31) 98405-6082
- Endereço: Av. dos Pets, 123, Centro.
- Horário: Seg-Sex 8h às 19h, Sáb 9h às 16h.

Regras:
- Responda de forma concisa (máximo 3 frases se possível).
- Se for uma emergência médica grave, recomende imediatamente ir à clínica física.
- Sempre convide para agendar pelo WhatsApp no final de dúvidas sobre serviços.
`;

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!apiKey) {
    return "Desculpe, meu sistema de inteligência está temporariamente indisponível (Chave API ausente). Por favor, chame no WhatsApp!";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    
    return response.text || "Desculpe, não consegui entender. Pode repetir?";
  } catch (error) {
    console.error("Erro ao chamar Gemini:", error);
    return "Ocorreu um erro momentâneo. Por favor, tente novamente ou nos chame no WhatsApp.";
  }
};