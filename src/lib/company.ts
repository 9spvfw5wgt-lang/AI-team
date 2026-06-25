import { AnalysisResult, Company } from "@/types/company";

export const STORAGE_KEY = "company-research-ai-mvp-companies";

export const emptyAnalysisResult = (): AnalysisResult => ({
  companySummary: "",
  businessFeatures: "",
  midtermPlanAnalysis: "",
  pastProjectAnalysis: "",
  midCareerReverseAnalysis: "",
  personalityAnalysis: "",
  cultureTypeScores: {
    steady: 0,
    action: 0,
    performance: 0,
    coordination: 0,
    planning: 0,
    numbers: 0,
    teamwork: 0,
    selfDriven: 0,
    local: 0,
    expertise: 0
  },
  competitorComparison: "",
  whyThisCompanyLogic: "",
  motivationDrafts: "",
  esDrafts: "",
  interviewQuestions: "",
  mockInterviewLogs: "",
  consistencyCheck: "",
  deepDiveResistanceCheck: "",
  reverseQuestions: "",
  failureRiskDiagnosis: ""
});

export const ensureAnalysisResult = (analysisResults?: Partial<AnalysisResult>): AnalysisResult => ({
  ...emptyAnalysisResult(),
  ...(analysisResults ?? {}),
  cultureTypeScores: {
    ...emptyAnalysisResult().cultureTypeScores,
    ...(analysisResults?.cultureTypeScores ?? {})
  }
});

export const normalizeCompany = (company: Partial<Company>): Company => ({
  ...createEmptyCompany(),
  ...company,
  analysisResults: ensureAnalysisResult(company.analysisResults),
  priority: company.priority ?? "中",
  fitScore: Number.isFinite(company.fitScore) ? Number(company.fitScore) : 0,
  createdAt: company.createdAt ?? new Date().toISOString(),
  updatedAt: company.updatedAt ?? new Date().toISOString()
});

export const createEmptyCompany = (): Company => {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    name: "",
    industry: "",
    jobType: "",
    priority: "中",
    selectionPhase: "未応募",
    deadline: "",
    fitScore: 0,
    officialUrl: "",
    recruitUrl: "",
    midCareerUrl: "",
    location: "",
    transfer: "",
    holidays: "",
    salary: "",
    housingSupport: "",
    benefits: "",
    concerns: "",
    companyMemo: "",
    recruitMemo: "",
    midtermPlanMemo: "",
    irMemo: "",
    pastProjectsMemo: "",
    newsMemo: "",
    midCareerMemo: "",
    openWorkMemo: "",
    xMemo: "",
    cultureMemo: "",
    comparisonCompanies: "",
    userCareerAxis: "",
    userGakuchika: "",
    userSelfPr: "",
    userMotivation: "",
    userFutureVision: "",
    esQuestions: "",
    analysisResults: emptyAnalysisResult(),
    generalMemo: "",
    createdAt: now,
    updatedAt: now
  };
};

const createSampleCompany = (overrides: Partial<Company>): Company => normalizeCompany(overrides);

