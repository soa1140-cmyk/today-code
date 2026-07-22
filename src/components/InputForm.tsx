import React from 'react';
import { ActivityInput } from '../types';
import { PRESET_SAMPLES } from '../data/presets';
import { Sparkles, RefreshCw, Lightbulb, Target } from 'lucide-react';

interface InputFormProps {
  input: ActivityInput;
  onChange: (input: ActivityInput) => void;
  onSubmit: () => void;
  isLoading: boolean;
  onReset: () => void;
}

export const InputForm: React.FC<InputFormProps> = ({
  input,
  onChange,
  onSubmit,
  isLoading,
  onReset,
}) => {
  const handlePresetSelect = (presetId: string) => {
    const found = PRESET_SAMPLES.find((p) => p.id === presetId);
    if (found) {
      onChange({ ...found.input });
    }
  };

  const isFormValid = input.learningObjective.trim() !== '' && input.activityDescription.trim() !== '';

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex flex-col gap-3">
      {/* Header & Quick Presets */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            설계 데이터 입력
          </h2>
          <button
            type="button"
            onClick={onReset}
            className="text-[11px] text-slate-400 hover:text-slate-600 flex items-center gap-1 transition-colors font-medium"
          >
            <RefreshCw className="w-3 h-3" />
            <span>초기화</span>
          </button>
        </div>

        {/* Sample Presets Pill Bar */}
        <div className="bg-slate-50 p-2.5 rounded border border-slate-200/80 mb-1">
          <div className="flex items-center gap-1 text-[11px] text-slate-500 font-semibold mb-1.5 uppercase tracking-wider">
            <Lightbulb className="w-3 h-3 text-indigo-600" />
            <span>샘플 불러오기:</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {PRESET_SAMPLES.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetSelect(preset.id)}
                className="text-[11px] px-2 py-0.5 bg-white hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-300 text-slate-700 rounded border border-slate-200 transition-colors font-medium text-left"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (isFormValid && !isLoading) onSubmit();
        }}
        className="flex flex-col gap-3"
      >
        {/* 학년 / 교과 */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            학년 / 교과
          </label>
          <input
            type="text"
            value={input.gradeSubject}
            onChange={(e) => onChange({ ...input, gradeSubject: e.target.value })}
            placeholder="예: 초등 4학년 / 사회"
            className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs sm:text-sm focus:ring-1 focus:ring-indigo-500 outline-none text-slate-900 placeholder-slate-400"
          />
        </div>

        {/* 학습 목표 */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-semibold text-slate-700 flex items-center gap-1">
              <span>학습 목표</span>
              <span className="text-red-500 font-bold">*</span>
            </label>
            <span className="text-[10px] text-indigo-600 font-bold uppercase">
              (100% 고정 유지)
            </span>
          </div>
          <textarea
            required
            rows={2}
            value={input.learningObjective}
            onChange={(e) => onChange({ ...input, learningObjective: e.target.value })}
            placeholder="지도에서 기호를 찾고 그 의미를 해석하여 우리 지역의 특징을 설명할 수 있다."
            className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs sm:text-sm focus:ring-1 focus:ring-indigo-500 outline-none resize-none text-slate-900 placeholder-slate-400"
          />
        </div>

        {/* 원래 활동 설명 */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
            <span>원래 활동 설명</span>
            <span className="text-red-500 font-bold">*</span>
          </label>
          <textarea
            required
            rows={3}
            value={input.activityDescription}
            onChange={(e) => onChange({ ...input, activityDescription: e.target.value })}
            placeholder="지도를 보며 주요 시설물(시청, 공원 등)을 찾아 기호를 따라 그리고 그 명칭을 적어본다."
            className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs sm:text-sm focus:ring-1 focus:ring-indigo-500 outline-none resize-none text-slate-900 placeholder-slate-400"
          />
        </div>

        {/* 우리 반 학습자 특성 */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            우리 반 학습자 특성
          </label>
          <textarea
            rows={3}
            value={input.classCharacteristics}
            onChange={(e) => onChange({ ...input, classCharacteristics: e.target.value })}
            placeholder="상위 20%: 공간 지각력이 뛰어나고 빨리 끝냄. 하위 30%: 읽기 발판 및 구체적 지시가 필요함."
            className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded text-xs sm:text-sm focus:ring-1 focus:ring-indigo-500 outline-none resize-none text-slate-900 placeholder-slate-400"
          />
          <p className="mt-1 text-[10px] text-slate-400">
            ※ 개인정보(학생 실명 등)를 입력하지 않도록 유의하세요.
          </p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!isFormValid || isLoading}
          className={`w-full py-2 px-4 rounded text-xs sm:text-sm font-semibold text-white flex items-center justify-center gap-1.5 transition-colors shadow-xs ${
            isFormValid && !isLoading
              ? 'bg-indigo-600 hover:bg-indigo-700 cursor-pointer'
              : 'bg-slate-300 cursor-not-allowed'
          }`}
        >
          {isLoading ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-white" />
              <span>3단계 변형 생성 중...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
              <span>3단계 변형 생성하기</span>
            </>
          )}
        </button>
      </form>
    </section>
  );
};

