import React from 'react';
import { ActivityTier } from '../types';

interface TableViewProps {
  tiers: {
    advanced: ActivityTier;
    standard: ActivityTier;
    support: ActivityTier;
  };
}

export const TableView: React.FC<TableViewProps> = ({ tiers }) => {
  const tierList = [tiers.advanced, tiers.standard, tiers.support];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-x-auto">
      <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[640px]">
        <thead>
          <tr className="bg-slate-900 text-white">
            <th className="p-3.5 border-b border-slate-800 font-bold w-1/5">구분 항목</th>
            <th className="p-3.5 border-b border-slate-800 font-bold w-4/15 bg-indigo-950/60 text-indigo-200">
              상위 (심화)
            </th>
            <th className="p-3.5 border-b border-slate-800 font-bold w-4/15 bg-emerald-950/60 text-emerald-200">
              기본
            </th>
            <th className="p-3.5 border-b border-slate-800 font-bold w-4/15 bg-amber-950/60 text-amber-200">
              도움 (스캐폴딩)
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 text-slate-700">
          {/* 활동 제목 */}
          <tr>
            <td className="p-3.5 font-bold bg-slate-50 text-slate-800">활동 제목</td>
            {tierList.map((t, idx) => (
              <td key={idx} className="p-3.5 font-bold text-slate-900">
                {t.title}
              </td>
            ))}
          </tr>

          {/* 난이도 포인트 */}
          <tr>
            <td className="p-3.5 font-bold bg-slate-50 text-slate-800">난이도 포인트</td>
            {tierList.map((t, idx) => (
              <td key={idx} className="p-3.5 leading-relaxed text-slate-600">
                {t.difficultySummary}
              </td>
            ))}
          </tr>

          {/* 실행 절차 */}
          <tr>
            <td className="p-3.5 font-bold bg-slate-50 text-slate-800">단계별 실행 절차</td>
            {tierList.map((t, idx) => (
              <td key={idx} className="p-3.5">
                <ol className="list-decimal list-inside space-y-1 text-slate-700">
                  {t.stepByStepGuide.map((step, sIdx) => (
                    <li key={sIdx}>{step}</li>
                  ))}
                </ol>
              </td>
            ))}
          </tr>

          {/* 발판 및 지원 */}
          <tr>
            <td className="p-3.5 font-bold bg-slate-50 text-slate-800">지원 및 스캐폴딩</td>
            {tierList.map((t, idx) => (
              <td key={idx} className="p-3.5">
                <ul className="list-disc list-inside space-y-1 text-slate-600">
                  {t.scaffoldingRules.map((rule, rIdx) => (
                    <li key={rIdx}>{rule}</li>
                  ))}
                </ul>
              </td>
            ))}
          </tr>

          {/* 학생 산출물 */}
          <tr>
            <td className="p-3.5 font-bold bg-slate-50 text-slate-800">학생 산출물</td>
            {tierList.map((t, idx) => (
              <td key={idx} className="p-3.5 text-slate-800 font-medium">
                {t.productFormat}
              </td>
            ))}
          </tr>

          {/* 손 조작 / 체험 요소 */}
          <tr>
            <td className="p-3.5 font-bold bg-slate-50 text-slate-800">구체물 / 조작 요소</td>
            {tierList.map((t, idx) => (
              <td key={idx} className="p-3.5 text-slate-700">
                {t.handsOnElement}
              </td>
            ))}
          </tr>

          {/* 교사 순회 역할 */}
          <tr>
            <td className="p-3.5 font-bold bg-slate-50 text-slate-800">교사 순회 지도</td>
            {tierList.map((t, idx) => (
              <td key={idx} className="p-3.5 text-slate-600">
                {t.teacherRole}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
};