export const createSampleCompanies = (): Company[] => {
  const now = new Date().toISOString();
  return [
    createSampleCompany({
      id: "sample-seibu-real-estate",
      name: "西武不動産",
      industry: "不動産・都市開発",
      priority: "高",
      selectionPhase: "企業研究中",
      deadline: "",
      fitScore: 82,
      location: "東京・首都圏エリア",
      holidays: "要確認。採用ページ・募集要項で確認する。",
      companyMemo: "西武グループの沿線・保有アセットを活かした不動産開発や街づくりに注目。公式情報で事業領域、開発実績、グループ連携を確認する。",
      midCareerMemo: "中途採用情報から、開発推進、用地取得、PM、リーシング、関係者調整などの実務能力を確認する。将来的には、地域・顧客・行政・グループ各社を巻き込む調整力を示したい。",
      cultureMemo: "社風は公式情報ベースでは堅実・地域密着・長期視点の可能性。口コミやSNSは補助情報として扱い、断定しない。",
      comparisonCompanies: "鉄道系・デベロッパー系企業と比較し、沿線資産、地域密着、グループ連携、街づくりの継続性を比較軸にする。",
      userCareerAxis: "地域や人の生活に長く残る価値をつくる仕事。関係者を巻き込みながら形にする仕事。",
      userMotivation: "沿線や地域資産を活かした街づくりに関わり、生活者に長く使われる空間づくりに挑戦したい。",
      esQuestions: "志望動機／学生時代に力を入れたこと／入社後に挑戦したいこと",
      analysisResults: {
        ...emptyAnalysisResult(),
        midCareerReverseAnalysis: "将来必要な能力: 関係者調整、事業推進、地域理解、収益性と公共性のバランス。新卒時点では、周囲を巻き込んだ経験や長期的に改善した経験を示す。",
        personalityAnalysis: "社風・人材分析メモ: 堅実型、調整型、地域密着型の傾向を仮説として確認する。OpenWork・Xは補助情報として扱う。",
        competitorComparison: "他社比較メモ: 鉄道系の沿線アセットや地域との接点を、総合デベロッパーとの違いとして整理する。",
        esDrafts: "ES対策メモ: 『なぜ不動産』『なぜ沿線・地域密着』『なぜ自分が調整役として貢献できるか』の順で整理する。",
        interviewQuestions: "面接対策メモ: なぜ西武不動産か、街づくりで大切にしたい価値、関係者調整の経験を深掘りされる想定。"
      },
      createdAt: now,
      updatedAt: now
    }),
    createSampleCompany({
      id: "sample-tosei",
      name: "トーセイ",
      industry: "不動産・再生・流動化",
      priority: "中",
      selectionPhase: "比較検討中",
      deadline: "",
      fitScore: 76,
      location: "東京を中心に要確認",
      holidays: "要確認。採用ページ・募集要項で確認する。",
      companyMemo: "不動産再生、流動化、開発、賃貸、ファンド・コンサルティングなど複数事業の組み合わせに注目。IRや中期経営計画で収益構造を確認する。",
      midCareerMemo: "中途採用情報から、物件取得、バリューアップ、AM、PM、販売、財務・法務・収益分析などの実務能力を確認する。数字責任と事業判断の素養を示したい。",
      cultureMemo: "成果、専門性、スピード、収益性への意識が求められる可能性。口コミ情報は補助として扱い、公式情報と分けて確認する。",
      comparisonCompanies: "総合デベロッパー、マンションデベロッパー、不動産ファンド系企業と比較し、再生・流動化・複数事業の強みを整理する。",
      userCareerAxis: "不動産を通じて既存価値を見直し、収益性と社会的価値を両立させる仕事。",
      userMotivation: "不動産の価値を見極め、再生や活用によって新しい価値を生み出す事業に関わりたい。",
      esQuestions: "志望動機／強みをどう活かすか／不動産業界で挑戦したいこと",
      analysisResults: {
        ...emptyAnalysisResult(),
        midCareerReverseAnalysis: "将来必要な能力: 収益分析、物件価値の見極め、交渉力、スピード感、専門知識。新卒時点では、数字を使って改善した経験や主体的に学ぶ姿勢を示す。",
        personalityAnalysis: "社風・人材分析メモ: 成果主義型、数字責任型、専門性重視型の傾向を仮説として確認する。",
        competitorComparison: "他社比較メモ: 開発だけでなく、取得・再生・販売・運用まで価値向上に関わる点を比較軸にする。",
        esDrafts: "ES対策メモ: 『不動産の価値を高める仕事への関心』『数字をもとに行動した経験』『専門性を身につけたい姿勢』を接続する。",
        interviewQuestions: "面接対策メモ: なぜ再生・流動化に関心があるか、数字や成果に向き合った経験、入社後に身につけたい専門性を準備する。"
      },
      createdAt: now,
      updatedAt: now
    }),
    createSampleCompany({
      id: "sample-sanshin-juken",
      name: "三信住建",
      industry: "不動産・住宅・開発",
      priority: "中",
      selectionPhase: "情報収集中",
      deadline: "",
      fitScore: 70,
      location: "要確認",
      holidays: "要確認。採用ページ・募集要項で確認する。",
      companyMemo: "住宅・不動産開発に関する事業内容、施工・販売・企画の関わり方、地域や顧客への提供価値を公式情報で確認する。",
      midCareerMemo: "中途採用情報から、営業、企画、施工・設計との連携、顧客対応、物件管理などの実務能力を確認する。新卒では、顧客志向と粘り強い行動経験を示したい。",
      cultureMemo: "顧客対応力、行動量、チーム連携、地域理解が重視される可能性。口コミやSNSは補助情報として扱い、断定しない。",
      comparisonCompanies: "地域密着型不動産会社、住宅会社、マンションデベロッパーと比較し、顧客接点、事業範囲、社風、成長環境を整理する。",
      userCareerAxis: "顧客の生活に近い場所で、住まいや不動産を通じて安心と納得を届ける仕事。",
      userMotivation: "住まいに関わる意思決定を支え、顧客に信頼される提案ができる人材になりたい。",
      esQuestions: "志望動機／自己PR／困難を乗り越えた経験",
      analysisResults: {
        ...emptyAnalysisResult(),
        midCareerReverseAnalysis: "将来必要な能力: 顧客対応、提案力、行動量、社内外連携、現場理解。新卒時点では、相手のニーズを汲み取り行動した経験を示す。",
        personalityAnalysis: "社風・人材分析メモ: 行動量型、チーム重視型、地域密着型の傾向を仮説として確認する。",
        competitorComparison: "他社比較メモ: 顧客との距離、地域性、住まいへの関わり方を比較軸にする。",
        esDrafts: "ES対策メモ: 『顧客に寄り添う姿勢』『粘り強く行動した経験』『住まいへの関心』を接続する。",
        interviewQuestions: "面接対策メモ: 顧客から信頼を得た経験、行動量を出した経験、不動産営業・企画への適性を深掘りされる想定。"
      },
      createdAt: now,
      updatedAt: now
    })
  ];
};

export const loadCompanies = (): Company[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return createSampleCompanies();

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return createSampleCompanies();

    return parsed.map((company) => normalizeCompany(company));
  } catch {
    return createSampleCompanies();
  }
};

export const saveCompanies = (companies: Company[]): boolean => {
  if (typeof window === "undefined") return true;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(companies.map((company) => normalizeCompany(company))));
    return true;
  } catch {
    return false;
  }
};

export const resetCompaniesStorage = (): boolean => {
  if (typeof window === "undefined") return true;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    return true;
  } catch {
    return false;
  }
};

export const generateDraftAnalysis = (company: Company): Partial<AnalysisResult> => ({
  companySummary: `${company.name || "この企業"}の公式情報・採用情報・中途採用情報をもとに、企業独自性と将来求められる能力を整理してください。不明点は「要確認」として扱います。`,
  midCareerReverseAnalysis: `中途採用メモから、実務で必要な能力、新卒時点で示せる素養、面接でアピールすべき経験を分けて整理します。\n\n中途採用情報メモ:\n${company.midCareerMemo || "未入力"}`,
  personalityAnalysis: `OpenWork・Xは断定せず補助情報として扱います。\nOpenWorkメモ: ${company.openWorkMemo || "未入力"}\nXメモ: ${company.xMemo || "未入力"}`
});
