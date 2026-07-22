import { PresetSample } from '../types';

export const PRESET_SAMPLES: PresetSample[] = [
  {
    id: 'math-fraction',
    label: '초4 수학 - 분수의 크기 비교',
    badge: '수학 / 분수',
    input: {
      gradeSubject: '초등학교 4학년 / 수학',
      learningObjective: '분모가 같은 분수 및 단위분수의 크기를 비교하고 그 이유를 말할 수 있다.',
      activityDescription: '색종이나 띠 종이를 1/2, 1/4, 1/8 크기로 직접 꺾어 접고 오려서 길이를 대어보고 크기를 비교한 뒤, 어느 분수가 더 큰지 모둠원과 이야기하는 활동.',
      classCharacteristics: '상위 20%: 개념 이해가 매우 빨라 종이를 금방 접고 기다리며 지루해함. 하위 30%: 분모가 커지면 분수가 더 커진다고 생각하는 오개념이 있고, 눈금 읽기나 글 읽기 발판 지원이 필요함. 손으로 직접 만지고 맞추는 구체물 활동에 높은 흥미를 보임.',
    },
  },
  {
    id: 'korean-review',
    label: '초4 국어 - 독서 감상문 쓰기',
    badge: '국어 / 읽기·쓰기',
    input: {
      gradeSubject: '초등학교 4학년 / 국어',
      learningObjective: '인물의 처지와 마음을 생각하며 간단한 독서 감상문을 작성할 수 있다.',
      activityDescription: '동화책을 읽고 인상 깊은 장면을 골라 인물의 마음을 떠올린 후, 나의 느낌을 담은 감상문 3~4문장을 짝과 공유하는 활동.',
      classCharacteristics: '상위 20%: 글쓰기 속도가 빠르고 인물의 심리 변화까지 깊이 파악함. 하위 30%: 문장 구성에 부담을 느끼며 긴 글 읽기에 어려움을 겪음. 문장 완성 틀(빈칸 채우기)이나 그림 낱말 카드가 필요함.',
    },
  },
  {
    id: 'science-plant',
    label: '초4 과학 - 식물의 한살이 관찰',
    badge: '과학 / 생명',
    input: {
      gradeSubject: '초등학교 4학년 / 과학',
      learningObjective: '강낭콩이 자라는 과정을 관찰하고 씨앗에서 열매까지의 한살이 단계를 순서대로 설명할 수 있다.',
      activityDescription: '관찰 일지와 강낭콩 성장 사진 카드를 나열하여 씨앗, 싹, 잎, 꽃, 열매 단계를 순서대로 맞추고 관찰 특징을 적는 활동.',
      classCharacteristics: '상위 20%: 식물의 조건(햇빛, 물)에 따른 변인 통제 질문까지 궁금해함. 하위 30%: 사진 순서 배치 시 잎과 꽃의 순서를 헷갈려하며 단어 카드를 손으로 직접 붙여보는 발판 활동이 필요함.',
    },
  },
  {
    id: 'social-map',
    label: '초3~4 사회 - 우리 고장의 지도 그리기',
    badge: '사회 / 지리',
    input: {
      gradeSubject: '초등학교 3~4학년 / 사회',
      learningObjective: '기호와 범례를 활용하여 우리 고장의 주요 장소를 지도에 나타낼 수 있다.',
      activityDescription: '우리 고장의 지도 스케치 위에 관공서, 학교, 병원 등 주요 장소 스티커를 붙이고 나만의 안내 지도를 완성하는 활동.',
      classCharacteristics: '상위 20%: 방위표와 축척 개념을 스스로 도입하려 함. 하위 30%: 방위 개념이 헷갈리고 복잡한 지도 기호 읽기에 부담을 느껴 직관적인 픽토그램 보조 카드가 필요함.',
    },
  },
];
