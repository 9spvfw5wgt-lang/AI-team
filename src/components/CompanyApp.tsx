"use client";

import { useEffect, useMemo, useState } from "react";
import { Company, SortKey } from "@/types/company";
import { createEmptyCompany, createSampleCompanies, ensureAnalysisResult, generateDraftAnalysis, loadCompanies, resetCompaniesStorage, saveCompanies } from "@/lib/company";

type View = "list" | "detail" | "edit";
const tabs = ["基本情報", "企業研究", "中期経営計画", "中途採用逆算", "社風・人材分析", "他社比較", "ES対策", "面接対策", "メモ"] as const;
type Tab = (typeof tabs)[number];

const field = "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm focus:border-blue-500";
const label = "space-y-1 text-sm font-semibold text-slate-700";

const textFields: Record<Tab, Array<[keyof Company, string, "input" | "textarea"]>> = {
  基本情報: [["name","企業名","input"],["industry","業界","input"],["jobType","職種","input"],["selectionPhase","選考フェーズ","input"],["deadline","締切","input"],["location","勤務地","input"],["transfer","転勤有無","input"],["holidays","休日","input"],["salary","初任給","input"],["housingSupport","住宅補助","input"],["officialUrl","公式サイトURL","input"],["recruitUrl","採用ページURL","input"],["midCareerUrl","中途採用ページURL","input"],["benefits","福利厚生","textarea"],["concerns","気になる点","textarea"]],
  企業研究: [["companyMemo","企業HPメモ","textarea"],["recruitMemo","採用ページメモ","textarea"],["irMemo","IR・決算資料メモ","textarea"],["pastProjectsMemo","過去事業・開発実績メモ","textarea"],["newsMemo","ニュースメモ","textarea"]],
  中期経営計画: [["midtermPlanMemo","中期経営計画メモ","textarea"]],
  中途採用逆算: [["midCareerMemo","中途採用情報メモ","textarea"]],
  "社風・人材分析": [["openWorkMemo","OpenWork口コミメモ（補助情報）","textarea"],["xMemo","X投稿メモ（補助情報）","textarea"],["cultureMemo","社風メモ","textarea"]],
  他社比較: [["comparisonCompanies","他社比較メモ","textarea"]],
  ES対策: [["userCareerAxis","自分の就活軸","textarea"],["userGakuchika","ガクチカ","textarea"],["userSelfPr","自己PR","textarea"],["userMotivation","志望動機下書き","textarea"],["userFutureVision","入社後やりたいこと","textarea"],["esQuestions","ES設問","textarea"]],
  面接対策: [],
  メモ: [["generalMemo","自由メモ","textarea"]]
};

const analysisLabels: Partial<Record<keyof Company["analysisResults"], string>> = {
  companySummary: "企業特徴分析",
  midtermPlanAnalysis: "中期経営計画分析",
  midCareerReverseAnalysis: "中途採用逆算分析",
  personalityAnalysis: "社風・人材分析",
  competitorComparison: "他社比較",
  esDrafts: "ES対策",
  interviewQuestions: "面接対策",
  reverseQuestions: "逆質問",
  failureRiskDiagnosis: "落ちる理由診断",
  businessFeatures: "事業特徴メモ",
  pastProjectAnalysis: "過去事業・実績分析",
  whyThisCompanyLogic: "なぜ当社ロジック",
  motivationDrafts: "志望動機案",
  mockInterviewLogs: "模擬面接ログ",
  consistencyCheck: "一貫性チェック",
  deepDiveResistanceCheck: "深掘り耐性チェック"
};

const analysisTextKeys = Object.keys(analysisLabels) as Array<keyof Company["analysisResults"]>;

