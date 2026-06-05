import React, { useState, useEffect, useRef } from "react";
import { 
  motion, 
  AnimatePresence 
} from "motion/react";
import { 
  BookOpen, 
  HelpCircle, 
  User, 
  Award, 
  Layers, 
  MessageSquare, 
  ShieldAlert, 
  TrendingUp, 
  TrendingDown, 
  RefreshCw, 
  Sparkles, 
  Send, 
  Volume2, 
  VolumeX, 
  ShieldCheck, 
  Heart, 
  LayoutDashboard, 
  Brain, 
  Compass, 
  Landmark, 
  ClipboardList, 
  PenTool, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Star, 
  ChevronRight, 
  Play, 
  Info, 
  BarChart3, 
  AlertTriangle, 
  FileText 
} from "lucide-react";
import { 
  Message, 
  Clue, 
  LearningEvidence, 
  DiagnosticQuestion, 
  IcfesCase, 
  SimulationState, 
  Badge, 
  ReflectionEntry, 
  StudentProfile, 
  TeacherAnalytics, 
  ModuleNode 
} from "./types";
import { 
  initialModules, 
  diagnosticQuestions, 
  icfesCaseData, 
  initialSimulation, 
  badgesList, 
  initialReflections, 
  initialProfile, 
  initialTeacherStats 
} from "./data";

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>("dashboard");

  // Core Experience & Persisted States
  const [modules, setModules] = useState<ModuleNode[]>(() => {
    const saved = localStorage.getItem("civita_modules");
    return saved ? JSON.parse(saved) : initialModules;
  });

  const [profile, setProfile] = useState<StudentProfile>(() => {
    const saved = localStorage.getItem("civita_profile");
    return saved ? JSON.parse(saved) : initialProfile;
  });

  const [badges, setBadges] = useState<Badge[]>(() => {
    const saved = localStorage.getItem("civita_badges");
    return saved ? JSON.parse(saved) : badgesList;
  });

  const [reflections, setReflections] = useState<ReflectionEntry[]>(() => {
    const saved = localStorage.getItem("civita_reflections");
    return saved ? JSON.parse(saved) : initialReflections;
  });

  // Save states helper
  useEffect(() => {
    localStorage.setItem("civita_modules", JSON.stringify(modules));
  }, [modules]);

  useEffect(() => {
    localStorage.setItem("civita_profile", JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("civita_badges", JSON.stringify(badges));
  }, [badges]);

  useEffect(() => {
    localStorage.setItem("civita_reflections", JSON.stringify(reflections));
  }, [reflections]);

  // Audio Toggle State
  const [isAudioEnabled, setIsAudioEnabled] = useState<boolean>(true);

  // 1. Socratic Chat Room States
  const [chatMessages, setChatMessages] = useState<Message[]>([
    {
      id: "init-civita",
      sender: "civita",
      text: `### CIVITA TE PREGUNTA
¿Por qué crees que el rey de España dictaba leyes coloniales teóricamente protectoras para los nativos, pero en el territorio americano los encomenderos seguían obligándolos a trabajar sin descanso? ¿Quién mandaba de verdad?

### PISTA O REFLEXIÓN
Considera la gran distancia física entre España y la Nueva Granada en el siglo XVI, y piensa qué pasaba si los colonos dejaban de extraer oro para la Corona.

### TU DESAFÍO
Escribe en un breve enunciado si crees que la ley colonial se diseñó para ser cumplida o meramente para calmar la moral europea.

### PROGRESO
[Saber Ser: Conciencia Histórica] ¡Iniciando exploración socrática de octavo grado!

### SIGUIENTE PASO
Comenta: ¿Te parece que esa contradicción entre ley y realidad se parece en algo a las leyes de la Colombia actual?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  
  // Clue cards and dynamic scaffold tags
  const [interactiveClues, setInteractiveClues] = useState<Clue[]>([
    { id: "clue-distancia", title: "El factor distancia geográfica", text: "Un barco tardaba hasta 4 meses en llevar una orden real desde Sevilla hasta el puerto de Cartagena de Indias. Las autoridades locales aplicaban el principio de 'Se obedece pero no se ejecuta'.", isUnlocked: false },
    { id: "clue-finanzas", title: "El oro y las monarquías en quiebra", text: "La Corona española sostenía guerras en Europa y dependía absolutamente de las remesas de metales preciosos. Castigar duramente a los encomenderos reducía la producción minera.", isUnlocked: false },
    { id: "clue-mita", title: "Mita vs Encomienda", text: "Mientras la encomienda era la entrega de un grupo indígena a un colono para su cuidado (y explotación de su trabajo), la mita era turnos obligatorios de trabajo público minero. Ambos destruyeron el tejido demográfico rural.", isUnlocked: false }
  ]);
  
  const [learningEvidences, setLearningEvidences] = useState<LearningEvidence[]>([
    { id: "ev-1", text: "Comprende la fragilidad del control real en Indias.", completed: false },
    { id: "ev-2", text: "Identifica la contradicción legal-económica colonial.", completed: false },
    { id: "ev-3", text: "Asocia dinámicas de poder del siglo XVI con brechas contemporáneas.", completed: false }
  ]);

  // Handle addition of XP
  const awardXp = (amount: number, reason: string) => {
    setProfile(prev => {
      const newXp = prev.xp + amount;
      let newLevel = prev.level;
      let remainingXp = newXp;
      let max = prev.maxXp;

      if (remainingXp >= max) {
        newLevel += 1;
        remainingXp = remainingXp - max;
        // Level advancement triggers badge unlocks or messages!
        addToast(`🏆 ¡FELICITACIONES! Has subido al Nivel ${newLevel} de Ciencias Sociales: ${newLevel === 5 ? "Investigador de la Nueva Granada" : "Pensador Avanzado"}`);
        
        // Unlock badges
        if (newLevel === 5) {
          setBadges(badgesPrev => 
            badgesPrev.map(b => b.id === "territorial" ? { ...b, status: "unlocked", type: "gold" } : b)
          );
        }
      }

      return {
        ...prev,
        xp: remainingXp,
        level: newLevel,
        roleTitle: newLevel >= 5 ? "Investigador Histórico" : prev.roleTitle,
        radarScores: {
          thinking: Math.min(100, prev.radarScores.thinking + 2),
          citizenship: Math.min(100, prev.radarScores.citizenship + 1),
          history: Math.min(100, prev.radarScores.history + 3),
          geography: prev.radarScores.geography,
          economy: prev.radarScores.economy
        }
      };
    });
    addToast(`✨ +${amount} XP: ${reason}`);
  };

  // 2. Case Study (ICFES Model) States
  const [selectedCaseOption, setSelectedCaseOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [caseJustification, setCaseJustification] = useState<string>("");
  const [caseResult, setCaseResult] = useState<string>("");
  const [isCaseLoading, setIsCaseLoading] = useState<boolean>(false);
  const [caseFeedbackParsed, setCaseFeedbackParsed] = useState<{
    retro: string;
    advise: string;
    next: string;
  } | null>(null);

  // 3. Simulation States
  const [simState, setSimState] = useState<SimulationState>(initialSimulation);
  const [simHistory, setSimHistory] = useState<{ dilemma: string; dec: string; result: string }[]>([]);

  // 4. Diagnostic Quiz States
  const [quizQuestionIndex, setQuizQuestionIndex] = useState<number>(0);
  const [quizSelectedOptionId, setQuizSelectedOptionId] = useState<string | null>(null);
  const [quizResultCategory, setQuizResultCategory] = useState<string | null>(null);

  // 5. Journal / Reflection State
  const [currentPrompt, setCurrentPrompt] = useState<string>("¿Qué te sorprendió más sobre la contradicción de las leyes coloniales hoy?");
  const [reflectionText, setReflectionText] = useState<string>("");
  const [reflectionSentiment, setReflectionSentiment] = useState<'positive' | 'neutral' | 'sad' | 'insight'>('insight');

  // Teacher Classroom Filters
  const [teacherStats, setTeacherStats] = useState<TeacherAnalytics>(initialTeacherStats);
  const [classSearch, setClassSearch] = useState<string>("");
  const [classFilter, setClassFilter] = useState<string>("todos");
  const [selectedGrade, setSelectedGrade] = useState<string>("8A");

  // App notification toasts states
  const [toasts, setToasts] = useState<{ id: string; msg: string }[]>([]);
  const addToast = (msg: string) => {
    const id = Math.random().toString(36).substring(7);
    setToasts(prev => [...prev, { id, msg }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  };

  // Scroll logic for chat
  const chatBottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isChatLoading]);

  // Parsing of Socratic Responses
  interface ParsedCivita {
    question: string;
    clue: string;
    challenge: string;
    progress: string;
    nextStep: string;
    bodyText: string;
  }

  const parseCivitaText = (text: string): ParsedCivita => {
    const res: ParsedCivita = {
      question: "",
      clue: "",
      challenge: "",
      progress: "",
      nextStep: "",
      bodyText: ""
    };

    const sections = text.split(/###\s+/);
    let generalText = "";

    sections.forEach(sec => {
      const trimmed = sec.trim();
      if (trimmed.startsWith("CIVITA TE PREGUNTA")) {
        res.question = trimmed.replace("CIVITA TE PREGUNTA", "").trim();
      } else if (trimmed.startsWith("PISTA O REFLEXIÓN")) {
        res.clue = trimmed.replace("PISTA O REFLEXIÓN", "").trim();
      } else if (trimmed.startsWith("TU DESAFÍO")) {
        res.challenge = trimmed.replace("TU DESAFÍO", "").trim();
      } else if (trimmed.startsWith("PROGRESO")) {
        res.progress = trimmed.replace("PROGRESO", "").trim();
      } else if (trimmed.startsWith("SIGUIENTE PASO")) {
        res.nextStep = trimmed.replace("SIGUIENTE PASO", "").trim();
      } else {
        if (sec.trim() !== "") {
          generalText += sec.trim() + "\n";
        }
      }
    });

    res.bodyText = generalText.trim();
    return res;
  };

  // Parsing support for ICFES Evaluation
  const parseMentorFeedback = (text: string) => {
    const parts = text.split(/###\s+/);
    let retro = "";
    let advise = "";
    let next = "";

    parts.forEach(part => {
      const trimmed = part.trim();
      if (trimmed.startsWith("RETROALIMENTACIÓN FORMATIVA")) {
        retro = trimmed.replace("RETROALIMENTACIÓN FORMATIVA", "").trim();
      } else if (trimmed.trim().startsWith("CONSEJO DE LA MENTORA")) {
        advise = trimmed.replace("CONSEJO DE LA MENTORA", "").trim();
      } else if (trimmed.startsWith("SIGUIENTE PASO")) {
        next = trimmed.replace("SIGUIENTE PASO", "").trim();
      }
    });

    if (!retro && !advise && !next) {
      retro = text;
    }

    setCaseFeedbackParsed({ retro, advise, next });
  };

  // POST Request to Socratic /api/chat
  const handleSendChat = async (overrideInput?: string) => {
    const textToSend = overrideInput || chatInput;
    if (!textToSend.trim() || isChatLoading) return;

    setChatInput("");
    const newStudentMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: 'student',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const updatedMessages = [...chatMessages, newStudentMsg];
    setChatMessages(updatedMessages);
    setIsChatLoading(true);

    // Dynamic Socratic Evidences
    if (textToSend.toLowerCase().includes("rey") || textToSend.toLowerCase().includes("reyes") || textToSend.toLowerCase().includes("españa")) {
      completeEvidence("ev-1");
    }
    if (textToSend.toLowerCase().includes("oro") || textToSend.toLowerCase().includes("tributo") || textToSend.toLowerCase().includes("economia") || textToSend.toLowerCase().includes("económico")) {
      completeEvidence("ev-2");
    }
    if (textToSend.toLowerCase().includes("hoy") || textToSend.toLowerCase().includes("actual") || textToSend.toLowerCase().includes("colombia")) {
      completeEvidence("ev-3");
    }

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ sender: m.sender, text: m.text })),
          currentModule: "Contradicciones de las Leyes de Indias y la Mita"
        })
      });

      if (!response.ok) throw new Error("API falló");
      const data = await response.json();

      const civitaReply: Message = {
        id: `civ-${Date.now()}`,
        sender: 'civita',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatMessages(prev => [...prev, civitaReply]);
      awardXp(25, "Intercambio de Diálogo Socrático exitoso");
    } catch (e) {
      console.error(e);
      addToast("☹ El servidor no respondió. CIVITA usará andamiaje offline...");
      
      // Fallback response inside sandbox
      const fallbackReply: Message = {
        id: `civ-offline-${Date.now()}`,
        sender: 'civita',
        text: `### CIVITA TE PREGUNTA
¡Excelente esfuerzo bajo andamiaje local! Aprecio tu persistencia en Ciencias Sociales. ¿Consideras que el factor distancia o el factor rentabilidad del oro colonial era el motor que justificaba incumplir la ley?

### PISTA O REFLEXIÓN
Analiza cómo las instituciones coloniales como la Real Audiencia adaptaban los mandatos europeos a las realidades tributarias americanas.

### TU DESAFÍO
Brinda un ejemplo moderno donde creas que una ley en Colombia está escrita pero su cumplimiento enfrenta obstáculos reales.

### PROGRESO
[Saber Conocer: Estructuras Históricas] +20 XP por persistir activamente en tu clase.

### SIGUIENTE PASO
¿Te gustaría continuar hacia la Brújula de Diagnóstico o prefieres ver la simulación económica del territorio?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, fallbackReply]);
      awardXp(20, "Andamiaje socrático local activado");
    } finally {
      setIsChatLoading(false);
    }
  };

  const completeEvidence = (id: string) => {
    setLearningEvidences(prev => {
      const isAlreadyCompleted = prev.find(e => e.id === id)?.completed;
      if (isAlreadyCompleted) return prev;
      
      const nextEv = prev.map(e => e.id === id ? { ...e, completed: true } : e);
      addToast("🎯 Evidencia de aprendizaje completada para tu portafolio");
      awardXp(50, "Criterio de Evaluación MEN desbloqueado");
      return nextEv;
    });
  };

  // POST Request to Case Evaluation `/api/evaluate-case`
  const handleEvaluateCase = async () => {
    if (!selectedCaseOption) {
      addToast("⚠ Primero selecciona una opción (A, B, C o D)");
      return;
    }
    if (caseJustification.trim().length < 15) {
      addToast("⚠ Escribe una justificación más detallada (mínimo 15 caracteres) para que la mentora pueda evaluar tu pensamiento.");
      return;
    }

    setIsCaseLoading(true);
    try {
      const response = await fetch("/api/evaluate-case", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseTitle: icfesCaseData.caseTitle,
          situation: icfesCaseData.situation,
          question: icfesCaseData.question,
          selectedOption: selectedCaseOption,
          justification: caseJustification
        })
      });

      if (!response.ok) throw new Error("Caso falló");
      const data = await response.json();
      setCaseResult(data.text);
      parseMentorFeedback(data.text);

      if (selectedCaseOption === "B") {
        awardXp(100, "Caso de estudio ICFES resuelto correctamente");
        setProfile(prev => ({
          ...prev,
          radarScores: {
            ...prev.radarScores,
            history: Math.min(100, prev.radarScores.history + 5),
            thinking: Math.min(100, prev.radarScores.thinking + 4)
          }
        }));
        
        // Mark module as progressive
        setModules(modPrev => 
          modPrev.map(m => m.id === "geografia" ? { ...m, progress: 100, status: "completed" } : m)
        );
        addToast("🌟 ¡Felicitaciones! Has completado el módulo de Geografía e Historia Colonial");
      } else {
        awardXp(30, "Revisión dialéctica del caso colonia");
      }
    } catch (e) {
      console.error(e);
      addToast("☹ Error en el servidor de evaluación. Ofreciendo análisis escolar local...");
      
      const offlineFeedback = `### RETROALIMENTACIÓN FORMATIVA
Has elegido la opción ${selectedCaseOption}. Si elegiste la B, ¡has acertado! La encomienda refleja de forma precisa la colisión entre el marco legal humanitario (impulsado por fray Bartolomé de las Casas) y las necesidades de los conquistadores para dominar la agricultura y la minería. Tu argumento es valioso y demuestra comprensión histórica.

### CONSEJO DE LA MENTORA
En las ciencias sociales de octavo grado, estudiar la colonia nos ayuda a entender por qué ciertos grupos vulnerables siguen desprovistos de garantías reales en áreas rurales colombianas hoy.

### SIGUIENTE PASO
Reflexiona: ¿Qué mecanismo constitucional contemporáneo protege hoy en día a nuestros resguardos indígenas?`;
      
      setCaseResult(offlineFeedback);
      parseMentorFeedback(offlineFeedback);
      awardXp(25, "Análisis de caso local completado");
    } finally {
      setIsCaseLoading(false);
    }
  };

  // Reset case challenge
  const handleResetCase = () => {
    setSelectedCaseOption(null);
    setCaseJustification("");
    setCaseResult("");
    setCaseFeedbackParsed(null);
  };

  // Simulating Decision Impacts
  const handleSimulationChoice = (opt: any) => {
    // Apply changes with floor and ceiling limits of 100
    const newTrust = Math.min(100, Math.max(0, simState.socialTrust + opt.impact.trust));
    const newEconomy = Math.min(100, Math.max(0, simState.economicGrowth + opt.impact.economy));
    const newSustain = Math.min(100, Math.max(0, simState.sustainability + opt.impact.sustainability));

    setSimState(prev => ({
      ...prev,
      socialTrust: newTrust,
      economicGrowth: newEconomy,
      sustainability: newSustain
    }));

    const resultMessage = `Decidiste: "${opt.title}". Impacto en tu gestión alcaldía: Confianza (${opt.impact.trust > 0 ? "+" : ""}${opt.impact.trust}%), Economía (${opt.impact.economy > 0 ? "+" : ""}${opt.impact.economy}%), Sostenibilidad (${opt.impact.sustainability > 0 ? "+" : ""}${opt.impact.sustainability}%).`;
    
    setSimHistory(prev => [
      {
        dilemma: simState.dilemmaTitle,
        dec: opt.title,
        result: resultMessage
      },
      ...prev
    ]);

    awardXp(40, "Dilema municipal resuelto y evaluado");
    
    // Check if achievements can be earned
    if (simHistory.length >= 2) {
      setBadges(badgesPrev => 
        badgesPrev.map(b => b.id === "paz" ? { ...b, status: "unlocked", type: "silver" } : b)
      );
    }

    addToast(`🗳 Decisión registrada: ${opt.title}`);
  };

  const handleResetSimulation = () => {
    setSimState(initialSimulation);
    setSimHistory([]);
    addToast("🔄 Simulación de Gobernanza territorial reiniciada");
  };

  // Diagnostic Quiz Step Manager
  const handleQuizChoice = (option: any) => {
    setQuizSelectedOptionId(option.id);
    setQuizResultCategory(option.category);
  };

  const handleNextQuiz = () => {
    if (!quizSelectedOptionId) {
      addToast("⚠ Selecciona una de las opciones para orientar tu brújula.");
      return;
    }
    
    // In our single-question diagnostic showcase, we complete it immediately and set archetype
    setProfile(prev => ({
      ...prev,
      roleTitle: `${quizResultCategory} Social`,
      roleDescription: `Estudiante de Grado 8 con alta afinidad al perfil '${quizResultCategory}'. Buscas transformar realidades colombianas con conocimiento.`
    }));

    awardXp(80, "Brújula Histórica Diagnóstica Completada");
    addToast(`🧭 Brújula configurada: ¡Eres un estudiante tipo ${quizResultCategory}!`);
    setActiveTab("dashboard");
    
    // Open dialog info
    addToast("📊 Tu perfil ha sido modificado basado en tus respuestas diagnósticas");
  };

  // Reflection Journal Registering
  const handleSaveReflection = (e: React.FormEvent) => {
    e.preventDefault();
    if (reflectionText.trim().length < 10) {
      addToast("⚠ Por favor, extiende tu reflexión para acumular tus XP.");
      return;
    }

    const newEntry: ReflectionEntry = {
      id: `ref-${Date.now()}`,
      date: new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' }),
      topic: "Contradicción Colonial y Democracia",
      sentiment: reflectionSentiment,
      questions: {
        surprised: reflectionText,
        applied: "Se conecta con las veedurías y personerías estudiantiles locales.",
        freeWriting: "Sentimiento registrado: " + reflectionSentiment
      }
    };

    setReflections(prev => [newEntry, ...prev]);
    setReflectionText("");
    awardXp(60, "Entrada del diario de reflexión pedagógica completada");

    // Dynamic scale skills
    setProfile(prev => ({
      ...prev,
      radarScores: {
        ...prev.radarScores,
        citizenship: Math.min(100, prev.radarScores.citizenship + 6),
        thinking: Math.min(100, prev.radarScores.thinking + 4)
      }
    }));
  };

  // Custom mathematical calculation for Radar Chart
  const renderRadarChart = () => {
    const { thinking, citizenship, history, geography, economy } = profile.radarScores;
    const scores = [thinking, citizenship, history, geography, economy];
    const labels = ["P. Crítico", "Ciudadanía", "C. Histórica", "Geografía", "Economía"];
    
    const width = 320;
    const height = 320;
    const cx = width / 2;
    const cy = height / 2;
    const radius = 100;
    
    // Calculates X & Y coordinates on mathematical angle
    const getCoordinates = (value: number, index: number) => {
      const angle = (Math.PI * 2 / 5) * index - Math.PI / 2;
      const r = (value / 100) * radius;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      return { x, y };
    };

    // Outer grid rings
    const gridRings = [0.25, 0.5, 0.75, 1.0];
    
    // Building polygon chain
    const points = scores.map((val, i) => {
      const { x, y } = getCoordinates(val, i);
      return `${x},${y}`;
    }).join(" ");

    return (
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-[340px] mx-auto filter drop-shadow-sm">
        {/* Render grid rings */}
        {gridRings.map((ring, rIdx) => {
          const ringPoints = Array.from({ length: 5 }).map((_, i) => {
            const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
            const r = ring * radius;
            return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
          }).join(" ");
          
          return (
            <polygon 
              key={rIdx} 
              points={ringPoints} 
              fill="none" 
              stroke="#e2e8f0" 
              strokeWidth="1" 
              strokeDasharray={rIdx % 2 !== 0 ? "4" : undefined}
            />
          );
        })}

        {/* Axis Web lines */}
        {labels.map((_, i) => {
          const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
          const outerX = cx + radius * Math.cos(angle);
          const outerY = cy + radius * Math.sin(angle);
          return (
            <line 
              key={i} 
              x1={cx} 
              y1={cy} 
              x2={outerX} 
              y2={outerY} 
              stroke="#cbd5e1" 
              strokeWidth="1"
            />
          );
        })}

        {/* Scores fill Area */}
        <polygon 
          points={points} 
          fill="rgba(59, 130, 246, 0.25)" 
          stroke="#3b82f6" 
          strokeWidth="2.5" 
          className="transition-all duration-700 ease-out"
        />

        {/* Draw data nodes */}
        {scores.map((val, i) => {
          const { x, y } = getCoordinates(val, i);
          return (
            <circle 
              key={i} 
              cx={x} 
              cy={y} 
              r="4.5" 
              fill="#2563eb" 
              stroke="#ffffff" 
              strokeWidth="2" 
            />
          );
        })}

        {/* Labels at outer bounds */}
        {labels.map((label, i) => {
          const angle = (Math.PI * 2 / 5) * i - Math.PI / 2;
          const labelDist = radius + 22;
          const lx = cx + labelDist * Math.cos(angle);
          const ly = cy + labelDist * Math.sin(angle);
          
          // Slight adjust for alignment
          let textAnchor = "middle";
          if (Math.cos(angle) > 0.1) textAnchor = "start";
          if (Math.cos(angle) < -0.1) textAnchor = "end";

          return (
            <text 
              key={i} 
              x={lx} 
              y={ly + 4} 
              textAnchor={textAnchor} 
              className="text-[10px] font-display font-semibold fill-slate-600 uppercase tracking-wider"
            >
              {label} ({scores[i]}%)
            </text>
          );
        })}
      </svg>
    );
  };

  // Search filter for student list inside panels
  const filteredStudents = teacherStats.students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(classSearch.toLowerCase());
    if (classFilter === "todos") return matchesSearch;
    if (classFilter === "Sobresaliente") return matchesSearch && student.performance === "Sobresaliente";
    if (classFilter === "Básico") return matchesSearch && student.performance === "Básico";
    if (classFilter === "Bajo") return matchesSearch && student.performance === "Bajo";
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-natural-bg font-sans text-stone-800 flex flex-col border-8 border-natural-border selection:bg-olive-150 selection:text-olive-900">
      
      {/* 1. Header and Premium Navigation Suite (Desktop Menu & Selector) */}
      <header className="bg-white border-b border-natural-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo Brand Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-olive-500 flex items-center justify-center text-white font-display italic font-bold text-xl shadow-card">
              C
            </div>
            <div>
              <h1 className="text-lg font-display font-bold tracking-tight text-olive-500">
                CIVITA
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-[#5A6048] opacity-60 font-semibold">
                Agente Pedagógico Inteligente
              </p>
            </div>
          </div>

          {/* Quick Stats Widget */}
          <div className="flex items-center gap-5 bg-stone-50/80 px-4 py-1.5 rounded-2xl border border-natural-border">
            <div className="text-xs">
              <span className="font-semibold text-stone-500">Sesión:</span>{" "}
              <span className="bg-olive-50 text-olive-700 font-bold px-2 py-0.5 rounded-full text-[10px]">
                {profile.name}
              </span>
            </div>
            <div className="h-4 w-px bg-stone-200"></div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-clay-500" />
              <span className="text-xs font-semibold text-stone-700">
                LVL {profile.level} • {profile.xp} XP
              </span>
            </div>
            <div className="h-4 w-px bg-stone-200"></div>
            <button 
              onClick={() => setIsAudioEnabled(!isAudioEnabled)} 
              title={isAudioEnabled ? "Mutear lector de voz" : "Activar lector de voz"}
              className="text-stone-400 hover:text-olive-600 transition"
            >
              {isAudioEnabled ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* 2. Panoramic Learning Matrix TABS (Interactive Developer/User menu) */}
        <div className="bg-olive-500 text-olive-100 overflow-x-auto border-t border-natural-border flex scrollbar-none">
          <div className="max-w-7xl mx-auto px-4 flex gap-1 py-1.5 whitespace-nowrap">
            {[
              { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
              { id: "journey", icon: BookOpen, label: "Ruta de Aprendizaje" },
              { id: "mentor", icon: Brain, label: "Chat Socrático (CIVITA)" },
              { id: "diagnostic", icon: Compass, label: "Brújula Diagnóstica" },
              { id: "simulations", icon: Layers, label: "Simulación Territorial" },
              { id: "cases", icon: Landmark, label: "Casos ICFES" },
              { id: "reflect", icon: PenTool, label: "Diario de Reflexión" },
              { id: "badges", icon: Award, label: "Logros e Insignias" },
              { id: "profile", icon: User, label: "Mi Perfil" },
              { id: "teacher", icon: Users, label: "Panel Docente" }
            ].map((tab) => {
              const IconComp = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition duration-150 ${
                    isActive 
                    ? "bg-clay-500 text-white shadow-sm" 
                    : "hover:bg-olive-600 text-olive-100 hover:text-white"
                  }`}
                >
                  <IconComp className="w-3.5 h-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* 3. Toast Notifications Overlay */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-sm">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div 
              key={t.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="bg-olive-900 text-white px-4 py-3 rounded-xl shadow-card flex items-center gap-2 text-xs font-semibold border border-olive-800"
            >
              <Sparkles className="w-4 h-4 text-clay-300 shrink-0" />
              <span>{t.msg}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 4. Active Perspective Layout Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="w-full"
          >
            
            {/* VIEW 1: STUDENT HOME / DASHBOARD */}
            {activeTab === "dashboard" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left Column: Greeting & Missions */}
                <div className="lg:col-span-2 space-y-6">
                  
                  {/* Hero Welcom */}
                  <div className="bg-white p-6 rounded-3xl border border-natural-border shadow-card relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-olive-100/40 rounded-full blur-2xl -mr-10 -mt-10"></div>
                    <h2 className="text-2xl font-display italic font-bold text-olive-500 tracking-tight flex items-center gap-2">
                      ¡Hola, {profile.name}! 👋
                    </h2>
                    <p className="text-stone-600 text-sm mt-1 max-w-lg">
                      Bienvenido hoy a tu ecosistema pedagógico. CIVITA está lista para desafiar tu sentido crítico e histórico en Ciencias Sociales de grado 8.
                    </p>

                    {/* Progress Bar Wrapper */}
                    <div className="mt-6 bg-stone-50 p-4 rounded-2xl border border-natural-border">
                      <div className="flex justify-between items-center mb-1 text-xs font-bold text-stone-650">
                        <span className="font-serif italic text-olive-500">Ruta de Aprendizaje • Nivel {profile.level}</span>
                        <span className="text-clay-500 font-bold">{profile.xp} / 2000 XP</span>
                      </div>
                      <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-olive-500 h-full rounded-full transition-all duration-550" 
                          style={{ width: `${(profile.xp / 2000) * 100}%` }}
                        ></div>
                      </div>
                      <p className="text-[11px] text-stone-500 mt-2 font-medium">
                        Ganando 750 XP más, subirás al <strong className="text-clay-600 font-serif italic">Nivel 5: Investigador Histórico</strong>.
                      </p>
                    </div>
                  </div>

                  {/* Active Missions */}
                  <div className="space-y-4">
                    <h3 className="font-display italic font-bold text-olive-500 tracking-tight text-base uppercase flex items-center gap-1.5">
                      <ClipboardList className="w-4 h-4 text-olive-500" />
                      Misiones Activas de Grado 8°
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Mission Card 1 */}
                      <div className="bg-white p-5 rounded-2xl border border-natural-border hover:border-olive-400 shadow-card transition group">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-clay-100 text-clay-700 flex items-center justify-center shrink-0">
                            <Landmark className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="bg-clay-100 text-clay-800 text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full inline-block">
                              Historia Colonial
                            </span>
                            <h4 className="font-bold text-stone-800 text-sm mt-1 font-serif italic">La Encomienda Española</h4>
                          </div>
                        </div>
                        <p className="text-xs text-stone-600 mt-2.5">
                          Analiza el choque legal surgido tras el decreto de las Leyes Nuevas de 1542 y justifica el caso indígena.
                        </p>
                        <button 
                          onClick={() => setActiveTab("cases")}
                          className="mt-4 w-full justify-between items-center bg-stone-50 hover:bg-clay-500 hover:text-white border border-natural-border rounded-xl px-4 py-2 text-xs font-semibold flex transition"
                        >
                          <span>Iniciar Caso ICFES</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                        </button>
                      </div>

                      {/* Mission Card 2 */}
                      <div className="bg-white p-5 rounded-2xl border border-natural-border hover:border-olive-400 shadow-card transition group">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-olive-100 text-olive-700 flex items-center justify-center shrink-0">
                            <Compass className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="bg-olive-100 text-olive-850 text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full inline-block">
                              Geografía y Mapas
                            </span>
                            <h4 className="font-bold text-stone-800 text-sm mt-1 font-serif italic">Sistemas de Relieve Colombiano</h4>
                          </div>
                        </div>
                        <p className="text-xs text-stone-600 mt-2.5">
                          Explora cómo la geografía de tres cordilleras determinó las conexiones de mercado e influye en tu vereda actual.
                        </p>
                        <button 
                          onClick={() => setActiveTab("mentor")}
                          className="mt-4 w-full justify-between items-center bg-stone-50 hover:bg-olive-500 hover:text-white border border-natural-border rounded-xl px-4 py-2 text-xs font-semibold flex transition"
                        >
                          <span>Estudiar con CIVITA</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                        </button>
                      </div>

                    </div>
                  </div>

                  {/* Socratic Journal Prompt banner */}
                  <div className="bg-olive-600 text-white p-6 rounded-3xl relative overflow-hidden shadow-card border border-olive-700 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="absolute left-0 top-0 bottom-0 w-2 h-full bg-clay-400"></div>
                    <div>
                      <span className="bg-olive-700 text-olive-100 text-[10px] font-bold tracking-wider px-3 py-1 rounded-full uppercase">
                        Conflicto del Día
                      </span>
                      <h4 className="text-lg font-display font-medium italic mt-2 leading-tight">
                        ¿Cómo evitar el centralismo colonial en las veredas de hoy?
                      </h4>
                      <p className="text-olive-100 text-xs mt-1 max-w-md">
                        Escribe tus reflexiones e ideas transformadoras socráticas en tu diario y reclama +60 XP al instante.
                      </p>
                    </div>
                    <button 
                      onClick={() => setActiveTab("reflect")}
                      className="bg-white text-olive-800 hover:bg-olive-50 text-xs font-bold px-5 py-2.5 rounded-xl shrink-0 transition shadow shadow-olive-800/10"
                    >
                      Redactar Reflexión
                    </button>
                  </div>

                </div>

                {/* Right Column: Mentor Box & Achievements */}
                <div className="space-y-6">
                  
                  {/* Consejo del Mentor CIVITA */}
                  <div className="bg-olive-600 text-white border border-olive-700 p-5 rounded-3xl shrink-0 shadow-card">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-olive-700 flex items-center justify-center text-white shrink-0">
                        <Sparkles className="w-4 h-4 text-clay-300" />
                      </div>
                      <div>
                        <h4 className="font-display italic font-semibold text-xs text-clay-200 uppercase tracking-wider">
                          Consejo de CIVITA
                        </h4>
                        <p className="text-xs mt-1.5 leading-relaxed font-serif italic text-olive-50">
                          "La historia de la Nueva Granada de 1810 no se trata solo de reyes vencidos. Se trata de cómo un pueblo entero decidió reunirse en Cabildos Abiertos para opinar y participar. El Cabildo es el abuelo de nuestra actual Personería y Concejo Municipal."
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Badges Preview panel */}
                  <div className="bg-white p-5 rounded-3xl border border-natural-border shadow-card">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-display font-bold italic text-olive-500 tracking-tight text-xs uppercase">
                        Últimos Logros De Camilo
                      </h4>
                      <button 
                        onClick={() => setActiveTab("badges")}
                        className="text-[10px] text-olive-600 hover:underline font-bold"
                      >
                        Ver todos
                      </button>
                    </div>

                    <div className="space-y-3">
                      {badges.filter(b => b.status === "unlocked").slice(0, 2).map(b => (
                        <div key={b.id} className="flex items-center gap-3 bg-stone-50 p-2.5 rounded-xl border border-natural-border shadow-sm">
                          <div className="w-10 h-10 rounded-lg bg-clay-100 text-clay-700 flex items-center justify-center shrink-0">
                            <Award className="w-5 h-5" />
                          </div>
                          <div>
                            <h5 className="text-xs font-bold text-stone-800">{b.title}</h5>
                            <p className="text-[10px] text-slate-400 font-medium">{b.unlockCondition}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Competence radar mini card */}
                  <div className="bg-white p-5 rounded-3xl border border-natural-border shadow-card">
                    <h4 className="font-display font-bold italic text-olive-500 tracking-tight text-xs uppercase mb-4">
                       Perfil de Competencias (MEN)
                    </h4>
                    {renderRadarChart()}
                    <div className="text-center mt-3">
                      <button 
                        onClick={() => setActiveTab("profile")} 
                        className="text-[11px] text-olive-600 hover:underline font-bold"
                      >
                        Ver Diagnóstico Completo de Competencias
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* VIEW 2: LEARNING JOURNEY MAP */}
            {activeTab === "journey" && (
              <div className="bg-white p-6 rounded-3xl border border-natural-border shadow-card max-w-4xl mx-auto">
                <div className="text-center max-w-xl mx-auto mb-10">
                  <span className="bg-olive-100 text-olive-800 font-extrabold text-[10px] uppercase px-3 py-1 rounded-full">
                    Ruta Educativa • Grado 8°
                  </span>
                  <h2 className="text-2xl font-display font-bold italic text-olive-500 tracking-tight mt-2">
                    Trayecto Escolar de Ciencias Sociales
                  </h2>
                  <p className="text-stone-500 text-sm mt-1">
                    Recorre la geohistoria y la democracia de Colombia. Cada hito completado habilita nuevas simulaciones dilemáticas.
                  </p>
                </div>

                {/* Road winding layout using SVG and Node cards */}
                <div className="relative py-6 max-w-lg mx-auto">
                  
                  {/* Backdrop connection line */}
                  <div className="absolute left-1/2 top-4 bottom-4 w-1 bg-natural-border -translate-x-1/2 rounded-full"></div>

                  <div className="space-y-12 relative z-10">
                    {modules.map((m, index) => {
                      const isEven = index % 2 === 0;
                      return (
                        <div 
                          key={m.id} 
                          className={`flex flex-col md:flex-row items-center gap-6 ${
                            isEven ? "md:flex-row" : "md:flex-row-reverse"
                          }`}
                        >
                          {/* Anchor circle overlay */}
                          <div className={`w-12 h-12 rounded-full shrink-0 flex items-center justify-center border-4 ${
                            m.status === "completed" 
                            ? "bg-olive-500 text-white border-olive-100 ring-2 ring-olive-500/20" 
                            : m.status === "in_progress"
                            ? "bg-clay-500 text-white border-clay-100 ring-4 ring-clay-500/25 animate-pulse" 
                            : "bg-stone-300 text-stone-500 border-stone-100"
                          }`}>
                            {m.status === "completed" ? (
                              <CheckCircle2 className="w-5 h-5" />
                            ) : m.status === "in_progress" ? (
                              <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: "12s" }} />
                            ) : (
                              <Lock className="w-4 h-4" />
                            )}
                          </div>

                          {/* Info Module Box */}
                          <div className={`bg-white p-5 rounded-2xl border filter shadow-card w-full max-w-md ${
                            m.status === "in_progress" 
                            ? "border-clay-500 shadow-md shadow-clay-500/10" 
                            : "border-natural-border"
                          }`}>
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="text-[9px] uppercase tracking-wider font-extrabold text-stone-400">
                                  {m.subtopic}
                                </span>
                                <h4 className="font-bold text-stone-900 mt-0.5 text-sm font-serif italic">{m.name}</h4>
                              </div>
                              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                m.status === "completed"
                                ? "bg-olive-100 text-olive-800"
                                : m.status === "in_progress"
                                ? "bg-clay-100 text-clay-800"
                                : "bg-stone-100 text-stone-400"
                              }`}>
                                {m.status === "completed" ? "100%" : m.status === "in_progress" ? `${m.progress}%` : "Bloqueado"}
                              </span>
                            </div>

                            {m.status === "in_progress" && (
                              <div className="mt-4">
                                <div className="w-full bg-stone-100 h-1.5 rounded-full overflow-hidden">
                                  <div 
                                    className="bg-clay-500 h-full rounded-full" 
                                    style={{ width: `${m.progress}%` }}
                                  ></div>
                                </div>
                                <div className="mt-4 flex gap-2">
                                  <button 
                                    onClick={() => setActiveTab("mentor")}
                                    className="flex-1 bg-olive-500 hover:bg-olive-600 text-white text-xs font-bold py-2 px-3 rounded-xl transition text-center"
                                  >
                                    Estudiar en Aula Socrática
                                  </button>
                                  <button 
                                    onClick={() => setActiveTab("cases")}
                                    className="bg-stone-50 hover:bg-stone-100 text-stone-700 text-xs font-bold p-2 px-3 rounded-xl border border-natural-border transition"
                                    title="Ver Caso evaluativo"
                                  >
                                    Caso ICFES
                                  </button>
                                </div>
                              </div>
                            )}

                            {m.status === "locked" && (
                              <p className="text-xs text-stone-400 mt-2">
                                Completa el módulo anterior para desbloquear esta unidad curricular colombiana (DBA 2 y 3).
                              </p>
                            )}

                            {m.status === "completed" && (
                              <div className="mt-2 flex items-center gap-1.5 text-xs text-olive-600 font-bold font-serif italic">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Unidad aprobada por el tutor CIVITA</span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                </div>

                {/* Challenge detail panel */}
                <div className="mt-8 bg-stone-50 p-5 rounded-2xl border border-natural-border flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm">
                  <div>
                    <h4 className="font-bold text-stone-800 text-sm font-serif italic">¿Deseas evaluar tus metas previas de noveno grado?</h4>
                    <p className="text-stone-500 text-xs mt-0.5">Explora tus pre-saberes históricos ejecutando la brújula socrática diagnóstica.</p>
                  </div>
                  <button 
                    onClick={() => setActiveTab("diagnostic")}
                    className="bg-clay-500 hover:bg-clay-650 text-white text-xs font-bold py-2.5 px-5 rounded-xl transition shrink-0 shadow-sm"
                  >
                    Tomar Diagnóstico Brújula
                  </button>
                </div>


              </div>
            )}

            {/* VIEW 3: SOCRATIC CHAT IN ACTION */}
            {activeTab === "mentor" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Chat Column (Left 2 columns) */}
                <div className="lg:col-span-2 bg-white rounded-3xl border border-natural-border shadow-card overflow-hidden flex flex-col h-[640px]">
                  
                  {/* Chat Head Block */}
                  <div className="bg-olive-600 p-4 text-white flex items-center justify-between shrink-0 border-b border-olive-750">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-9 h-9 rounded-full bg-olive-500 flex items-center justify-center font-display italic font-bold text-white shadow shadow-olive-800/10">
                          C
                        </div>
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-clay-400 rounded-full border-2 border-olive-600"></span>
                      </div>
                      <div>
                        <h3 className="font-display font-bold italic text-sm tracking-tight text-white flex items-center gap-1.5">
                          CIVITA
                          <span className="bg-clay-500 text-white text-[8px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-full">
                            TUTORÍA SOCRÁTICA
                          </span>
                        </h3>
                        <p className="text-[10px] text-olive-200 leading-normal font-medium">
                          Focalizado en DBA Ciencias Sociales de Colombia
                        </p>
                      </div>
                    </div>

                    <span className="text-[10px] text-olive-100 bg-olive-700 px-3 py-1 rounded-full font-bold">
                      Tema colonial: Siglo XVI y XVII
                    </span>
                  </div>

                  {/* Chat Message Scroll body */}
                  <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-stone-50/50 space-y-4">
                    
                    {chatMessages.map((msg, i) => {
                      const isCivita = msg.sender === "civita";
                      
                      if (isCivita) {
                        const parsed = parseCivitaText(msg.text);
                        return (
                          <div key={msg.id || i} className="flex gap-3 max-w-2xl">
                            <div className="w-7 h-7 rounded-full bg-olive-500 text-white text-[10px] italic font-bold shrink-0 flex items-center justify-center my-1 select-none shadow shadow-olive-650/15">
                              CV
                            </div>

                            {/* Standardized parsed layout for CIVITA's Socratic scaffolding */}
                            <div className="space-y-3 flex-1">
                              
                              {/* Intro text if present before headers */}
                              {parsed.bodyText && (
                                <div className="bg-white p-4 rounded-2xl border border-natural-border shadow-card text-sm text-stone-750 font-serif leading-relaxed">
                                  {parsed.bodyText}
                                </div>
                              )}

                              {parsed.question && (
                                <div className="bg-white p-4 rounded-2xl border-l-[3.5px] border-clay-500 shadow-card transition hover:shadow-md">
                                  <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-clay-700 flex items-center gap-1.5 mb-1 bg-clay-50 p-1 px-2 rounded-md w-fit font-sans">
                                    <HelpCircle className="w-3.5 h-3.5" />
                                    CIVITA TE PREGUNTA
                                  </h4>
                                  <p className="text-stone-850 text-sm font-semibold leading-relaxed font-serif italic">
                                    {parsed.question}
                                  </p>
                                </div>
                              )}

                              {parsed.clue && (
                                <div className="bg-[#FAF7F0] p-4 rounded-2xl border-l-[3.5px] border-olive-500 border border-[#FAF7F0]/20 shadow-card">
                                  <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-olive-700 flex items-center gap-1.5 mb-1 bg-olive-50 p-1 px-2 rounded-md w-fit">
                                    <Sparkles className="w-3.5 h-3.5 text-clay-400" />
                                    PISTA O REFLEXIÓN
                                  </h4>
                                  <p className="text-stone-700 text-xs leading-relaxed font-serif italic">
                                    {parsed.clue}
                                  </p>
                                </div>
                              )}

                              {parsed.challenge && (
                                <div className="bg-olive-800 text-olive-100 p-4 rounded-2xl border-l-[3.5px] border-olive-500 shadow-md">
                                  <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-[#E6E2D3] flex items-center gap-1.5 mb-1.5 bg-olive-700 p-1 px-2 rounded-md w-fit uppercase">
                                    <Award className="w-3.5 h-3.5 text-clay-300" />
                                    TU DESAFÍO
                                  </h4>
                                  <p className="text-stone-100 text-xs font-semibold leading-relaxed">
                                    {parsed.challenge}
                                  </p>
                                </div>
                              )}

                              {parsed.progress && (
                                <div className="text-[10px] font-bold text-[#5A6048] tracking-wide bg-stone-100 p-2 rounded-xl italic px-3 w-fit border border-natural-border">
                                  {parsed.progress}
                                </div>
                              )}

                              {parsed.nextStep && (
                                <div className="bg-white p-4 rounded-2xl border border-natural-border shadow-card">
                                  <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-olive-500 flex items-center gap-1.5 mb-1">
                                    <ArrowRight className="w-3.5 h-3.5 text-clay-400" />
                                    SIGUIENTE PASO
                                  </h4>
                                  <p className="text-stone-700 text-xs leading-relaxed">
                                    {parsed.nextStep}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      } else {
                        // User message
                        return (
                          <div key={msg.id || i} className="flex gap-2 justify-end max-w-lg ml-auto animate-fadeIn">
                            <div className="bg-clay-500 text-white border border-clay-600 rounded-2xl p-3.5 text-sm font-medium shadow-card leading-relaxed rounded-tr-none">
                              {msg.text}
                            </div>
                          </div>
                        );
                      }
                    })}

                    {isChatLoading && (
                      <div className="flex gap-3 max-w-sm">
                        <div className="w-7 h-7 rounded-full bg-olive-500 text-white text-[10px] italic font-bold shrink-0 flex items-center justify-center animate-bounce">
                          C
                        </div>
                        <div className="bg-white p-3 rounded-2xl border border-natural-border flex items-center gap-2 shadow-sm">
                          <span className="w-2 h-2 bg-olive-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                          <span className="w-2 h-2 bg-olive-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                          <span className="w-2 h-2 bg-olive-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                          <span className="text-[11px] text-[#5A6048] font-serif italic ml-1">
                            CIVITA de grado 8° está silbando socráticamente...
                          </span>
                        </div>
                      </div>
                    )}

                    <div ref={chatBottomRef}></div>
                  </div>

                  {/* Response helpful tags/Chips */}
                  <div className="px-4 py-2 border-t border-natural-border flex gap-1.5 overflow-x-auto shrink-0 bg-[#FAF7F0] scrollbar-none select-none">
                    {[
                      "Se hacía por interés fiscal por el oro",
                      "El cabildo colonial ejercía poder local",
                      "¿Me darías otra pista con analogía?",
                      "Prefiero continuar al simulador"
                    ].map((chip, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendChat(chip)}
                        className="bg-white hover:bg-olive-50 border border-natural-border text-olive-800 hover:text-olive-950 rounded-full py-1.5 px-3.5 text-[10.5px] font-bold shrink-0 transition"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>

                  {/* Chat Input form area */}
                  <div className="p-4 bg-white border-t border-natural-border shrink-0">
                    <form 
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSendChat();
                      }}
                      className="flex gap-2"
                    >
                      <input 
                        type="text" 
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="Escribe tu hipótesis socrática aquí..."
                        className="flex-1 bg-stone-50 outline-none border border-natural-border font-medium rounded-xl px-4 py-2 text-sm focus:border-olive-500 focus:bg-white transition text-stone-850"
                        disabled={isChatLoading}
                      />
                      <button 
                        type="submit" 
                        className="bg-olive-500 hover:bg-olive-600 text-white rounded-xl px-4 flex items-center justify-center transition disabled:bg-olive-300 shadow-sm"
                        disabled={isChatLoading || !chatInput.trim()}
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </div>

                </div>

                {/* Portfol / Evidences Side column (Right 1 column) */}
                <div className="space-y-6">
                  
                  {/* Portfolio of learning metrics */}
                  <div className="bg-white p-5 rounded-3xl border border-natural-border shadow-card">
                    <h3 className="font-display font-bold italic text-olive-500 tracking-tight text-xs uppercase mb-4 flex items-center gap-1.5">
                      <ClipboardList className="w-4 h-4 text-olive-500" />
                      Portafolio de Evidencias (DBA)
                    </h3>
                    
                    <div className="space-y-3">
                      {learningEvidences.map(ev => (
                        <div key={ev.id} className="bg-stone-50 p-3 rounded-xl border border-natural-border flex items-start gap-2.5">
                          <input 
                            type="checkbox" 
                            checked={ev.completed} 
                            readOnly
                            className="mt-0.5 accent-olive-500 shrink-0" 
                          />
                          <span className={`text-[11px] leading-relaxed font-medium ${
                            ev.completed ? "text-stone-400 line-through" : "text-stone-700"
                          }`}>
                            {ev.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Progressive Clue elements */}
                  <div className="bg-white p-5 rounded-3xl border border-natural-border shadow-card">
                    <h3 className="font-display font-bold italic text-olive-500 tracking-tight text-xs uppercase mb-3 flex items-center gap-1.5">
                      <Compass className="w-4 h-4 text-olive-500" />
                      Cápsulas de Apoyo Progresivo
                    </h3>
                    
                    <div className="space-y-3">
                      {interactiveClues.map((clue, idx) => (
                        <div key={clue.id} className="border border-natural-border p-3.5 rounded-xl bg-stone-50 shadow-sm">
                          <div className="flex justify-between items-center">
                            <h4 className="font-bold text-xs text-stone-800 font-serif italic">{clue.title}</h4>
                            {!clue.isUnlocked ? (
                              <button 
                                onClick={() => {
                                  setInteractiveClues(prev => 
                                    prev.map(c => c.id === clue.id ? { ...c, isUnlocked: true } : c)
                                  );
                                  awardXp(10, "Desbloqueo de pista didáctica");
                                }}
                                className="text-[9px] bg-clay-100 hover:bg-clay-200 text-clay-700 font-extrabold px-2 py-0.5 rounded-full transition"
                              >
                                Revelar (-10 XP)
                              </button>
                            ) : (
                              <span className="text-[9px] bg-olive-100 text-olive-800 font-extrabold px-2 py-0.5 rounded-full">
                                Revelado
                              </span>
                            )}
                          </div>
                          {clue.isUnlocked ? (
                            <p className="text-[10.5px] mt-2 text-stone-600 leading-relaxed font-serif italic">
                              {clue.text}
                            </p>
                          ) : (
                            <p className="text-[10.5px] mt-2 text-stone-400 italic">
                              Haga clic en revelar para expandir tus pre-saberes geohistóricos.
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* VIEW 4: DIAGNOSTIC BRÚJULA */}
            {activeTab === "diagnostic" && (
              <div className="bg-white p-6 md:p-8 rounded-3xl border border-natural-border shadow-card max-w-3xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <span className="bg-olive-100 text-olive-850 font-extrabold text-[10px] uppercase px-3 py-1 rounded-full">
                      Orientación Histórica
                    </span>
                    <h2 className="text-2xl font-display font-bold italic text-olive-500 tracking-tight mt-1">
                      Tu Brújula Diagnóstica
                    </h2>
                  </div>
                  <div className="text-right text-xs font-bold text-stone-400 font-serif italic">
                    Pregunta 1 de 1
                  </div>
                </div>

                {/* Socratic Teaser Prompt */}
                <div className="bg-stone-50 p-4 rounded-2xl border border-natural-border mb-6">
                  <h3 className="font-bold text-stone-850 text-sm font-serif italic leading-relaxed">
                    {diagnosticQuestions[0].question}
                  </h3>
                  <p className="text-xs text-stone-650 mt-1.5 font-medium leading-relaxed">
                    {diagnosticQuestions[0].teaser}
                  </p>
                </div>

                {/* Grid of Bento style Options */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {diagnosticQuestions[0].options.map((opt) => {
                    const isSelected = quizSelectedOptionId === opt.id;
                    return (
                      <div 
                        key={opt.id}
                        onClick={() => handleQuizChoice(opt)}
                        className={`cursor-pointer group flex flex-col justify-between border-2 rounded-2xl p-4 transition ${
                          isSelected 
                          ? "border-olive-500 bg-olive-50/20 shadow-sm"
                          : "border-natural-border hover:border-olive-300 bg-white"
                        }`}
                      >
                        <div>
                          <img 
                            src={opt.imageUrl} 
                            alt={opt.imageAlt}
                            referrerPolicy="no-referrer"
                            className="w-full h-32 object-cover rounded-xl mb-3 border border-natural-border shadow-sm group-hover:opacity-95 transition"
                          />
                          <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full ${
                            isSelected ? "bg-olive-200 text-olive-900" : "bg-stone-100 text-stone-500"
                          }`}>
                            Estilo: {opt.category}
                          </span>
                          <h4 className="font-bold text-xs mt-2 text-stone-800 font-serif italic">
                            {opt.title}
                          </h4>
                          <p className="text-[11px] text-stone-550 mt-1.5 leading-relaxed">
                            {opt.text}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Summary category response */}
                {quizResultCategory && (
                  <div className="p-4 rounded-xl bg-clay-50 border border-clay-200 text-xs text-clay-900 mb-6 font-medium font-serif italic">
                    🎯 <strong>CIVITA responde:</strong> Tu selección perfila tu aprendizaje de Grado 8 hacia el razonamiento <strong>{quizResultCategory}</strong>. Buscaremos potenciar ese lente durante las siguientes simulaciones socráticas del territorio.
                  </div>
                )}

                <div className="flex gap-3 justify-end">
                  <button 
                    onClick={() => setActiveTab("dashboard")}
                    className="bg-[#FAF7F0] hover:bg-stone-100 text-stone-700 text-xs font-bold px-5 py-2.5 rounded-xl border border-natural-border transition"
                  >
                    Salir al Inicio
                  </button>
                  <button 
                    onClick={handleNextQuiz}
                    disabled={!quizSelectedOptionId}
                    className="bg-clay-500 hover:bg-clay-600 text-white text-xs font-bold px-6 py-2.5 rounded-xl transition disabled:opacity-50 shadow-sm"
                  >
                    Continuar y Fijar Brújula
                  </button>
                </div>

              </div>
            )}

            {/* VIEW 5: SIMULATIONS / GOVERNOR DILEMMAS */}
            {activeTab === "simulations" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Simulation Interface */}
                <div className="lg:col-span-2 bg-white rounded-3xl border border-natural-border shadow-card p-6 space-y-6">
                  
                  {/* Header */}
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="bg-olive-100 text-olive-850 font-extrabold text-[10px] uppercase px-3 py-1 rounded-full">
                        Laboratorio Democrático
                      </span>
                      <h2 className="text-xl font-display font-bold italic text-olive-500 tracking-tight mt-1.5">
                        {simState.dilemmaTitle}
                      </h2>
                    </div>
                    <button 
                      onClick={handleResetSimulation}
                      className="text-stone-400 hover:text-olive-600 p-2"
                      title="Reiniciar Simulación"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Indicators / Progress Meters */}
                  <div className="grid grid-cols-3 gap-3 bg-stone-50/70 p-4 rounded-2xl border border-natural-border shadow-sm">
                    
                    {/* Meter 1: Confianza Social */}
                    <div>
                      <div className="flex justify-between items-center text-[10px] font-bold text-stone-500 mb-1">
                        <span>Confianza Social</span>
                        <span className="text-olive-700">{simState.socialTrust}%</span>
                      </div>
                      <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-olive-500 h-full rounded-full transition-all duration-300"
                          style={{ width: `${simState.socialTrust}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Meter 2: Desarrollo Econ */}
                    <div>
                      <div className="flex justify-between items-center text-[10px] font-bold text-stone-500 mb-1">
                        <span>Desarrollo Económico</span>
                        <span className="text-clay-700">{simState.economicGrowth}%</span>
                      </div>
                      <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-clay-500 h-full rounded-full transition-all duration-300"
                          style={{ width: `${simState.economicGrowth}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Meter 3: Sostenibilidad Ecol */}
                    <div>
                      <div className="flex justify-between items-center text-[10px] font-bold text-stone-500 mb-1">
                        <span>Sostenibilidad Ecológica</span>
                        <span className="text-olive-850">{simState.sustainability}%</span>
                      </div>
                      <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-olive-400 h-full rounded-full transition-all duration-300"
                          style={{ width: `${simState.sustainability}%` }}
                        ></div>
                      </div>
                    </div>

                  </div>

                  {/* Dilema core details */}
                  <div className="space-y-4">
                    <p className="text-sm text-stone-650 leading-relaxed font-serif text-justify">
                      {simState.dilemmaDescription}
                    </p>

                    {/* Advisor quote panel */}
                    <div className="bg-olive-50 p-4 rounded-2xl border border-olive-100 flex gap-3 shadow-sm">
                      <div className="w-6 h-6 rounded-full bg-olive-600 flex items-center justify-center shrink-0 text-white font-bold text-xs select-none">
                        M
                      </div>
                      <div className="text-xs text-olive-900 leading-relaxed font-serif italic">
                        {simState.mentorAdvice}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Options Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {simState.options.map(opt => (
                      <div 
                        key={opt.id}
                        className="bg-stone-50 hover:bg-stone-100/70 border border-natural-border rounded-2xl p-4 flex flex-col justify-between shadow-sm transition"
                      >
                        <div>
                          <h4 className="font-bold text-xs text-olive-800 uppercase font-serif italic">
                            {opt.title}
                          </h4>
                          <p className="text-[11px] text-stone-650 mt-1 leading-relaxed">
                            {opt.description}
                          </p>

                          {/* Impact projections */}
                          <div className="mt-3 space-y-1">
                            <span className="text-[9px] uppercase tracking-wider text-stone-400 font-extrabold">Efecto Estimado:</span>
                            <div className="flex gap-2.5 text-[9.5px] font-bold">
                              <span className={opt.impact.trust > 0 ? "text-olive-700" : "text-rose-600"}>
                                Social: {opt.impact.trust > 0 ? "+" : ""}{opt.impact.trust}%
                              </span>
                              <span className={opt.impact.economy > 0 ? "text-clay-600" : "text-rose-600"}>
                                Economía: {opt.impact.economy > 0 ? "+" : ""}{opt.impact.economy}%
                              </span>
                            </div>
                          </div>
                        </div>

                        <button 
                          onClick={() => handleSimulationChoice(opt)}
                          className="mt-4 w-full bg-clay-500 hover:bg-clay-600 text-white py-1.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
                        >
                          <Play className="w-3 h-3 fill-white" />
                          Ejecutar Decisión
                        </button>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Ledger dynamic log side col */}
                <div className="space-y-6">
                  
                  {/* Historic LEDGER card */}
                  <div className="bg-white p-5 rounded-3xl border border-natural-border shadow-card">
                    <h3 className="font-display font-bold italic text-olive-500 tracking-tight text-xs uppercase mb-3 text-justify">
                      Historial de Gobernanza Territorio
                    </h3>

                    {simHistory.length === 0 ? (
                      <p className="text-xs text-stone-400 italic">
                        No has tomado decisiones todavía en esta sesión. Tus impactos aparecerán abajo.
                      </p>
                    ) : (
                      <div className="space-y-3 max-h-[440px] overflow-y-auto pr-1">
                        {simHistory.map((h, i) => (
                          <div key={i} className="bg-stone-50 border border-natural-border p-3 rounded-lg text-xs shadow-sm">
                            <span className="text-[9px] uppercase font-bold text-stone-400 block mb-0.5">Dilema Municipal</span>
                            <h5 className="font-bold text-stone-850 font-serif">{h.dilemma}</h5>
                            <p className="text-[11px] text-stone-600 font-medium mt-1">Hito: "{h.dec}"</p>
                            <span className="text-[10px] text-olive-700 font-semibold block mt-1.5 italic bg-white border border-natural-border p-1 rounded">
                              {h.result}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* DBA target info capsule */}
                  <div className="bg-[#FAF7F0] p-4 rounded-3xl border border-natural-border">
                    <h4 className="font-bold text-xs text-stone-800 flex items-center gap-1 font-serif italic">
                      <Info className="w-3.5 h-3.5 text-olive-600" />
                      Alineación Curricular MEN
                    </h4>
                    <p className="text-[10.5px] text-stone-600 mt-1 leading-relaxed">
                      Esta simulación evalúa tus <strong>Competencias Ciudadanas</strong> y la comprensión de asignación de recursos públicos, correspondientes al DBA 3 de Grado 8°.
                    </p>
                  </div>

                </div>

              </div>
            )}

            {/* VIEW 6: CASES STUDIES / ICFES EVAL */}
            {activeTab === "cases" && (
              <div className="max-w-4xl mx-auto space-y-6">
                
                {/* Case display */}
                <div className="bg-white rounded-3xl border border-natural-border shadow-card overflow-hidden">
                  
                  {/* Header with image representation */}
                  <div className="relative h-48 bg-stone-900 flex flex-col justify-end p-6">
                    <img 
                      src={icfesCaseData.caseImage} 
                      alt="Encomienda" 
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover opacity-35"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 to-transparent"></div>
                    
                    <div className="relative z-10 space-y-1">
                      <span className="bg-clay-500 text-white text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full tracking-wider">
                        {icfesCaseData.moduleTitle}
                      </span>
                      <h2 className="text-xl font-display font-bold italic text-white leading-tight">
                        {icfesCaseData.caseTitle}
                      </h2>
                    </div>
                  </div>

                  {/* Body textual information */}
                  <div className="p-6 md:p-8 space-y-6">
                    
                    {/* Situational prompt */}
                    <div>
                      <h3 className="font-bold text-stone-500 border-b border-natural-border pb-2 mb-2 text-sm uppercase tracking-wider">
                        La Situación Histórica (Siglo XVI)
                      </h3>
                      <p className="text-sm font-serif leading-relaxed text-justify text-stone-750">
                        {icfesCaseData.situation}
                      </p>
                    </div>

                    {/* Options questions indicator */}
                    <div className="space-y-4">
                      <h3 className="font-bold text-stone-850 text-sm font-serif italic">
                        {icfesCaseData.question}
                      </h3>

                      <div className="grid grid-cols-1 gap-2.5">
                        {icfesCaseData.options.map(opt => {
                          const isSelected = selectedCaseOption === opt.letter;
                          return (
                            <div 
                              key={opt.letter}
                              onClick={() => setSelectedCaseOption(opt.letter)}
                              className={`cursor-pointer flex items-start gap-3 border-2 p-3.5 rounded-2xl transition ${
                                isSelected 
                                ? "border-clay-500 bg-clay-50/20" 
                                : "border-natural-border hover:border-olive-350 bg-white"
                              }`}
                            >
                              <div className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center text-xs font-bold ${
                                isSelected ? "bg-clay-500 text-white" : "bg-stone-100 text-stone-500"
                              }`}>
                                {opt.letter}
                              </div>
                              <span className="text-xs font-medium text-stone-700 leading-normal">
                                {opt.text}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Mentorship justification Area */}
                    <div className="space-y-3 bg-stone-50 p-4 rounded-2xl border border-natural-border">
                      <div className="flex gap-3">
                        <img 
                          src={icfesCaseData.mentorImage} 
                          alt="Valeria" 
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-full object-cover border-2 border-white shadow shadow-olive-800/10"
                        />
                        <div>
                          <h4 className="text-xs font-bold text-stone-850 font-serif italic">{icfesCaseData.mentorName}</h4>
                          <p className="text-[10.5px] text-stone-500 font-serif italic mt-0.5 leading-relaxed">
                            {icfesCaseData.mentorAdvice}
                          </p>
                        </div>
                      </div>

                      <div className="mt-2.5">
                        <label className="text-[10.5px] uppercase font-extrabold text-stone-400 tracking-wider block mb-1">
                          Tu Justificación Histórica (Requisito pedagógico):
                        </label>
                        <textarea 
                          value={caseJustification}
                          onChange={(e) => setCaseJustification(e.target.value)}
                          placeholder="Me inclino por esta opción porque las Leyes Nuevas..."
                          className="w-full bg-white border border-natural-border rounded-xl p-3 text-xs font-semibold focus:border-olive-500 outline-none h-20 transition text-stone-850"
                          disabled={isCaseLoading || !!caseResult}
                        />
                      </div>
                    </div>

                    {/* Action controls */}
                    {!caseResult && (
                      <div className="flex justify-end gap-3 pt-2">
                        <button 
                          onClick={() => setSelectedCaseOption(null)}
                          className="text-stone-400 hover:text-clay-605 text-xs font-bold px-4 py-2"
                        >
                          Limpiar opción
                        </button>
                        <button 
                          onClick={handleEvaluateCase}
                          disabled={isCaseLoading || !selectedCaseOption || !caseJustification.trim()}
                          className="bg-clay-500 hover:bg-clay-600 text-white font-bold text-xs px-6 py-2.5 rounded-xl border border-clay-600 transition disabled:opacity-50 shadow-sm"
                        >
                          {isCaseLoading ? "Sincronizando con Mentora..." : "Enviar para Calificación Socrática"}
                        </button>
                      </div>
                    )}

                  </div>
                </div>

                {/* Case feed result dynamic box */}
                {isCaseLoading && (
                  <div className="bg-olive-800 text-olive-100 p-6 rounded-3xl border border-olive-700 flex items-center justify-center flex-col gap-3 min-h-[160px] shadow-sm">
                    <div className="w-8 h-8 rounded-xl bg-clay-500 flex items-center justify-center text-white animate-spin shadow">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <p className="text-xs font-medium text-stone-200">
                      La Dra. Valeria Soler está analizando tu hipótesis colonial...
                    </p>
                  </div>
                )}

                {caseResult && !isCaseLoading && (
                  <div className="bg-white p-6 rounded-3xl border border-natural-border shadow-card space-y-5">
                    <div className="flex justify-between items-center border-b border-natural-border pb-3">
                      <h3 className="font-display font-bold italic text-stone-850 uppercase tracking-tight flex items-center gap-1.5 font-serif">
                        <Sparkles className="w-4 h-4 text-clay-400" />
                        Retroalimentación Formativa de Mentora
                      </h3>
                      <button 
                        onClick={handleResetCase}
                        className="bg-[#FAF7F0] font-bold hover:bg-[#eae6db] text-[#5A6048] border border-natural-border text-[10px] px-3 py-1 rounded-full transition"
                      >
                        Intentar de Nuevo / Otro Enfoque
                      </button>
                    </div>

                    <div className="space-y-4">
                      {caseFeedbackParsed?.retro && (
                        <div>
                          <span className="text-[9.5px] uppercase font-extrabold text-clay-700 tracking-wider block bg-clay-50 p-1 px-2.5 rounded-md w-fit mb-1 border border-clay-100">
                            Análisis Crítico
                          </span>
                          <p className="text-xs text-stone-700 leading-relaxed font-serif italic text-justify">
                            {caseFeedbackParsed.retro}
                          </p>
                        </div>
                      )}

                      {caseFeedbackParsed?.advise && (
                        <div className="bg-olive-50 p-4 rounded-2xl border border-olive-100">
                          <span className="text-[9.5px] uppercase font-extrabold text-[#5A6048] tracking-wider block bg-olive-100/70 p-1 px-2 mb-1.5 rounded w-fit text-xs border border-olive-200">
                            Consejo Contemporáneo
                          </span>
                          <p className="text-xs text-olive-900 leading-relaxed font-serif italic">
                            {caseFeedbackParsed.advise}
                          </p>
                        </div>
                      )}

                      {caseFeedbackParsed?.next && (
                        <div>
                          <span className="text-[9.5px] uppercase font-extrabold text-stone-500 tracking-wider block mb-1">
                            Desafío Socrático Final
                          </span>
                          <p className="text-xs text-stone-600 leading-relaxed font-medium">
                            {caseFeedbackParsed.next}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* VIEW 7: REFLECTION JOURNAL */}
            {activeTab === "reflect" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left col: Write journal reflection */}
                <div className="lg:col-span-2 bg-white rounded-3xl border border-natural-border p-6 space-y-6 shadow-card">
                  <div>
                    <span className="bg-olive-100 text-olive-850 font-extrabold text-[10px] uppercase px-3 py-1 rounded-full">
                      Construcción del Ser
                    </span>
                    <h2 className="text-xl font-display font-bold italic text-olive-500 tracking-tight mt-1.5">
                      Diario de Reflexión Crítica
                    </h2>
                    <p className="text-stone-550 text-xs mt-1">
                      Escribe tus argumentaciones libres o guiadas para consolidar tus respuestas. Es una técnica de andamiaje recomendada por el MEN.
                    </p>
                  </div>

                  {/* Prompt Selector */}
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-extrabold text-stone-500 tracking-wider block">
                      Selecciona una pregunta guía:
                    </label>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        "¿Qué te sorprendió más sobre la contradicción de las leyes coloniales hoy?",
                        "¿Cómo describirías el relieve de tu vereda y qué impacto tiene en la llegada de bienes?",
                        "¿De qué manera crees que los jóvenes pueden contrarrestar la corrupción con veedurías?"
                      ].map((prompt, idx) => (
                        <div 
                          key={idx}
                          onClick={() => setCurrentPrompt(prompt)}
                          className={`cursor-pointer border-2 p-3 rounded-xl text-xs font-semibold leading-relaxed transition ${
                            currentPrompt === prompt 
                            ? "border-clay-500 bg-clay-50/20" 
                            : "border-natural-border hover:border-olive-300 bg-[#FAF7F0]/30"
                          }`}
                        >
                          {prompt}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Main Writing Area */}
                  <form onSubmit={handleSaveReflection} className="space-y-4">
                    <div className="bg-stone-50/50 p-4 rounded-2xl border border-natural-border">
                      <h4 className="text-xs font-bold text-stone-850 mb-2 font-serif italic">Pregunta Activa: "{currentPrompt}"</h4>
                      <textarea 
                        value={reflectionText}
                        onChange={(e) => setReflectionText(e.target.value)}
                        placeholder="Escribe tu reflexión argumentada aquí... (mínimo 10 caracteres)"
                        className="w-full bg-white outline-none border border-natural-border rounded-xl p-3 text-xs font-semibold leading-relaxed focus:border-olive-550 h-28 transition text-stone-850"
                      />
                    </div>

                    {/* Sentiment selector */}
                    <div className="flex gap-4 items-center justify-between">
                      <div className="flex gap-2 items-center">
                        <span className="text-[10px] text-stone-400 uppercase font-bold tracking-wider">
                          Mentalidad:
                        </span>
                        <div className="flex gap-1">
                          {[
                            { id: "insight", label: "💡 Crítica" },
                            { id: "positive", label: "😄 Confiado" },
                            { id: "neutral", label: "😐 Curioso" },
                            { id: "sad", label: "😕 Me confunde" }
                          ].map(emo => (
                            <button
                              type="button"
                              key={emo.id}
                              onClick={() => setReflectionSentiment(emo.id as any)}
                              className={`px-3 py-1 rounded-full text-[10.5px] font-bold border transition ${
                                reflectionSentiment === emo.id 
                                ? "bg-clay-500 text-white border-clay-500 shadow-sm" 
                                : "bg-white border-natural-border text-stone-600 hover:bg-stone-50"
                              }`}
                            >
                              {emo.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button 
                        type="submit"
                        disabled={reflectionText.trim().length < 10}
                        className="bg-olive-750 hover:bg-olive-800 text-white text-xs font-bold py-2 px-5 rounded-xl transition border border-olive-850 disabled:opacity-50 shadow-sm"
                      >
                        Archivar Reflexión (+60 XP)
                      </button>
                    </div>
                  </form>

                </div>

                {/* Right col: Historical reflections journal logs */}
                <div className="space-y-6">
                  
                  {/* Ledger archives */}
                  <div className="bg-white p-5 rounded-3xl border border-natural-border shadow-card">
                    <h3 className="font-display font-bold font-serif text-stone-800 tracking-tight text-xs uppercase mb-3 text-[#5A6048]">
                      Mis Reflexiones Históricas
                    </h3>

                    <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-1">
                      {reflections.map((ref) => (
                        <div key={ref.id} className="border-b border-natural-border/60 pb-3.5 last:border-b-0 last:pb-0 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] text-stone-400 font-bold">{ref.date}</span>
                            <span className="bg-olive-100 text-olive-850 font-semibold text-[8px] uppercase px-2 py-0.5 rounded border border-olive-200/50">
                              {ref.sentiment === "insight" ? "Crítico" : ref.sentiment === "positive" ? "Seguro" : "Curioso"}
                            </span>
                          </div>
                          <h4 className="text-xs font-bold text-stone-850 font-serif italic">{ref.topic}</h4>
                          <p className="text-[11px] text-stone-600 leading-relaxed font-serif text-justify italic">
                            "{ref.questions.surprised}"
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* VIEW 8: ACHIEVEMENTS & BADGES LIST */}
            {activeTab === "badges" && (
              <div className="bg-white p-6 md:p-8 rounded-3xl border border-natural-border shadow-card max-w-4xl mx-auto space-y-6">
                <div>
                  <span className="bg-olive-100 text-olive-850 font-extrabold text-[10px] uppercase px-3 py-1 rounded-full">
                    Gamificación Pedagógica
                  </span>
                  <h2 className="text-2xl font-display font-medium text-stone-850 tracking-tight mt-1.5 font-serif italic">
                    Mis Logros en Ciencias Sociales
                  </h2>
                  <p className="text-stone-500 text-sm mt-1">
                    Completa actividades socráticas, diálogos territoriales, y simulación gubernamental para ganar insignias aprobadas por el MEN.
                  </p>
                </div>

                {/* Bento grid of badges list */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {badges.map((b) => {
                    const isUnlocked = b.status === "unlocked";
                    return (
                      <div 
                        key={b.id}
                        className={`p-5 rounded-2xl border flex flex-col justify-between transition ${
                          isUnlocked 
                          ? "bg-[#FAF7F0]/40 border-olive-200 shadow-sm hover:border-olive-350" 
                          : "bg-stone-50 border-natural-border opacity-70"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                            isUnlocked 
                            ? "bg-olive-100 text-olive-800 shadow shadow-olive-800/10"
                            : "bg-stone-100 text-stone-400 border border-natural-border"
                          }`}>
                            <Award className="w-6 h-6" />
                          </div>

                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <h4 className={`text-sm font-bold font-serif italic ${isUnlocked ? "text-stone-850" : "text-stone-500"}`}>
                                {b.title}
                              </h4>
                              {isUnlocked && (
                                <span className="bg-[#FAF7F0] text-[#5a6048] border border-natural-border text-[8px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full">
                                  {b.type}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-stone-600 mt-1.5 leading-relaxed text-justify">
                              {b.description}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-[9.5px] uppercase font-extrabold text-slate-450">Estatus:</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            isUnlocked 
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-200 text-slate-500"
                          }`}>
                            {isUnlocked ? "Desbloqueado" : "Bloqueado"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            )}

            {/* VIEW 9: STUDENT DETAILED PROFILE */}
            {activeTab === "profile" && (
              <div className="max-w-3xl mx-auto space-y-6">
                
                {/* Profile card view */}
                <div className="bg-white p-6 md:p-8 rounded-3xl border border-natural-border shadow-card overflow-hidden flex flex-col md:flex-row items-center gap-6 relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-olive-100/30 rounded-full blur-2xl -mr-10 -mt-10"></div>
                  
                  {/* Photo spacer with reference avatar from data */}
                  <img 
                    src={profile.avatarUrl} 
                    alt="Camilo" 
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 rounded-2xl object-cover border-4 border-[#FAF7F0] shadow-sm shrink-0"
                  />

                  <div className="space-y-1.5 text-center md:text-left">
                    <span className="bg-olive-100 text-olive-850 font-extrabold text-[9.5px] uppercase px-2.5 py-1 rounded-full">
                      Perfil Curricular
                    </span>
                    <h2 className="text-2xl font-display font-bold italic text-stone-850 font-serif mt-1">
                      Camilo Morales
                    </h2>
                    <span className="bg-clay-100 text-[#854d0e] border border-clay-200 text-[10px] font-black px-2.5 py-0.5 rounded-full inline-block mt-0.5">
                      {profile.roleTitle}
                    </span>
                    <p className="text-stone-500 text-xs mt-1.5 max-w-md">
                      {profile.roleDescription}
                    </p>
                  </div>
                </div>

                {/* Radar competency mapping */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  <div className="bg-white p-6 rounded-3xl border border-natural-border shadow-card flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-bold font-serif text-stone-800 tracking-tight text-xs uppercase mb-1 text-[#5A6048]">
                        Andamiaje de Competencias (MEN)
                      </h4>
                      <p className="text-[11px] text-stone-500 font-medium">
                        Tu progreso histórico detallado por áreas curriculares de octavo grado.
                      </p>
                    </div>

                    <div className="py-4">
                      {renderRadarChart()}
                    </div>

                    <div className="text-[10px] text-stone-400 text-center font-medium">
                      (Polígono calculado según tus respuestas y reflexiones).
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-3xl border border-natural-border shadow-card flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-bold font-serif text-stone-800 tracking-tight text-xs uppercase mb-4 text-[#5A6048]">
                        Recomendaciones Pedagógicas del Agente
                      </h4>

                      <div className="space-y-4">
                        <div className="flex gap-2.5 items-start">
                          <div className="w-5 h-5 rounded-full bg-olive-100 text-olive-850 flex items-center justify-center shrink-0 border border-olive-200 shadow-sm">
                            <CheckCircle2 className="w-4 h-4" />
                          </div>
                          <div>
                            <h5 className="text-xs font-bold text-stone-850 font-serif">Excelente competencia en Ciencias</h5>
                            <p className="text-[10.5px] text-stone-500 leading-relaxed font-serif italic text-justify mt-0.5">
                              "Camilo, has demostrado un sentido histórico y de deconstrucción del poder colonial digno de un nivel 5 advanced."
                            </p>
                          </div>
                        </div>

                        <div className="flex gap-2.5 items-start">
                          <div className="w-5 h-5 rounded-full bg-clay-100 text-[#854d0e] flex items-center justify-center shrink-0 border border-clay-200/50 shadow-sm">
                            <TrendingUp className="w-4 h-4" />
                          </div>
                          <div>
                            <h5 className="text-xs font-bold text-stone-850 font-serif">Oportunidad de mejora en Geografía</h5>
                            <p className="text-[10.5px] text-stone-500 leading-relaxed font-serif italic text-justify mt-0.5">
                              "Tu competencia en geografía crítica está al 64%. Intenta seguir analizando el relieve en la lección y saca los XP correspondientes."
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => setActiveTab("mentor")}
                      className="mt-6 w-full bg-clay-500 hover:bg-clay-600 border border-clay-600 text-white text-xs font-bold py-2.5 rounded-xl transition shadow-sm"
                    >
                      Continuar Aprendizaje con CIVITA
                    </button>
                  </div>

                </div>

              </div>
            )}

            {/* VIEW 10: TEACHER ANALYTICS & INSIGHTS (Grading classroom console) */}
            {activeTab === "teacher" && (
              <div className="bg-white p-6 md:p-8 rounded-3xl border border-natural-border shadow-card max-w-5xl mx-auto space-y-6">
                
                {/* Head block */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-natural-border pb-4">
                  <div>
                    <span className="bg-olive-100 text-olive-850 font-extrabold text-[10px] uppercase px-3 py-1 rounded-full">
                      Módulo de Instructor
                    </span>
                    <h2 className="text-2xl font-display font-bold italic text-stone-850 tracking-tight mt-1.5 font-serif">
                      Pedagogía y Analítica - Grado 8A
                    </h2>
                    <p className="text-stone-500 text-xs mt-1">
                      Panel administrativo de control para el docente. Revisa las alertas pedagógicas y el cumplimiento de los DBA del Ministerio de Educación (MEN).
                    </p>
                  </div>

                  {/* Dropdown selects */}
                  <div className="flex gap-2 shrink-0">
                    <select 
                      value={selectedGrade} 
                      onChange={(e) => setSelectedGrade(e.target.value)}
                      className="bg-[#FAF7F0] border border-natural-border rounded-xl px-3 py-1.5 text-xs font-bold outline-none text-stone-800 hover:bg-stone-50/50 cursor-pointer transition text-stone-750"
                    >
                      <option value="8A">Grado 8A</option>
                      <option value="8B">Grado 8B</option>
                      <option value="8C">Grado 8C</option>
                    </select>
                    
                    <button 
                      onClick={() => {
                        addToast("📧 Informe pedagógico completo descargado en formato Excel");
                      }}
                      className="bg-clay-500 hover:bg-clay-600 border border-clay-600 text-white text-xs font-bold py-1.5 px-4 rounded-xl transition shadow-sm"
                    >
                      Exportar Reporte MEN
                    </button>
                  </div>
                </div>

                {/* Alerts / DBA descriptors horizontal grids */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Alertas box */}
                  <div className="bg-rose-50/50 p-5 rounded-2xl border border-rose-100/90 space-y-3">
                    <div className="flex items-center gap-2.5 text-rose-800">
                      <AlertTriangle className="w-5 h-5" />
                      <h4 className="font-extrabold text-xs uppercase tracking-wider">
                        Alertas Temáticas Urgentes
                      </h4>
                    </div>
                    <p className="text-xs text-rose-900 leading-relaxed font-semibold">
                      {teacherStats.alert}
                    </p>

                    <div className="text-[10px] bg-white border border-rose-100 p-2 rounded-xl text-rose-800 font-bold block max-w-fit">
                      DBA Afectado: {teacherStats.alertDba}
                    </div>
                  </div>

                  {/* DBA target progress */}
                  <div className="bg-stone-50 border border-natural-border p-5 rounded-2xl space-y-4 shadow-sm">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-stone-550 font-serif">
                      Cumplimiento de Derechos Básicos (DBA)
                    </h4>

                    <div className="space-y-3">
                      {teacherStats.dbaProgress.map(dba => (
                        <div key={dba.id}>
                          <div className="flex justify-between items-center text-[10.5px] font-bold text-stone-600 mb-1">
                            <span>{dba.title}</span>
                            <span>{dba.percentage}%</span>
                          </div>
                          <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden border border-stone-300/30">
                            <div 
                              className={`h-full rounded-full transition-all ${
                                dba.percentage > 75 ? "bg-[#5A6048]" : dba.percentage > 55 ? "bg-clay-500" : "bg-clay-750"
                              }`} 
                              style={{ width: `${dba.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Pedagogical advisor automated tips */}
                <div className="bg-[#4D533C] text-stone-105 p-5 rounded-2xl border border-olive-750 flex gap-3 shadow-md">
                  <div className="w-7 h-7 bg-clay-500 rounded-full flex items-center justify-center shrink-0 shadow">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-clay-200 uppercase tracking-widest font-serif">
                      Recomendación Estratégica de CIVITA para el Docente
                    </h4>
                    <p className="text-xs text-stone-200 mt-1 leading-relaxed font-serif italic text-justify">
                      {teacherStats.mentorRecommendation} "Te sugiero habilitar la 'Simulación: El Dilema de la Reconstrucción' para todo el grupo para fomentar el debate en la clase presencial."
                    </p>
                  </div>
                </div>

                {/* Student register lists Table space */}
                <div className="space-y-4">
                  
                  {/* Table search controls */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <h3 className="font-display font-bold font-serif text-stone-850 text-sm italic">
                      Lista de Estudiantes Registrados
                    </h3>

                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={classSearch}
                        onChange={(e) => setClassSearch(e.target.value)}
                        placeholder="Buscar por nombre..."
                        className="bg-stone-50 border border-natural-border rounded-xl px-3 py-1.5 text-xs outline-none focus:bg-white text-stone-850 placeholder-stone-400 focus:border-olive-500 transition"
                      />
                      <select 
                        value={classFilter} 
                        onChange={(e) => setClassFilter(e.target.value)}
                        className="bg-stone-50 border border-natural-border rounded-xl px-3 py-1.5 text-xs font-bold outline-none text-stone-750 hover:bg-[#eae6db] cursor-pointer transition"
                      >
                        <option value="todos">Todos los rangos</option>
                        <option value="Sobresaliente">Sobresalientes</option>
                        <option value="Básico">Básico</option>
                        <option value="Bajo text-rose-500">Bajo</option>
                      </select>
                    </div>
                  </div>

                  {/* HTML ID compliant table structure */}
                  <div className="overflow-x-auto border border-natural-border rounded-2xl bg-white shadow-card">
                    <table id="teacher-student-table" className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="bg-[#FAF7F0] border-b border-natural-border">
                          <th className="p-3 text-stone-500 font-bold uppercase text-[10px]">Estudiante</th>
                          <th className="p-3 text-stone-500 font-bold uppercase text-[10px]">Última Actividad</th>
                          <th className="p-3 text-stone-500 font-bold uppercase text-[10px]">Desempeño Curricular</th>
                          <th className="p-3 text-stone-500 font-bold uppercase text-[10px]">Tendencia</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredStudents.length === 0 ? (
                          <tr>
                            <td colSpan={4} className="p-4 text-center text-stone-400 italic font-serif">
                              No se encontraron registros de estudiantes con estos criterios.
                            </td>
                          </tr>
                        ) : (
                          filteredStudents.map(((std) => (
                            <tr key={std.id} id={`student-row-${std.id}`} className="border-b border-natural-border/60 last:border-0 hover:bg-[#FAF7F0]/30 transition">
                              <td className="p-3 flex items-center gap-2.5">
                                <div className="w-7 h-7 rounded-lg bg-olive-100 text-[#5A6048] border border-olive-200 font-bold flex items-center justify-center shrink-0 uppercase text-[10.5px]">
                                  {std.initials}
                                </div>
                                <span className="font-bold text-stone-850 font-serif italic">{std.name}</span>
                              </td>
                              <td className="p-3 text-stone-500 font-medium">{std.lastActive}</td>
                              <td className="p-3">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${std.performanceColor}`}>
                                  {std.performance}
                                </span>
                              </td>
                              <td className="p-3">
                                {std.trend === "up" && (
                                  <div className="flex items-center gap-1 text-olive-750 font-semibold">
                                    <TrendingUp className="w-3.5 h-3.5" />
                                    <span>Al alza</span>
                                  </div>
                                )}
                                {std.trend === "stable" && (
                                  <div className="flex items-center gap-1 text-stone-500 font-semibold">
                                    <TrendingDown className="w-3.5 h-3.5 invisible" />
                                    <span>Estable</span>
                                  </div>
                                )}
                                {std.trend === "down" && (
                                  <div className="flex items-center gap-1 text-clay-600 font-semibold">
                                    <TrendingDown className="w-3.5 h-3.5" />
                                    <span>Requiere tutoría</span>
                                  </div>
                                )}
                              </td>
                            </tr>
                          )))
                        )}
                      </tbody>
                    </table>
                  </div>

                </div>

              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </main>

      {/* 5. Mobile Dynamic Foot Controls (Adaptive design rule) */}
      <footer className="bg-[#FAF7F0] border-t border-natural-border block md:hidden sticky bottom-0 z-55 shrink-0">
        <div className="flex justify-around items-center py-2 text-stone-400">
          {[
            { id: "dashboard", icon: LayoutDashboard, label: "Inicio" },
            { id: "journey", icon: BookOpen, label: "Ruta" },
            { id: "mentor", icon: Brain, label: "Tutor CIV" },
            { id: "badges", icon: Award, label: "Logros" },
            { id: "profile", icon: User, label: "Perfil" }
          ].map((item) => {
            const IconComponent = item.icon;
            const isSelected = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center gap-0.5 p-1 px-2 rounded-xl transition ${
                  isSelected ? "text-olive-750 font-bold bg-white/60 border border-natural-border/30 shadow-xs" : "hover:text-stone-650 hover:bg-stone-50/30 text-stone-400"
                }`}
              >
                <IconComponent className="w-5 h-5" />
                <span className="text-[9px] font-bold uppercase tracking-wide">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </footer>

    </div>
  );
}
