import React from 'react';
import { DifferentiatedResult } from '../types';
import { X, Trash2, ArrowRight, History, BookOpen } from 'lucide-react';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  history: DifferentiatedResult[];
  onSelectResult: (result: DifferentiatedResult) => void;
  onDeleteResult: (id: string) => void;
  onClearAll: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  history,
  onSelectResult,
  onDeleteResult,
  onClearAll,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm transition-opacity">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between border-l border-slate-200">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center space-x-2">
            <History className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-base">수업 설계 기록 보관함</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto flex-1 space-y-3">
          {history.length === 0 ? (
            <div className="text-center py-16 text-slate-400 space-y-3">
              <BookOpen className="w-10 h-10 mx-auto stroke-1 text-slate-300" />
              <p className="text-xs">보관된 수업 설계 내역이 없습니다.</p>
            </div>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                className="p-3.5 bg-slate-50 hover:bg-slate-100/80 rounded-xl border border-slate-200/80 transition-all flex flex-col justify-between space-y-2 group"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded">
                      {item.input.gradeSubject || '초등 수업'}
                    </span>
                    <span className="text-[10px] text-slate-400 ml-2">{item.createdAt}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteResult(item.id);
                    }}
                    className="text-slate-400 hover:text-red-600 transition-colors p-1"
                    title="삭제"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="font-bold text-xs text-slate-800 line-clamp-1">
                  목표: {item.fixedObjective}
                </p>
                <p className="text-xs text-slate-500 line-clamp-2">
                  원래 활동: {item.input.activityDescription}
                </p>

                <button
                  onClick={() => {
                    onSelectResult(item);
                    onClose();
                  }}
                  className="w-full mt-1 py-1.5 px-3 bg-white hover:bg-emerald-600 hover:text-white text-slate-700 text-xs font-semibold rounded-lg border border-slate-200 hover:border-emerald-600 flex items-center justify-center space-x-1 transition-all"
                >
                  <span>이 변형안 불러오기</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {history.length > 0 && (
          <div className="p-4 border-t border-slate-200 bg-slate-50">
            <button
              onClick={onClearAll}
              className="w-full py-2 text-xs text-red-600 hover:text-red-700 font-medium text-center"
            >
              전체 기록 삭제하기
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
