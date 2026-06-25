export type Priority = "高" | "中" | "低";

export type SortKey = "priority" | "deadline" | "fitScore" | "updatedAt";

export type CultureTypeScores = {
  steady: number;
  action: number;
  performance: number;
  coordination: number;
  planning: number;
  numbers: number;
  teamwork: number;
  selfDriven: number;
  local: number;
  expertise: number;
};

export type AnalysisResult = {
  companySummary: string;
  businessFeatures: string;
  midtermPlanAnalysis: string;
  pastProjectAnalysis: string;
  midCareerReverseAnalysis: string;
  personalityAnalysis: string;
  cultureTypeScores: CultureTypeScores;
  competitorComparison: string;
  whyThisCompanyLogic: string;
  motivationDrafts: string;
  esDrafts: string;
  interviewQuestions: string;
  mockInterviewLogs: string;
  consistencyCheck: string;
  deepDiveResistanceCheck: string;
  reverseQuestions: string;
  failureRiskDiagnosis: string;
};

export type Company = {
  id: string;
  name: string;
  industry: string;
  jobType: string;
  priority: Priority;
  selectionPhase: string;
  deadline: string;
  fitScore: number;
  officialUrl: string;
  recruitUrl: string;
  midCareerUrl: string;
  location: string;
  transfer: string;
  holidays: string;
  salary: string;
  housingSupport: string;
  benefits: string;
  concerns: string;
  companyMemo: string;
  recruitMemo: string;
  midtermPlanMemo: string;
  irMemo: string;
  pastProjectsMemo: string;
  newsMemo: string;
  midCareerMemo: string;
  openWorkMemo: string;
  xMemo: string;
  cultureMemo: string;
  comparisonCompanies: string;
  userCareerAxis: string;
  userGakuchika: string;
  userSelfPr: string;
  userMotivation: string;
  userFutureVision: string;
  esQuestions: string;
  analysisResults: AnalysisResult;
  generalMemo: string;
  createdAt: string;
  updatedAt: string;
};
