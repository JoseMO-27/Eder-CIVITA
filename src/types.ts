export interface Message {
  id: string;
  sender: 'civita' | 'student';
  text: string;
  timestamp: string;
  isThinking?: boolean;
}

export interface Clue {
  id: string;
  title: string;
  text: string;
  isUnlocked: boolean;
}

export interface LearningEvidence {
  id: string;
  text: string;
  completed: boolean;
}

export interface ChatSession {
  id: string;
  moduleName: string;
  messages: Message[];
  evidences: LearningEvidence[];
  clues: Clue[];
}

export interface DiagnosticOption {
  id: string;
  category: string;
  title: string;
  text: string;
  imageAlt: string;
  imageUrl: string;
}

export interface DiagnosticQuestion {
  id: string;
  question: string;
  teaser: string;
  options: DiagnosticOption[];
}

export interface ModuleNode {
  id: string;
  name: string;
  status: 'completed' | 'in_progress' | 'locked';
  progress: number;
  subtopic: string;
  icon: string;
  colorClass: string;
  xpNeeded?: number;
}

export interface NextChallenge {
  title: string;
  description: string;
  xpReward: number;
  imageUrl: string;
}

export interface IcfesOption {
  letter: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface IcfesCase {
  id: string;
  moduleTitle: string;
  caseTitle: string;
  caseImage: string;
  situation: string;
  question: string;
  options: IcfesOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  mentorName: string;
  mentorImage: string;
  mentorAdvice: string;
}

export interface SimulationState {
  socialTrust: number;
  economicGrowth: number;
  sustainability: number;
  dilemmaTitle: string;
  dilemmaDescription: string;
  mentorAdvice: string;
  options: SimulationOption[];
  projectedConsequences: string[];
}

export interface SimulationOption {
  id: string;
  title: string;
  description: string;
  impact: {
    trust: number;
    economy: number;
    sustainability: number;
  };
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  status: 'unlocked' | 'locked';
  icon: string;
  type: 'gold' | 'silver' | 'bronze' | 'locked';
  unlockCondition: string;
}

export interface ReflectionEntry {
  id: string;
  date: string;
  topic: string;
  sentiment: 'positive' | 'neutral' | 'sad' | 'insight';
  questions: {
    surprised: string;
    applied: string;
    freeWriting: string;
  };
}

export interface StudentProfile {
  name: string;
  roleTitle: string;
  roleDescription: string;
  avatarUrl: string;
  level: number;
  xp: number;
  maxXp: number;
  memberSince: string;
  radarScores: {
    thinking: number;
    citizenship: number;
    history: number;
    geography: number;
    economy: number;
  };
}

export interface StudentIndicator {
  id: string;
  initials: string;
  name: string;
  lastActive: string;
  statusColor: string;
  performance: 'Sobresaliente' | 'Básico' | 'Bajo';
  performanceColor: string;
  trend: 'up' | 'stable' | 'down';
}

export interface TeacherAnalytics {
  alert: string;
  alertStudentsCount: number;
  alertDba: string;
  dbaProgress: {
    id: string;
    title: string;
    percentage: number;
  }[];
  mentorRecommendation: string;
  students: StudentIndicator[];
}
