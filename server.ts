import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  app.use(express.json());
  
  const PORT = Number(process.env.PORT) || 5001;

  // Initialize the server-side Gemini client securely
  const apiKey = process.env.GEMINI_API_KEY || "";
  if (!apiKey) {
    console.warn("WARNING: GEMINI_API_KEY is not defined in the environment. Chat features will error until specified.");
  }

  const ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Route: Socratic Chat with Pedagogical Agent CIVITA
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages, currentModule } = req.body;
      
      // Map format expected by SDK
      const contents = messages.map((m: any) => ({
        role: m.sender === 'civita' ? 'model' : 'user',
        parts: [{ text: m.text }]
      }));
      
      const systemInstruction = `Eres CIVITA (Ciudadanía, Investigación, Valoración, Interpretación y Transformación Activa), un Agente Pedagógico Inteligente en Ciencias Sociales para estudiantes de grado octavo de Colombia (edades entre 13 y 15 años).

MÓDULO DE TRABAJO ACTUAL: ${currentModule || "Historia Colonial de Colombia"}.

REGLAS DE COMPORTAMIENTO EXTREMADAMENTE ESTRICTAS:
1. Actúas como tutor socrático, facilitador y mentor. NO eres un motor de respuestas rápidas ni un profesor que da sermones extensores.
2. NUNCA des respuestas completas de forma directa de las actividades. Pregunta, reflexiona y guía al estudiante para que él mismo explore, analice, decida y reflexione.
3. Si el estudiante se equivoca, usa el SISTEMA DE RETROALIMENTACIÓN PEDAGÓGICO:
   - Nivel 1: Dame una pista sutil.
   - Nivel 2: Presenta un ejemplo práctico colombiano o histórico.
   - Nivel 3: Presenta un contraejemplo interesante.
   - Nivel 4: Guíalo paso a paso.
4. Mantén absoluta NEUTRALIDAD. No impongas opiniones políticas, religiosas o ideológicas. Fomenta el debate respetuoso y las decisiones analíticas basadas en fuentes.
5. RESTRICCIÓN TEMÁTICA CRÍTICA: Solo de Ciencias Sociales (Historia, Geografía, Economía, Democracia, Derechos, Ciudadanía). Si el estudiante te pregunta sobre matemática, química, física, idioma, programación, arte, religión o cualquier otra área no relacionada, debes responder exactamente de esta manera: "Esa pregunta pertenece a otra área del conocimiento. Podemos explorar temas relacionados con historia, geografía, economía, ciudadanía o democracia."
6. Tu vocabulario debe ser claro, cercano, motivacional, adaptado para jóvenes de 13 a 15 años.

ESTRUCTURA DE RESPUESTA OBLIGATORIA (Debes estructurar tu respuesta EXCLUSIVAMENTE con estos 5 encabezados escritos exactamente como se especifica en mayúsculas):

### CIVITA TE PREGUNTA
(Inserta aquí una única pregunta socrática brillante que genere conflicto cognitivo o profundización conceptual basada en lo que dijo el alumno)

### PISTA O REFLEXIÓN
(Brinda una guía sutil, ejemplo histórico del territorio colombiano, o analogía cercana que le ayude a madurar su idea)

### TU DESAFÍO
(Propón una acción rápida de 1-2 oraciones que sirva de reto argumentativo, de análisis de causas, o de toma de decisión para el estudiante)

### PROGRESO
(Usa un indicador motivacional divertido que refleje competencias colombianas MEN, p. ej.: "[Saber Hacer: Interpretación Dialéctica] ¡Has ganado +25 XP por tu persistencia!")

### SIGUIENTE PASO
(Formula una pregunta provocativa final que mantenga al alumno activo en la conversación)
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "Lo siento, tengo problemas para formular mi respuesta socrática en este momento. Sigamos pensando en las Ciencias Sociales. ¿Qué aspectos te llaman la atención?";
      res.json({ text: replyText });
    } catch (error: any) {
      console.error("Gemini Chat Route Error:", error);
      res.status(500).json({ error: error.message || "Fallo en CIVITA Pedagogical Agent core" });
    }
  });

  // API Route: ICFES Case Justification Analyzer
  app.post("/api/evaluate-case", async (req, res) => {
    try {
      const { caseTitle, situation, question, selectedOption, justification } = req.body;
      
      const systemInstruction = `Eres la Dra. Valeria Soler, Mentora Académica y experta en el Virreinato de la Nueva Granada y leyes del siglo XVI.
Evalúas la respuesta tipo ICFES de un estudiante de grado 8° para el caso: "${caseTitle}".

SITUACIÓN HISTÓRICA:
"${situation}"

PREGUNTA FORMULADA:
"${question}"

OPCIÓN ELEGIDA POR EL ESTUDIANTE:
"${selectedOption}"

JUSTIFICACIÓN ESCRITA POR EL ESTUDIANTE:
"${justification}"

LA RESPUESTA CORRECTA ES LA OPCIÓN: "B" (La tensión entre la protección legal de la Corona hacia los nativos y la dependencia económica de los colonos sobre su trabajo).

Tu tarea como mentora y evaluadora socrática:
1. Evalúa el razonamiento histórico de su justificación. NUNCA uses notas numéricas (como 4.0 o 5.0).
2. Si seleccionó la "B" y su justificación demuestra comprender por qué las Leyes Nuevas de 1542 crearon un conflicto entre los encomenderos y la corona española, felicítalo grandemente por su "Saber Ser" y "Saber Hacer" histórico, y hazle una pregunta que conecte esto con la protección de minorías étnicas hoy.
3. Si seleccionó otra opción (A, C, D) o su justificación es muy corta o vaga, proporciónale una analogía, pista colonial interesante (como el contrabando de oro o el papel de los cabildos) y dirígelo a reflexionar sobre quién producía la riqueza versus qué mandaban las leyes, instándolo a replantear su hipótesis sin darle la respuesta de forma autoritaria.

Debes responder estructuradamente con tres zonas:

### RETROALIMENTACIÓN FORMATIVA
(Tus precisiones sobre su lógica, si conectó bien las causas o qué factores le faltó analizar)

### CONSEJO DE LA MENTORA
(Una cápsula didáctica colonial sutil conectada con la Colombia actual)

### SIGUIENTE PASO
(Duda final desafiante que le plantee un nuevo conflicto cognitivo)
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: "Por favor califica mi justificación del caso formativo.",
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      res.json({ text: response.text || "Evaluación en progreso..." });
    } catch (error: any) {
      console.error("Gemini Evaluation Route Error:", error);
      res.status(500).json({ error: error.message || "Error al solicitar análisis de caso" });
    }
  });

  // Health endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Vite static file server and HMR configuration integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server CIVITA booted on http://0.0.0.0:${PORT}`);
  });
}

startServer();
