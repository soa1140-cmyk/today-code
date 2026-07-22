export interface ActivityInput {
  gradeSubject: string;
  learningObjective: string;
  activityDescription: string;
  classCharacteristics: string;
}

export interface ActivityTier {
  levelKey: 'advanced' | 'standard' | 'support';
  levelName: string; // e.g. "상위 (심화)", "기본", "도움 (스캐폴딩)"
  badgeColor: string; // UI theme badge
  title: string;
  difficultySummary: string;
  scaffoldingRules: string[];
  stepByStepGuide: string[];
  productFormat: string;
  handsOnElement: string;
  teacherRole: string;
}

export interface CheckQuestion {
  levelKey: 'advanced' | 'standard' | 'support';
  levelName: string;
  targetMisconception: string; // 오개념 지점
  questionText: string; // 교사 발문
  expectedAnswer: string; // 예상 대답
  followUpGuide: string; // 피드백 / 발판 제공 팁
}

export interface DifferentiatedResult {
  id: string;
  createdAt: string;
  input: ActivityInput;
  fixedObjective: string;
  commonSummary: string;
  tiers: {
    advanced: ActivityTier;
    standard: ActivityTier;
    support: ActivityTier;
  };
  checkQuestions: {
    advanced: CheckQuestion;
    standard: CheckQuestion;
    support: CheckQuestion;
  };
  teachingTips: string[];
}

export interface PresetSample {
  id: string;
  label: string;
  badge: string;
  input: ActivityInput;
}
