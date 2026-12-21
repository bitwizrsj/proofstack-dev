export type CompanyStyle = "Amazon-style" | "Google-style" | "Microsoft-style" | "Stripe-style" | "Meta-style";
export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced";

export interface SimulationTask {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  associatedFiles: string[];
  testFile: string;
  order: number;
}

export interface SimulationFile {
  name: string;
  path: string;
  content: string;
  readOnly?: boolean;
}

export interface TestCase {
  id: string;
  name: string;
  description: string;
  taskId?: string;
  isHidden?: boolean;
}

export interface EvaluationWeights {
  functionalCorrectness: number; // 30%
  codeQuality: number;           // 15%
  problemSolving: number;        // 15%
  systemDesign: number;          // 15%
  testingDebugging: number;      // 10%
  aiUtilization: number;         // 10%
  documentation: number;         // 5%
}

export interface TechnicalSimulation {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  companyStyle: CompanyStyle;
  difficulty: DifficultyLevel;
  techStack: string[];
  estimatedMinutes: number;
  skillsEvaluated: string[];
  businessScenario: string;
  problemStatement: string;
  functionalRequirements: string[];
  nonFunctionalRequirements: string[];
  technicalConstraints: string[];
  expectedDeliverables: string[];
  architectureOverview: string;
  availableAPIs: string;
  weights: EvaluationWeights;
  tasks: SimulationTask[];
  starterFiles: Record<string, string>; // path -> content
  publicTests: Record<string, string>; // testPath -> testCode
  hiddenTests: Record<string, string>; // testPath -> testCode
}

export interface AIInteractionLog {
  timestamp: number;
  mode: "learning" | "hint" | "development" | "review";
  prompt: string;
  response: string;
  activeFile?: string;
  activeTask?: string;
}

export interface SimulationSubmissionData {
  simulationId: string;
  files: Record<string, string>;
  timeSpentSeconds: number;
  summary: string;
  technicalDecisions: string;
  challengesFaced: string;
  aiUsageExplanation: string;
  incompleteFeatures: string;
  aiInteractions: AIInteractionLog[];
  completedTaskIds: string[];
}

export interface CategoryScore {
  name: string;
  weight: number;
  score: number; // 0-100
  feedback: string;
}

export interface SimulationReport {
  id: string;
  submissionId: string;
  simulationId: string;
  simulationTitle: string;
  companyStyle: string;
  overallScore: number;
  verdict: "Strong Hire" | "Hire" | "Leaning Hire" | "No Hire";
  summary: string;
  categories: CategoryScore[];
  testResults: {
    name: string;
    passed: boolean;
    durationMs: number;
    error?: string;
    isHidden: boolean;
  }[];
  aiCollaborationAnalysis: {
    totalPrompts: number;
    modeBreakdown: Record<string, number>;
    autonomyScore: number; // 0-100
    insight: string;
  };
  strengths: string[];
  weaknesses: string[];
  actionableImprovements: string[];
  submittedAt: string;
}
