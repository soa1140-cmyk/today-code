import React, { useState } from 'react';
import { ActivityTier } from '../types';
import {
  TrendingUp,
  Layers,
  CheckCircle2,
  Package,
  HandMetal,
  UserCheck,
  Edit2,
  Check,
} from 'lucide-react';

interface TierCardProps {
  tier: ActivityTier;
  onUpdateTier: (updatedTier: ActivityTier) => void;
}

export const TierCard: React.FC<TierCardProps> = ({ tier, onUpdateTier }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(tier.title);
  const [editedDifficulty, setEditedDifficulty] = useState(tier.difficultySummary);
  const [editedProduct, setEditedProduct] = useState(tier.productFormat);
  const [editedHandsOn, setEditedHandsOn] = useState(tier.handsOnElement);
  const [editedTeacherRole, setEditedTeacherRole] = useState(tier.teacherRole);
  const [editedSteps, setEditedSteps] = useState(tier.stepByStepGuide.join('\n'));
  const [editedScaffolding, setEditedScaffolding] = useState(tier.scaffoldingRules.join('\n'));

  const getThemeConfig = (levelKey: 'advanced' | 'standard' | 'support') => {
    switch (levelKey) {
      case 'advanced':
        return {
          containerClass: 'bg-indigo-50/80 border-indigo-100',
          headerBg: 'bg-indigo-600',
          headerTitle: '상위: 심화 (Challenge)',
          mainBoxClass: 'bg-white border-indigo-100',
          titleClass: 'text-indigo-900',
          accentBoxClass: 'bg-white/80 border-indigo-100',
          accentLabelClass: 'text-indigo-700',
          bottomBoxClass: 'bg-indigo-100/60 text-indigo-950 border-indigo-600',
          bulletClass: 'bg-indigo-100 text-indigo-700',
          indicatorDot: 'bg-white animate-pulse',
        };
      case 'standard':
        return {
          containerClass: 'bg-white border-slate-200',
          headerBg: 'bg-slate-800',
          headerTitle: '기본: 표준 (Standard)',
          mainBoxClass: 'bg-slate-50 border-slate-100',
          titleClass: 'text-slate-900',
          accentBoxClass: 'bg-slate-50 border-slate-100',
          accentLabelClass: 'text-slate-600',
          bottomBoxClass: 'bg-slate-100 text-slate-800 border-slate-400',
          bulletClass: 'bg-slate-200 text-slate-800',
          indicatorDot: 'bg-slate-400',
        };
      case 'support':
      default:
        return {
          containerClass: 'bg-amber-50/80 border-amber-100',
          headerBg: 'bg-amber-500',
          headerTitle: '도움: 스캐폴딩 (Support)',
          mainBoxClass: 'bg-white border-amber-100',
          titleClass: 'text-amber-900',
          accentBoxClass: 'bg-white/80 border-amber-100',
          accentLabelClass: 'text-amber-700',
          bottomBoxClass: 'bg-amber-100/60 text-amber-950 border-amber-500',
          bulletClass: 'bg-amber-100 text-amber-800',
          indicatorDot: 'bg-amber-200',
        };
    }
  };

  const theme = getThemeConfig(tier.levelKey);

  const handleSave = () => {
    onUpdateTier({
      ...tier,
      title: editedTitle,
      difficultySummary: editedDifficulty,
      productFormat: editedProduct,
      handsOnElement: editedHandsOn,
      teacherRole: editedTeacherRole,
      stepByStepGuide: editedSteps.split('\n').filter((s) => s.trim() !== ''),
      scaffoldingRules: editedScaffolding.split('\n').filter((s) => s.trim() !== ''),
    });
    setIsEditing(false);
  };

  return (
    <div className={`flex flex-col border rounded-xl overflow-hidden shadow-xs ${theme.containerClass} h-full`}>
      {/* Top Header Bar */}
      <div className={`${theme.headerBg} px-4 py-2 flex justify-between items-center text-white`}>
        <span className="font-bold text-xs uppercase tracking-wider">
          {theme.headerTitle}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
            className="p-1 hover:bg-white/20 rounded text-white transition-colors cursor-pointer"
            title={isEditing ? '저장' : '수정'}
          >
            {isEditing ? <Check className="w-3.5 h-3.5" /> : <Edit2 className="w-3.5 h-3.5" />}
          </button>
          <div className={`w-2 h-2 rounded-full ${theme.indicatorDot}`} />
        </div>
      </div>

      {/* Main Content Body */}
      <div className="p-4 flex-1 flex flex-col gap-3">
        {/* Activity Main Box */}
        <div className={`p-3 rounded border flex-1 ${theme.mainBoxClass}`}>
          {isEditing ? (
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="w-full text-sm font-bold bg-white border border-slate-300 rounded px-2 py-1 mb-2"
            />
          ) : (
            <h3 className={`text-sm font-bold ${theme.titleClass} mb-2`}>
              활동: {tier.title}
            </h3>
          )}

          {/* Step-by-step guide */}
          {isEditing ? (
            <textarea
              rows={4}
              value={editedSteps}
              onChange={(e) => setEditedSteps(e.target.value)}
              placeholder="줄바꿈으로 실행 단계를 구분하세요"
              className="w-full text-xs bg-white border border-slate-300 rounded p-1.5"
            />
          ) : (
            <ol className="space-y-1.5">
              {tier.stepByStepGuide.map((step, idx) => (
                <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-700">
                  <span
                    className={`font-bold rounded-full w-4 h-4 flex items-center justify-center text-[10px] shrink-0 mt-0.5 ${theme.bulletClass}`}
                  >
                    {idx + 1}
                  </span>
                  <span className="leading-snug">{step}</span>
                </li>
              ))}
            </ol>
          )}
        </div>

        {/* Accent / Scaffolding Point */}
        <div className={`p-3 rounded border ${theme.accentBoxClass}`}>
          <h4 className={`text-[10px] font-bold ${theme.accentLabelClass} uppercase mb-1 flex items-center gap-1`}>
            <TrendingUp className="w-3 h-3" />
            <span>난이도 & 핵심 포인트</span>
          </h4>
          {isEditing ? (
            <textarea
              rows={2}
              value={editedDifficulty}
              onChange={(e) => setEditedDifficulty(e.target.value)}
              className="w-full text-xs bg-white border border-slate-300 rounded p-1"
            />
          ) : (
            <p className="text-xs text-slate-600 leading-relaxed">{tier.difficultySummary}</p>
          )}

          {/* Scaffolding items */}
          <div className="mt-2 pt-2 border-t border-slate-200/60">
            <h4 className={`text-[10px] font-bold ${theme.accentLabelClass} uppercase mb-1 flex items-center gap-1`}>
              <Layers className="w-3 h-3" />
              <span>지원 발판 (Scaffolding Rules)</span>
            </h4>
            {isEditing ? (
              <textarea
                rows={2}
                value={editedScaffolding}
                onChange={(e) => setEditedScaffolding(e.target.value)}
                className="w-full text-xs bg-white border border-slate-300 rounded p-1"
              />
            ) : (
              <ul className="space-y-1">
                {tier.scaffoldingRules.map((rule, idx) => (
                  <li key={idx} className="text-xs text-slate-600 flex items-start gap-1">
                    <span className="text-slate-400 font-bold">•</span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Bottom Details Box */}
        <div className="mt-auto space-y-2">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            운영 & 산출물
          </p>
          <div className={`p-2 rounded text-[11px] border-l-2 ${theme.bottomBoxClass} space-y-1`}>
            <div className="flex items-start gap-1">
              <Package className="w-3 h-3 shrink-0 mt-0.5" />
              <span className="font-semibold">산출물: </span>
              <span className="font-normal">{tier.productFormat}</span>
            </div>
            <div className="flex items-start gap-1">
              <HandMetal className="w-3 h-3 shrink-0 mt-0.5" />
              <span className="font-semibold">손 조작: </span>
              <span className="font-normal">{tier.handsOnElement}</span>
            </div>
            <div className="flex items-start gap-1">
              <UserCheck className="w-3 h-3 shrink-0 mt-0.5" />
              <span className="font-semibold">교사 역할: </span>
              <span className="font-normal">{tier.teacherRole}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

