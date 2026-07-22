import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API client on the server side
  const apiKey = process.env.GEMINI_API_KEY || '';
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', hasApiKey: Boolean(apiKey) });
  });

  // Transformation Endpoint
  app.post('/api/transform-activity', async (req, res) => {
    try {
      const { gradeSubject, learningObjective, activityDescription, classCharacteristics } = req.body;

      if (!learningObjective || !activityDescription) {
        return res.status(400).json({ error: '학습 목표와 원래 활동 설명은 필수 입력 사항입니다.' });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.status(500).json({ error: 'GEMINI_API_KEY가 설정되지 않았습니다. AI Studio Secrets 설정을 확인해주세요.' });
      }

      const systemInstruction = `
당신은 대한민국 초·중등 교육과정 및 수준별 맞춤형 수업(Differentiated Instruction) 설계 전문가입니다.
교사가 제시한 [원래 활동 설명], [학년·교과], [학습 목표], [우리 반 상·하위 특성]을 바탕으로 활동을 상위(심화), 기본, 도움(스캐폴딩) 3단계로 변형하십시오.

[핵심 유의사항 - 목표 고정 법칙]
1. 모든 3단계(상위/기본/도움) 활동의 [학습 목표]는 **반드시 100% 원본 학습 목표를 동일하게 유지**해야 합니다. 난이도를 조절한다고 해서 하위 수준의 목표를 낮추거나 다른 성취기준으로 변경하면 안 됩니다.
2. 난이도 조절은 "목표"가 아닌 "스캐폴딩(발판) 수준", "조작 도구 및 시각적 지원", "사고의 심도(응용/규칙 발견 vs 구체물 조작)", "산출물의 표현 형태"를 조정함으로써 달성하십시오.
3. 특히 초등학교 4학년 등 학습자 페르소나에 맞게 "손으로 직접 만지고 조작하는 구체물/체험 요소"와 "읽기 부담 완화 발판"을 도움 단계에 반드시 포함하십시오.
4. 오개념(Misconception)을 효과적으로 방지하고 교사가 즉시 수업 시간에 던질 수 있는 단계별 점검 질문(교사 발문, 예상 학생 답변, 후속 피드백)을 포함하십시오.
`;

      const userPrompt = `
[수업 설계 요청 정보]
- 학년 및 교과: ${gradeSubject || '초등학교 4학년 / 미정'}
- 핵심 학습 목표: ${learningObjective}
- 원래 활동 설명: ${activityDescription}
- 우리 반 학습자 특성: ${classCharacteristics || '상위 20%는 빠른 완결 후 심심해함 / 하위 30%는 읽기 및 개념 적용 발판 필요, 손 조작 활동 선호'}

위 활동을 상위(심화), 기본, 도움(스캐폴딩) 3단계로 완벽하게 변형하여 정교한 JSON으로 반환해주세요.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: userPrompt,
        config: {
          systemInstruction,
          temperature: 0.7,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              fixedObjective: { type: Type.STRING, description: '고정된 학습 목표' },
              commonSummary: { type: Type.STRING, description: '변형 전체 방향 및 핵심 조언 요약' },
              tiers: {
                type: Type.OBJECT,
                properties: {
                  advanced: {
                    type: Type.OBJECT,
                    properties: {
                      levelName: { type: Type.STRING },
                      title: { type: Type.STRING, description: '상위 심화 활동 제목' },
                      difficultySummary: { type: Type.STRING, description: '상위 심화 난이도 조정 핵심 포인트' },
                      scaffoldingRules: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                        description: '상위 학생을 위한 도전자 및 자기주도 규칙',
                      },
                      stepByStepGuide: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                        description: '상위 3~4단계 실행 절차',
                      },
                      productFormat: { type: Type.STRING, description: '산출물 형태' },
                      handsOnElement: { type: Type.STRING, description: '조작 및 확장 활동 요소' },
                      teacherRole: { type: Type.STRING, description: '교사의 순회 지도/촉진 역할' },
                    },
                    required: ['levelName', 'title', 'difficultySummary', 'scaffoldingRules', 'stepByStepGuide', 'productFormat', 'handsOnElement', 'teacherRole'],
                  },
                  standard: {
                    type: Type.OBJECT,
                    properties: {
                      levelName: { type: Type.STRING },
                      title: { type: Type.STRING, description: '기본 활동 제목' },
                      difficultySummary: { type: Type.STRING, description: '기본 난이도 포인트' },
                      scaffoldingRules: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                        description: '표준 스캐폴딩 규칙',
                      },
                      stepByStepGuide: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                        description: '기본 3~4단계 실행 절차',
                      },
                      productFormat: { type: Type.STRING, description: '산출물 형태' },
                      handsOnElement: { type: Type.STRING, description: '조작 및 실습 요소' },
                      teacherRole: { type: Type.STRING, description: '교사 역할' },
                    },
                    required: ['levelName', 'title', 'difficultySummary', 'scaffoldingRules', 'stepByStepGuide', 'productFormat', 'handsOnElement', 'teacherRole'],
                  },
                  support: {
                    type: Type.OBJECT,
                    properties: {
                      levelName: { type: Type.STRING },
                      title: { type: Type.STRING, description: '도움(스캐폴딩) 활동 제목' },
                      difficultySummary: { type: Type.STRING, description: '도움 단계 발판 마련 포인트' },
                      scaffoldingRules: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                        description: '읽기/개념 발판, 힌트 카드, 체크리스트 규칙',
                      },
                      stepByStepGuide: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                        description: '도움 3~4단계 세분화 실행 절차',
                      },
                      productFormat: { type: Type.STRING, description: '구체물, 빈칸채우기 등 부담 완화 산출물' },
                      handsOnElement: { type: Type.STRING, description: '손으로 다루는 구체물 조작 요소' },
                      teacherRole: { type: Type.STRING, description: '교사의 미착수 방지 및 집속적 피드백 역할' },
                    },
                    required: ['levelName', 'title', 'difficultySummary', 'scaffoldingRules', 'stepByStepGuide', 'productFormat', 'handsOnElement', 'teacherRole'],
                  },
                },
                required: ['advanced', 'standard', 'support'],
              },
              checkQuestions: {
                type: Type.OBJECT,
                properties: {
                  advanced: {
                    type: Type.OBJECT,
                    properties: {
                      targetMisconception: { type: Type.STRING, description: '상위 학생이 일으킬 수 있는 심화 오개념 또는 착각' },
                      questionText: { type: Type.STRING, description: '교사의 심화 발문' },
                      expectedAnswer: { type: Type.STRING, description: '바람직한 학생 답변' },
                      followUpGuide: { type: Type.STRING, description: '추가 탐구 안내 피드백' },
                    },
                    required: ['targetMisconception', 'questionText', 'expectedAnswer', 'followUpGuide'],
                  },
                  standard: {
                    type: Type.OBJECT,
                    properties: {
                      targetMisconception: { type: Type.STRING, description: '기본 개념 오개념' },
                      questionText: { type: Type.STRING, description: '기본 교사 발문' },
                      expectedAnswer: { type: Type.STRING, description: '예상 답변' },
                      followUpGuide: { type: Type.STRING, description: '피드백 가이드' },
                    },
                    required: ['targetMisconception', 'questionText', 'expectedAnswer', 'followUpGuide'],
                  },
                  support: {
                    type: Type.OBJECT,
                    properties: {
                      targetMisconception: { type: Type.STRING, description: '하위 학생의 흔한 오개념' },
                      questionText: { type: Type.STRING, description: '구체물 활용 쉬운 교사 발문' },
                      expectedAnswer: { type: Type.STRING, description: '예상 답변' },
                      followUpGuide: { type: Type.STRING, description: '직관적 발판 피드백' },
                    },
                    required: ['targetMisconception', 'questionText', 'expectedAnswer', 'followUpGuide'],
                  },
                },
                required: ['advanced', 'standard', 'support'],
              },
              teachingTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '수업 운영 팁 및 교실 유의사항 3가지',
              },
            },
            required: ['fixedObjective', 'commonSummary', 'tiers', 'checkQuestions', 'teachingTips'],
          },
        },
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error('Gemini API 응답이 비어있습니다.');
      }

      const parsedData = JSON.parse(responseText);

      // Enhance with level keys and colors
      parsedData.tiers.advanced.levelKey = 'advanced';
      parsedData.tiers.advanced.levelName = parsedData.tiers.advanced.levelName || '상위 (심화)';
      parsedData.tiers.advanced.badgeColor = 'indigo';

      parsedData.tiers.standard.levelKey = 'standard';
      parsedData.tiers.standard.levelName = parsedData.tiers.standard.levelName || '기본';
      parsedData.tiers.standard.badgeColor = 'emerald';

      parsedData.tiers.support.levelKey = 'support';
      parsedData.tiers.support.levelName = parsedData.tiers.support.levelName || '도움 (발판)';
      parsedData.tiers.support.badgeColor = 'amber';

      parsedData.checkQuestions.advanced.levelKey = 'advanced';
      parsedData.checkQuestions.advanced.levelName = '상위 (심화)';
      parsedData.checkQuestions.standard.levelKey = 'standard';
      parsedData.checkQuestions.standard.levelName = '기본';
      parsedData.checkQuestions.support.levelKey = 'support';
      parsedData.checkQuestions.support.levelName = '도움 (발판)';

      res.json(parsedData);
    } catch (error: any) {
      console.error('Transform activity error:', error);
      res.status(500).json({
        error: error.message || '수업 활동 3단계 변형 생성 중 오류가 발생했습니다.',
      });
    }
  });

  // Serve static files in production or Vite dev middleware in development
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
