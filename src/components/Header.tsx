import React from 'react';
import { BookOpen, History, Printer } from 'lucide-react';

interface HeaderProps {
  onOpenHistory: () => void;
  historyCount: number;
  hasResult: boolean;
  onOpenExport: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenHistory,
  historyCount,
  hasResult,
  onOpenExport,
}) => {
  return (
    <header className="flex items-center justify-between px-4 sm:px-6 py-3 bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded flex items-center justify-center text-white font-bold text-sm shadow-xs shrink-0">
          <BookOpen className="w-4 h-4 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base sm:text-lg font-bold leading-tight uppercase tracking-tight text-indigo-900">
              수준별 활동 변형기
            </h1>
            <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 py-0.5 rounded border border-indigo-200 uppercase tracking-wider hidden sm:inline-block">
              High Density Edition
            </span>
          </div>
          <p className="text-xs text-slate-500 hidden sm:block">
            하나의 활동을 상위·기본·도움 3단계로 정밀 변형합니다.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onOpenHistory}
          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-semibold rounded border border-slate-200 transition-colors flex items-center gap-1.5"
        >
          <History className="w-3.5 h-3.5 text-slate-600" />
          <span>기록 보관함</span>
          {historyCount > 0 && (
            <span className="ml-0.5 px-1.5 py-0.2 bg-indigo-600 text-white font-bold text-[10px] rounded-full">
              {historyCount}
            </span>
          )}
        </button>

        {hasResult && (
          <button
            onClick={onOpenExport}
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold rounded shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5 text-white" />
            <span>내보내기 / 인쇄</span>
          </button>
        )}
      </div>
    </header>
  );
};