export default function CompanyApp() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedId, setSelectedId] = useState<string>();
  const [editingCompany, setEditingCompany] = useState<Company>();
  const [view, setView] = useState<View>("list");
  const [sort, setSort] = useState<SortKey>("updatedAt");
  const [tab, setTab] = useState<Tab>("基本情報");
  const [hasLoaded, setHasLoaded] = useState(false);
  const [storageMessage, setStorageMessage] = useState("");

  useEffect(() => {
    setCompanies(loadCompanies());
    setHasLoaded(true);
  }, []);
  useEffect(() => {
    if (!hasLoaded) return;
    const ok = saveCompanies(companies);
    if (!ok) setStorageMessage("保存に失敗しました。ブラウザの容量やlocalStorage設定を確認してください。");
  }, [companies, hasLoaded]);

  const selected = companies.find((c) => c.id === selectedId);
  const sorted = useMemo(() => [...companies].sort((a,b) => {
    if (sort === "priority") return ({高:3,中:2,低:1}[b.priority] - {高:3,中:2,低:1}[a.priority]);
    if (sort === "deadline") return (a.deadline || "9999").localeCompare(b.deadline || "9999");
    if (sort === "fitScore") return b.fitScore - a.fitScore;
    return b.updatedAt.localeCompare(a.updatedAt);
  }), [companies, sort]);

  const upsert = (next: Company) => {
    const safeNext = { ...next, name: next.name.trim(), analysisResults: ensureAnalysisResult(next.analysisResults), updatedAt: new Date().toISOString() };
    setCompanies((prev) => prev.some((c) => c.id === safeNext.id) ? prev.map((c) => c.id === safeNext.id ? safeNext : c) : [safeNext, ...prev]);
    setStorageMessage("保存しました。");
  };
  const remove = (id: string) => { if (confirm("この企業を削除しますか？この操作は元に戻せません。")) { setCompanies((p) => p.filter((c) => c.id !== id)); setStorageMessage("削除しました。"); setView("list"); }};
  const resetStorage = () => { if (confirm("localStorageの企業データを空にしますか？サンプルも含めて一覧から削除されます。")) { const ok = resetCompaniesStorage(); setCompanies([]); setStorageMessage(ok ? "localStorageをリセットしました。" : "localStorageのリセットに失敗しました。"); }};
  const restoreSamples = () => { if (confirm("サンプルデータを再投入しますか？既存データは上書きせず、未登録のサンプルだけ追加します。")) { const samples = createSampleCompanies(); setCompanies((prev) => [...samples.filter((sample) => !prev.some((company) => company.id === sample.id)), ...prev]); setStorageMessage("サンプルデータを再投入しました。"); }};

  if (view === "edit" && editingCompany) {
    const isExistingCompany = companies.some((c) => c.id === editingCompany.id);
    return <Editor company={editingCompany} onSave={(c) => { upsert(c); setSelectedId(c.id); setEditingCompany(undefined); setView("detail"); }} onCancel={() => { setEditingCompany(undefined); setView(isExistingCompany ? "detail" : "list"); }} />;
  }

  return <main className="mx-auto min-h-screen max-w-5xl px-4 py-6 sm:py-10">
    <header className="mb-6 rounded-3xl bg-gradient-to-br from-blue-700 to-slate-900 p-5 text-white shadow-lg">
      <p className="text-xs font-bold uppercase tracking-widest text-blue-100">Company Research AI MVP</p>
      <h1 className="mt-2 text-2xl font-bold sm:text-4xl">面接・ES対策 企業研究アプリ</h1>
      <p className="mt-3 text-sm leading-6 text-blue-50">中途採用情報から将来求められる能力を逆算し、企業研究メモ・ES・面接対策の土台を保存します。</p>
    </header>
    {storageMessage && <div className="mb-4 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700">{storageMessage}</div>}

    {view === "list" && <section className="space-y-4">
      <div className="flex flex-col gap-3 rounded-3xl bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <select className={field} value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
          <option value="updatedAt">最終更新順</option><option value="priority">志望度順</option><option value="deadline">締切順</option><option value="fitScore">相性スコア順</option>
        </select>
        <div className="grid gap-2 sm:grid-cols-3"><button className="rounded-2xl bg-blue-600 px-5 py-3 font-bold text-white" onClick={() => { const c = createEmptyCompany(); setSelectedId(c.id); setEditingCompany(c); setView("edit"); }}>＋ 企業を追加</button><button className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700" onClick={restoreSamples}>サンプル再投入</button><button className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-bold text-red-600" onClick={resetStorage}>リセット</button></div>
      </div>
      {sorted.map((c) => <button key={c.id} onClick={() => { setSelectedId(c.id); setView("detail"); }} className="w-full rounded-3xl border border-slate-100 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="truncate text-lg font-bold">{c.name || "未入力の企業"}</h2>
            <p className="mt-1 text-sm text-slate-500">{c.industry || "業界未入力"}{c.jobType ? ` / ${c.jobType}` : ""}</p>
          </div>
          <span className={`shrink-0 rounded-full px-3 py-1 text-sm font-bold ${priorityClass(c.priority)}`}>志望度 {c.priority}</span>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
          <Info k="選考" v={c.selectionPhase || "未設定"}/>
          <Info k="締切" v={c.deadline || "未設定"}/>
          <Info k="相性" v={`${c.fitScore}%`}/>
          <Info k="更新" v={new Date(c.updatedAt).toLocaleDateString("ja-JP")}/>
        </div>
      </button>)}
      {companies.length === 0 && <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-center text-slate-500">最初の企業を追加してください。</div>}
    </section>}

    {view === "detail" && selected && <section className="space-y-4">
      <button className="text-sm font-bold text-blue-700" onClick={() => setView("list")}>← 一覧に戻る</button>
      <div className="rounded-3xl bg-white p-5 shadow-sm"><div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div><h2 className="text-2xl font-bold">{selected.name || "未入力の企業"}</h2><p className="text-slate-500">{selected.industry} / {selected.jobType}</p></div><div className="flex gap-2"><button className="rounded-2xl bg-slate-900 px-4 py-2 text-white" onClick={() => { setEditingCompany(selected); setView("edit"); }}>編集</button><button className="rounded-2xl bg-red-50 px-4 py-2 font-bold text-red-600" onClick={() => remove(selected.id)}>削除</button></div></div></div>
      <TabNav tab={tab} setTab={setTab}/><DetailTab company={selected} tab={tab} onDraft={() => upsert({ ...selected, analysisResults: { ...selected.analysisResults, ...generateDraftAnalysis(selected) } })}/>
    </section>}
  </main>;
}

