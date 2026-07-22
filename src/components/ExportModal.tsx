import React, { useState } from 'react';
import { DifferentiatedResult } from '../types';
import { X, Printer, Copy, Check, Download, FileText } from 'lucide-react';

interface ExportModalProps {
  result: DifferentiatedResult;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ result, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const generateFormattedText = () => {
    return `[수준별 활동 지도안 - 3단계 변형]
학년/교과: ${result.input.gradeSubject || '미지정'}
고정 학습 목표: ${result.fixedObjective}
원래 활동: ${result.input.activityDescription}

========================================
[1. 상위 (심화) 활동]
- 활동명: ${result.tiers.advanced.title}
- 핵심 난이도: ${result.tiers.advanced.difficultySummary}
- 실행 절차:
${result.tiers.advanced.stepByStepGuide.map((s, i) => `  ${i + 1}. ${s}`).join('\n')}
- 산출물: ${result.tiers.advanced.productFormat}
- 손 조작/체험: ${result.tiers.advanced.handsOnElement}
- 점검 발문: "${result.checkQuestions.advanced.questionText}"

========================================
[2. 기본 활동]
- 활동명: ${result.tiers.standard.title}
- 핵심 난이도: ${result.tiers.standard.difficultySummary}
- 실행 절차:
${result.tiers.standard.stepByStepGuide.map((s, i) => `  ${i + 1}. ${s}`).join('\n')}
- 산출물: ${result.tiers.standard.productFormat}
- 손 조작/체험: ${result.tiers.standard.handsOnElement}
- 점검 발문: "${result.checkQuestions.standard.questionText}"

========================================
[3. 도움 (스캐폴딩) 활동]
- 활동명: ${result.tiers.support.title}
- 핵심 난이도: ${result.tiers.support.difficultySummary}
- 실행 절차:
${result.tiers.support.stepByStepGuide.map((s, i) => `  ${i + 1}. ${s}`).join('\n')}
- 산출물: ${result.tiers.support.productFormat}
- 손 조작/체험: ${result.tiers.support.handsOnElement}
- 점검 발문: "${result.checkQuestions.support.questionText}"

========================================
[교실 수업 운영 팁]
${result.teachingTips.map((t, i) => `${i + 1}. ${t}`).join('\n')}
`;
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(generateFormattedText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadTxt = () => {
    const element = document.createElement('a');
    const file = new Blob([generateFormattedText()], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `수준별활동지도안_${result.input.gradeSubject || '수업'}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto print:p-0 print:bg-white print:static">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden print:max-h-none print:shadow-none print:border-none">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white print:hidden">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-base">수준별 활동 내보내기 및 인쇄</h3>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopyText}
              className="inline-flex items-center space-x-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? '복사됨' : '클립보드 복사'}</span>
            </button>
            <button
              onClick={handleDownloadTxt}
              className="inline-flex items-center space-x-1 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium transition-colors"
            >
              <Download className="w-4 h-4 text-amber-400" />
              <span>텍스트 다운로드</span>
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center space-x-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>인쇄하기</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable View Area */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-800 font-sans print:p-0">
          <div className="border-b-2 border-slate-900 pb-4">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
                  수준별 맞춤 수업 활동 카드
                </span>
                <h1 className="text-2xl font-extrabold text-slate-900 mt-1">
                  {result.input.gradeSubject || '초등 수업'} - 3단계 활동 변형안
                </h1>
              </div>
              <span className="text-xs text-slate-400">{result.createdAt}</span>
            </div>

            <div className="mt-3 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs sm:text-sm space-y-1">
              <p>
                <strong className="text-slate-900">학습 목표 (고정): </strong>
                <span className="text-slate-700">{result.fixedObjective}</span>
              </p>
              <p>
                <strong className="text-slate-900">원래 활동: </strong>
                <span className="text-slate-600">{result.input.activityDescription}</span>
              </p>
            </div>
          </div>

          {/* 3 Tier Print Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 print:grid-cols-3">
            {/* Advanced */}
            <div className="border border-indigo-200 p-4 rounded-xl bg-indigo-50/30 space-y-3">
              <span className="text-xs font-bold px-2 py-0.5 bg-indigo-100 text-indigo-800 rounded">
                상위 (심화)
              </span>
              <h3 className="font-bold text-slate-900 text-sm">{result.tiers.advanced.title}</h3>
              <p className="text-xs text-slate-600">{result.tiers.advanced.difficultySummary}</p>
              <div className="text-xs font-semibold text-slate-800">실행 절차:</div>
              <ol className="list-decimal list-inside text-xs space-y-1 text-slate-700">
                {result.tiers.advanced.stepByStepGuide.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
              <p className="text-xs">
                <strong>산출물:</strong> {result.tiers.advanced.productFormat}
              </p>
            </div>

            {/* Standard */}
            <div className="border border-emerald-200 p-4 rounded-xl bg-emerald-50/30 space-y-3">
              <span className="text-xs font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded">
                기본
              </span>
              <h3 className="font-bold text-slate-900 text-sm">{result.tiers.standard.title}</h3>
              <p className="text-xs text-slate-600">{result.tiers.standard.difficultySummary}</p>
              <div className="text-xs font-semibold text-slate-800">실행 절차:</div>
              <ol className="list-decimal list-inside text-xs space-y-1 text-slate-700">
                {result.tiers.standard.stepByStepGuide.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
              <p className="text-xs">
                <strong>산출물:</strong> {result.tiers.standard.productFormat}
              </p>
            </div>

            {/* Support */}
            <div className="border border-amber-200 p-4 rounded-xl bg-amber-50/30 space-y-3">
              <span className="text-xs font-bold px-2 py-0.5 bg-amber-100 text-amber-800 rounded">
                도움 (스캐폴딩)
              </span>
              <h3 className="font-bold text-slate-900 text-sm">{result.tiers.support.title}</h3>
              <p className="text-xs text-slate-600">{result.tiers.support.difficultySummary}</p>
              <div className="text-xs font-semibold text-slate-800">실행 절차:</div>
              <ol className="list-decimal list-inside text-xs space-y-1 text-slate-700">
                {result.tiers.support.stepByStepGuide.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
              <p className="text-xs">
                <strong>산출물:</strong> {result.tiers.support.productFormat}
              </p>
            </div>
          </div>

          {/* Questions */}
          <div className="pt-4 border-t border-slate-200 space-y-2">
            <h3 className="font-bold text-sm text-slate-900">단계별 점검 발문 모음</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="font-bold text-indigo-700">상위: </span>
                <span>"{result.checkQuestions.advanced.questionText}"</span>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="font-bold text-emerald-700">기본: </span>
                <span>"{result.checkQuestions.standard.questionText}"</span>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="font-bold text-amber-700">도움: </span>
                <span>"{result.checkQuestions.support.questionText}"</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
