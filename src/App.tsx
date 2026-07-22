import React, { useState, useEffect } from 'react';
import { ActivityInput, DifferentiatedResult, ActivityTier, CheckQuestion } from './types';
import { PRESET_SAMPLES } from './data/presets';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { TierCard } from './components/TierCard';
import { TableView } from './components/TableView';
import { QuestionsView } from './components/QuestionsView';
import { ExportModal } from './components/ExportModal';
import { HistoryDrawer } from './components/HistoryDrawer';
import {
  Sparkles,
  LayoutGrid,
  Table as TableIcon,
  HelpCircle,
  Lightbulb,
  AlertCircle,
  CheckCircle2,
  Share2,
  Printer,
  Copy,
  Check,
} from 'lucide-react';

export default function App() {
  const [input, setInput] = useState<ActivityInput>(PRESET_SAMPLES[0].input);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DifferentiatedResult | null>(null);
  const [activeTab, setActiveTab] = useState<'cards' | 'table' | 'questions'>('cards');
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [history, setHistory] = useState<DifferentiatedResult[]>([]);
  const [copySuccess, setCopySuccess] = useState(false);

  // Load history from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('lesson_design_history');
      if (saved) {
        setHistory(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Failed to load history', e);
    }
  }, []);

  // Save history to localStorage
  const saveHistory = (newResult: DifferentiatedResult) => {
    const updated = [newResult, ...history.filter((h) => h.id !== newResult.id)].slice(0, 20);
    setHistory(updated);
    try {
      localStorage.setItem('lesson_design_history', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save history', e);
    }
  };

  const handleResetForm = () => {
    setInput({
      gradeSubject: '',
      learningObjective: '',
      activityDescription: '',
      classCharacteristics: '',
    });
    setError(null);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/transform-activity', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(input),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || '활동 변형을 생성하지 못했습니다.');
      }

      const data = await res.json();

      const newResult: DifferentiatedResult = {
        id: `design-${Date.now()}`,
        createdAt: new Date().toLocaleDateString('ko-KR', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        input: { ...input },
        fixedObjective: data.fixedObjective || input.learningObjective,
        commonSummary: data.commonSummary,
        tiers: data.tiers,
        checkQuestions: data.checkQuestions,
        teachingTips: data.teachingTips || [],
      };

      setResult(newResult);
      saveHistory(newResult);
    } catch (err: any) {
      console.error('Generation error:', err);
      setError(err.message || '오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  // Update Tier Handler (from click-to-edit)
  const handleUpdateTier = (levelKey: 'advanced' | 'standard' | 'support', updatedTier: ActivityTier) => {
    if (!result) return;
    const updatedResult: DifferentiatedResult = {
      ...result,
      tiers: {
        ...result.tiers,
        [levelKey]: updatedTier,
      },
    };
    setResult(updatedResult);
    saveHistory(updatedResult);
  };

  // Update Questions Handler
  const handleUpdateQuestions = (updatedQuestions: {
    advanced: CheckQuestion;
    standard: CheckQuestion;
    support: CheckQuestion;
  }) => {
    if (!result) return;
    const updatedResult: DifferentiatedResult = {
      ...result,
      checkQuestions: updatedQuestions,
    };
    setResult(updatedResult);
    saveHistory(updatedResult);
  };

  const handleDeleteHistoryItem = (id: string) => {
    const updated = history.filter((h) => h.id !== id);
    setHistory(updated);
    try {
      localStorage.setItem('lesson_design_history', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handleClearAllHistory = () => {
    if (window.confirm('저장된 전체 수업 설계 기록을 삭제하시겠습니까?')) {
      setHistory([]);
      localStorage.removeItem('lesson_design_history');
    }
  };

  const handleQuickCopyText = () => {
    if (!result) return;
    const text = `[고정 목표]: ${result.fixedObjective}
    
[1. 상위(심화)]
활동명: ${result.tiers.advanced.title}
산출물: ${result.tiers.advanced.productFormat}

[2. 기본]
활동명: ${result.tiers.standard.title}
산출물: ${result.tiers.standard.productFormat}

[3. 도움(스캐폴딩)]
활동명: ${result.tiers.support.title}
산출물: ${result.tiers.support.productFormat}`;

    navigator.clipboard.writeText(text);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans antialiased">
      {/* Top Header */}
      <Header
        onOpenHistory={() => setIsHistoryOpen(true)}
        historyCount={history.length}
        hasResult={Boolean(result)}
        onOpenExport={() => setIsExportOpen(true)}
      />

      {/* Main Workspace */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto p-4 gap-4 flex flex-col space-y-4">
        {/* Banner Callout - High Density Style */}
        <div className="bg-slate-900 text-white rounded-xl p-4 shadow-xs border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                학습 목표 100% 고정
              </span>
              <span className="text-xs text-slate-400">상위·기본·도움 3단계 스캐폴딩 엔진</span>
            </div>
            <h2 className="text-base sm:text-lg font-bold tracking-tight text-white">
              하나의 활동을 교실 현장에서 즉시 적용 가능한 3단계 정밀 변형으로 확장
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-slate-800/90 px-3 py-1.5 rounded border border-slate-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>교사 설계 엔진 동작 중</span>
            </div>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl p-3.5 flex items-start gap-2.5 text-xs sm:text-sm">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-bold text-red-900">생성 오류</h4>
              <p className="mt-0.5 text-red-700">{error}</p>
            </div>
          </div>
        )}

        {/* Workspace Layout: Grid (Left: Input, Right: Output) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start flex-1">
          {/* Left Column: Input Form */}
          <div className="lg:col-span-4 xl:col-span-3 sticky top-16">
            <InputForm
              input={input}
              onChange={setInput}
              onSubmit={handleSubmit}
              isLoading={isLoading}
              onReset={handleResetForm}
            />
          </div>

          {/* Right Column: Output Display */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-4">
            {/* Loading State */}
            {isLoading && (
              <div className="bg-white rounded-xl border border-slate-200 p-8 text-center space-y-4 shadow-xs">
                <div className="relative w-12 h-12 mx-auto">
                  <div className="absolute inset-0 rounded-full border-3 border-indigo-100 border-t-indigo-600 animate-spin" />
                  <Sparkles className="w-5 h-5 text-indigo-600 absolute inset-0 m-auto animate-pulse" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-base text-slate-800">
                    3단계 활동 변형 자동 정밀 분석 중...
                  </h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    동일 학습목표 검증 → 상위/기본/도움 발판 작성 → 오개념 체크 질문 구성
                  </p>
                </div>
              </div>
            )}

            {/* Empty State */}
            {!isLoading && !result && (
              <div className="bg-white rounded-xl border border-dashed border-slate-300 p-8 text-center space-y-3">
                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-lg flex items-center justify-center mx-auto">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-800 text-base">
                    왼쪽 패널에 활동 정보를 입력하고 변형을 생성하세요
                  </h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    샘플 불러오기를 이용하면 즉시 교과별 3단계 변형 카드를 확인해볼 수 있습니다.
                  </p>
                </div>
              </div>
            )}

            {/* Output Content */}
            {!isLoading && result && (
              <div className="space-y-4">
                {/* Result Header & View Switcher */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 space-y-3">
                  {/* Fixed Objective Banner */}
                  <div className="bg-slate-900 text-white p-3 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400">
                        100% 고정 유지된 핵심 학습 목표
                      </span>
                      <p className="font-bold text-xs sm:text-sm text-slate-100 mt-0.5">
                        "{result.fixedObjective}"
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={handleQuickCopyText}
                        className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded text-xs font-semibold flex items-center gap-1 border border-slate-700 transition-colors"
                      >
                        {copySuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copySuccess ? '복사됨' : '요약 복사'}</span>
                      </button>
                      <button
                        onClick={() => setIsExportOpen(true)}
                        className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-xs font-bold flex items-center gap-1 shadow-xs transition-colors"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>전체 내보내기</span>
                      </button>
                    </div>
                  </div>

                  {/* Advice Summary */}
                  {result.commonSummary && (
                    <p className="text-xs text-slate-700 bg-indigo-50/70 border border-indigo-100 p-2.5 rounded leading-relaxed">
                      💡 <strong>설계 요약:</strong> {result.commonSummary}
                    </p>
                  )}

                  {/* View Switcher Tabs */}
                  <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                    <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                      <button
                        onClick={() => setActiveTab('cards')}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-bold transition-colors ${
                          activeTab === 'cards'
                            ? 'bg-white text-indigo-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <LayoutGrid className="w-3.5 h-3.5 text-indigo-600" />
                        <span>3단계 카드형</span>
                      </button>
                      <button
                        onClick={() => setActiveTab('table')}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-bold transition-colors ${
                          activeTab === 'table'
                            ? 'bg-white text-indigo-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <TableIcon className="w-3.5 h-3.5 text-slate-600" />
                        <span>한눈에 비교표</span>
                      </button>
                      <button
                        onClick={() => setActiveTab('questions')}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-bold transition-colors ${
                          activeTab === 'questions'
                            ? 'bg-white text-indigo-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                        <span>오개념 점검 발문</span>
                      </button>
                    </div>

                    <span className="text-[10px] text-slate-400 hidden sm:inline-block">
                      ※ 카드의 수정 버튼을 눌러 개별 문구를 재편집할 수 있습니다.
                    </span>
                  </div>
                </div>

                {/* Tab Views */}
                {activeTab === 'cards' && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <TierCard
                      tier={result.tiers.advanced}
                      onUpdateTier={(updated) => handleUpdateTier('advanced', updated)}
                    />
                    <TierCard
                      tier={result.tiers.standard}
                      onUpdateTier={(updated) => handleUpdateTier('standard', updated)}
                    />
                    <TierCard
                      tier={result.tiers.support}
                      onUpdateTier={(updated) => handleUpdateTier('support', updated)}
                    />
                  </div>
                )}

                {activeTab === 'table' && <TableView tiers={result.tiers} />}

                {activeTab === 'questions' && (
                  <QuestionsView
                    questions={result.checkQuestions}
                    onUpdateQuestion={handleUpdateQuestions}
                  />
                )}

                {/* Teaching Tips Section */}
                {result.teachingTips && result.teachingTips.length > 0 && (
                  <div className="bg-slate-900 text-slate-200 rounded-xl p-4 space-y-2 border border-slate-800">
                    <div className="flex items-center gap-2 text-indigo-300 font-bold text-xs uppercase tracking-wider">
                      <Lightbulb className="w-4 h-4 text-indigo-400" />
                      <span>맞춤형 교실 운영 및 모둠 구성 팁</span>
                    </div>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {result.teachingTips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-indigo-400 font-bold">•</span>
                          <span className="leading-relaxed">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer Bar - High Density Theme Style */}
      <footer className="px-6 py-2.5 bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-2 text-xs border-t border-slate-800">
        <div className="flex gap-4 items-center">
          <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">System Status</span>
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="text-[10px] text-slate-300">AI 설계 엔진 최적화 완료</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-[10px] text-slate-400">※ 개인정보(학생 실명 등)를 입력하지 않도록 유의하세요.</p>
          <button
            onClick={() => setIsExportOpen(true)}
            className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-[11px] font-bold transition-colors cursor-pointer"
          >
            내보내기 / 인쇄
          </button>
          {result && (
            <button
              onClick={handleQuickCopyText}
              className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 rounded text-[11px] font-bold transition-colors cursor-pointer"
            >
              텍스트 요약
            </button>
          )}
        </div>
      </footer>

      {/* History Drawer Modal */}
      <HistoryDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelectResult={(selected) => {
          setResult(selected);
          setInput(selected.input);
        }}
        onDeleteResult={handleDeleteHistoryItem}
        onClearAll={handleClearAllHistory}
      />

      {/* Export / Print Modal */}
      {isExportOpen && result && (
        <ExportModal result={result} onClose={() => setIsExportOpen(false)} />
      )}
    </div>
  );
}