function Editor({ company, onSave, onCancel }: { company: Company; onSave: (c: Company) => void; onCancel: () => void }) {
  const [draft, setDraft] = useState({ ...company, analysisResults: ensureAnalysisResult(company.analysisResults) });
  const [error, setError] = useState("");
  const set = (key: keyof Company, value: string | number) => setDraft((d) => ({ ...d, [key]: value }));
  const handleSave = () => {
    if (!draft.name.trim()) {
      setError("企業名は必須です。");
      return;
    }
    setError("");
    onSave(draft);
  };
  return <main className="mx-auto max-w-5xl px-4 py-6"><div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><h1 className="text-2xl font-bold">企業の追加・編集</h1><div className="grid grid-cols-2 gap-2 sm:flex"><button className="rounded-2xl border border-slate-200 bg-white px-5 py-3 font-bold text-slate-700" onClick={onCancel}>キャンセル</button><button className="rounded-2xl bg-blue-600 px-5 py-3 font-bold text-white" onClick={handleSave}>保存</button></div></div><div className="space-y-5 rounded-3xl bg-white p-4 shadow-sm">
    {error && <div className="rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">{error}</div>}
    <p className="text-sm text-slate-500"><span className="font-bold text-red-600">*</span> は必須項目です。セクションごとに情報を整理して保存してください。</p>
    <div className="grid gap-4 sm:grid-cols-3"><label className={label}>志望度<select className={field} value={draft.priority} onChange={(e)=>set("priority", e.target.value)}><option>高</option><option>中</option><option>低</option></select></label><label className={label}>相性スコア<input className={field} type="number" min="0" max="100" value={draft.fitScore} onChange={(e)=>set("fitScore", Number(e.target.value))}/></label></div>
    {tabs.filter((t) => t !== "面接対策").map((t) => <section key={t}><h2 className="mb-3 border-b pb-2 text-lg font-bold">{t}</h2><div className="grid gap-4 sm:grid-cols-2">{textFields[t].map(([key, name, type]) => <label className={label} key={key as string}>{key === "name" ? <><span className="font-bold text-red-600">*</span> {name}</> : name}{type === "textarea" ? <textarea className={`${field} min-h-32`} value={draft[key] as string} onChange={(e)=>set(key, e.target.value)}/> : <input className={field} value={draft[key] as string} onChange={(e)=>set(key, e.target.value)} />}</label>)}</div></section>)}
    <AnalysisEditor company={draft} setCompany={setDraft}/>
    <div className="sticky bottom-3 grid grid-cols-2 gap-2 rounded-3xl border border-slate-200 bg-white/95 p-3 shadow-lg backdrop-blur"><button className="rounded-2xl border border-slate-200 px-5 py-3 font-bold text-slate-700" onClick={onCancel}>キャンセル</button><button className="rounded-2xl bg-blue-600 px-5 py-3 font-bold text-white" onClick={handleSave}>保存する</button></div>
  </div></main>;
}

