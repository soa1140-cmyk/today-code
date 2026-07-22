import React, { useState } from 'react';
import { CheckQuestion } from '../types';
import { HelpCircle, AlertTriangle, MessageSquare, CheckCircle, Lightbulb, Edit2, Check } from 'lucide-react';

interface QuestionsViewProps {
  questions: {
    advanced: CheckQuestion;
    standard: CheckQuestion;
    support: CheckQuestion;
  };
  onUpdateQuestion: (updatedQuestions: {
    advanced: CheckQuestion;
    standard: CheckQuestion;
    support: CheckQuestion;
  }) => void;
}

export const QuestionsView: React.FC<QuestionsViewProps> = ({ questions, onUpdateQuestion }) => {
  const [editingKey, setEditingKey] = useState<'advanced' | 'standard' | 'support' | null>(null);
  const [editedQ, setEditedQ] = useState<CheckQuestion | null>(null);

  const list = [
    { key: 'advanced' as const, data: questions.advanced, badge: '상위 (심화)', color: 'border-indigo-200 bg-indigo-50/50 text-indigo-700' },
    { key: 'standard' as const, data: questions.standard, badge: '기본', color: 'border-emerald-200 bg-emerald-50/50 text-emerald-700' },
    { key: 'support' as const, data: questions.support, badge: '도움 (스캐폴딩)', color: 'border-amber-200 bg-amber-50/50 text-amber-700' },
  ];

  const handleStartEdit = (key: 'advanced' | 'standard' | 'support') => {
    setEditingKey(key);
    setEditedQ({ ...questions[key] });
  };

  const handleSaveEdit = (key: 'advanced' | 'standard' | 'support') => {
    if (editedQ) {
      onUpdateQuestion({
        ...questions,
        [key]: editedQ,
      });
    }
    setEditingKey(null);
    setEditedQ(null);
  };

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start space-x-3 text-xs sm:text-sm text-amber-900">
        <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <h4 className="font-bold">단계별 오개념 점검 발문 활용 안내</h4>
          <p className="text-amber-800 text-xs mt-0.5 leading-relaxed">
            수업 순회 지도 중 학생 수준에 맞춰 질문을 던져보세요. 단순 정답 체크를 넘어 학생의 오개념을 포착하고 올바른 개념적 발판을 제공할 수 있습니다.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {list.map(({ key, data, badge, color }) => {
          const isEd = editingKey === key;
          const currentData = isEd && editedQ ? editedQ : data;

          return (
            <div
              key={key}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${color}`}>
                    {badge}
                  </span>
                  <button
                    onClick={() => (isEd ? handleSaveEdit(key) : handleStartEdit(key))}
                    className="p-1 text-slate-400 hover:text-slate-800 rounded transition-colors"
                  >
                    {isEd ? <Check className="w-4 h-4 text-emerald-600" /> : <Edit2 className="w-4 h-4" />}
                  </button>
                </div>

                {/* 점검할 오개념 */}
                <div className="bg-red-50/80 border border-red-100 p-2.5 rounded-xl">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-red-800 mb-1">
                    <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                    <span>점검할 예상 오개념</span>
                  </div>
                  {isEd ? (
                    <input
                      type="text"
                      value={currentData.targetMisconception}
                      onChange={(e) => setEditedQ({ ...currentData, targetMisconception: e.target.value })}
                      className="w-full text-xs p-1 border rounded"
                    />
                  ) : (
                    <p className="text-xs text-red-900 leading-snug">{currentData.targetMisconception}</p>
                  )}
                </div>

                {/* 교사 발문 */}
                <div>
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-800 mb-1">
                    <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                    <span>추천 교사 발문</span>
                  </div>
                  {isEd ? (
                    <textarea
                      rows={2}
                      value={currentData.questionText}
                      onChange={(e) => setEditedQ({ ...currentData, questionText: e.target.value })}
                      className="w-full text-xs p-1 border rounded"
                    />
                  ) : (
                    <p className="text-xs font-semibold text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-100 italic">
                      "{currentData.questionText}"
                    </p>
                  )}
                </div>

                {/* 바람직한 학생 답변 */}
                <div>
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-800 mb-1">
                    <CheckCircle className="w-3.5 h-3.5 text-indigo-600" />
                    <span>바람직한 학생 답변 예시</span>
                  </div>
                  {isEd ? (
                    <textarea
                      rows={2}
                      value={currentData.expectedAnswer}
                      onChange={(e) => setEditedQ({ ...currentData, expectedAnswer: e.target.value })}
                      className="w-full text-xs p-1 border rounded"
                    />
                  ) : (
                    <p className="text-xs text-slate-600 leading-relaxed">{currentData.expectedAnswer}</p>
                  )}
                </div>
              </div>

              {/* 후속 피드백 가이드 */}
              <div className="pt-3 border-t border-slate-100">
                <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-700 mb-1">
                  <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
                  <span>오답 시 후속 피드백</span>
                </div>
                {isEd ? (
                  <textarea
                    rows={2}
                    value={currentData.followUpGuide}
                    onChange={(e) => setEditedQ({ ...currentData, followUpGuide: e.target.value })}
                    className="w-full text-xs p-1 border rounded"
                  />
                ) : (
                  <p className="text-xs text-slate-600 leading-relaxed bg-amber-50/50 p-2 rounded-lg">
                    {currentData.followUpGuide}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
