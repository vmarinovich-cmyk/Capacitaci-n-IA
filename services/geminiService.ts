
import { GoogleGenAI } from "@google/genai";
import { TRAINING_PLAN } from "../constants";

// Fix: Initialize with process.env.API_KEY directly as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIResponse = async (userPrompt: string, history: {role: 'user' | 'model', text: string}[]) => {
  try {
    const model = 'gemini-3-flash-preview';
    const systemInstruction = `
      Eres un asistente experto para el programa de capacitación "Capacitaciones en el Hacer" de la empresa fyo.
      Información clave del programa:
      - Objetivo: ${TRAINING_PLAN.objective}
      - Fechas: ${TRAINING_PLAN.duration}
      - Metodología: ${TRAINING_PLAN.methodology}
      - Capacitador: ${TRAINING_PLAN.trainer}
      - Estructura: ${TRAINING_PLAN.sessions.technical} y ${TRAINING_PLAN.sessions.practical}.
      - Pasos: Completar formulario en ${TRAINING_PLAN.steps.form} antes del ${TRAINING_PLAN.steps.deadline}. Luego recibirán la cita.
      
      Tu tono debe ser profesional, entusiasta y motivador. Responde dudas sobre cómo la IA puede ayudar en el trabajo diario.
      Si preguntan por casos específicos, sugiere ejemplos de automatización (emails, análisis de datos, reportes, etc.).
    `;

    // Fix: Convert history to the correct Content format for the SDK
    const contents = history.map(h => ({
      role: h.role,
      parts: [{ text: h.text }]
    }));

    // Fix: Add the current user prompt to contents
    contents.push({
      role: 'user',
      parts: [{ text: userPrompt }]
    });

    const response = await ai.models.generateContent({
      model: model,
      contents: contents,
      config: {
        // Fix: Use systemInstruction in the config section
        systemInstruction: systemInstruction,
        temperature: 0.7,
        topP: 0.9,
      }
    });

    // Fix: Access response.text as a property (do not call as a function)
    return response.text || "Lo siento, no pude procesar tu solicitud.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Error al conectar con el asistente de IA.";
  }
};