function DetailTab({ company, tab, onDraft }: { company: Company; tab: Tab; onDraft: () => void }) {
  if (tab === "面接対策") return <AnalysisBlock company={company} onDraft={onDraft}/>;
  return <div className="rounded-3xl bg-white p-5 shadow-sm"><div className="grid gap-4">{textFields[tab].map(([key, name]) => <div key={key as string}><h3 className="font-bold text-slate-800">{name}</h3><p className="mt-2 whitespace-pre-wrap rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">{(company[key] as string) || "未入力"}</p></div>)}</div></div>;
}
function AnalysisBlock({ company, onDraft }: { company: Company; onDraft: () => void }) { const analysis = ensureAnalysisResult(company.analysisResults); return <div className="space-y-4 rounded-3xl bg-white p-5 shadow-sm"><div className="flex flex-col gap-2 sm:flex-row sm:justify-between"><h3 className="text-lg font-bold">AI分析結果メモ</h3><button onClick={onDraft} className="rounded-2xl bg-blue-50 px-4 py-2 font-bold text-blue-700">ダミー分析を作成</button></div>{analysisTextKeys.map((k) => <div key={k}><h4 className="font-bold">{analysisLabels[k]}</h4><p className="mt-1 whitespace-pre-wrap rounded-2xl bg-slate-50 p-4 text-sm">{String(analysis[k] || "未入力")}</p></div>)}</div> }
function AnalysisEditor({ company, setCompany }: { company: Company; setCompany: (c: Company) => void }) { const analysis = ensureAnalysisResult(company.analysisResults); const set = (k: keyof Company["analysisResults"], v: string) => setCompany({ ...company, analysisResults: { ...analysis, [k]: v }}); return <section className="rounded-3xl border border-slate-100 bg-slate-50 p-4"><h2 className="mb-3 border-b pb-2 text-lg font-bold">AI分析結果の保存欄</h2><p className="mb-4 text-sm text-slate-500">AI API連携前の手動メモ欄です。カテゴリごとに結果を分けて保存できます。</p><div className="grid gap-4 sm:grid-cols-2">{analysisTextKeys.map((k) => <label className={label} key={k}>{analysisLabels[k]}<textarea className={`${field} min-h-28`} value={String(analysis[k] || "")} onChange={(e)=>set(k, e.target.value)}/></label>)}</div></section> }
function TabNav({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) { return <div className="flex gap-2 overflow-x-auto pb-2">{tabs.map((t) => <button key={t} onClick={() => setTab(t)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold ${tab === t ? "bg-blue-600 text-white" : "bg-white text-slate-600"}`}>{t}</button>)}</div> }
function Info({ k, v }: { k: string; v: string }) { return <div className="rounded-2xl bg-slate-50 p-3"><p className="text-xs text-slate-400">{k}</p><p className="font-bold text-slate-700">{v}</p></div> }

function priorityClass(priority: Company["priority"]) {
  if (priority === "高") return "bg-red-50 text-red-700";
  if (priority === "中") return "bg-amber-50 text-amber-700";
  return "bg-slate-100 text-slate-600";
}
