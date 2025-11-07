// ============================================
// 퀴즈 문항 데이터
// ============================================

const quizQuestions = [
  {
    id: 0,
    question: "오늘 기분은?",
    options: [
      "자신감 넘치는 하루",
      "균형잡힌 평온함",
      "열정이 넘치는 하루",
      "평온하고 차분함"
    ]
  },
  {
    id: 1,
    question: "지금 필요한 에너지는?",
    options: [
      "용기와 추진력",
      "사랑과 따뜻함",
      "안정과 평화",
      "통찰과 지혜"
    ]
  },
  {
    id: 2,
    question: "선호하는 액세서리 스타일은?",
    options: [
      "클래식하고 우아한",
      "개성 있고 독특한",
      "내추럴하고 자연스러운",
      "화려하고 눈에 띄는"
    ]
  },
  {
    id: 3,
    question: "좋아하는 색감은?",
    options: [
      "화이트·실버 계열",
      "그린·민트 계열",
      "레드·와인 계열",
      "블루·보라 계열"
    ]
  },
  {
    id: 4,
    question: "가장 중요한 가치는?",
    options: [
      "완성도와 명확함",
      "조화와 균형",
      "추진력과 열정",
      "평화와 마음의 여유"
    ]
  },
  {
    id: 5,
    question: "주말 계획은?",
    options: [
      "자기계발과 학습",
      "사랑하는 사람과 시간",
      "자연 속에서 힐링",
      "취미와 예술 활동"
    ]
  },
  {
    id: 6,
    question: "당신의 이미지는?",
    options: [
      "신뢰할 수 있고 강인한",
      "다정하고 따뜻한",
      "차분하고 안정적인",
      "창의적이고 독특한"
    ]
  },
  {
    id: 7,
    question: "위로가 되는 것은?",
    options: [
      "명확한 목표와 계획",
      "따뜻한 말 한마디",
      "자연의 소리와 풍경",
      "음악과 예술 작품"
    ]
  },
  {
    id: 8,
    question: "도전 앞에서의 태도는?",
    options: [
      "완벽하게 준비하고 대비",
      "협력과 소통으로 해결",
      "관망하며 기다림",
      "새로운 방식으로 접근"
    ]
  },
  {
    id: 9,
    question: "보석 타입 자화상은?",
    options: [
      "다이아몬드처럼 빛나는",
      "에메랄드처럼 자연스러운",
      "루비처럼 열정적인",
      "사파이어처럼 고요한"
    ]
  },
  {
    id: 10,
    question: "감정 표현 방식은?",
    options: [
      "직설적이고 명확하게",
      "따뜻하고 친근하게",
      "은근하고 섬세하게",
      "예술적이고 은유적으로"
    ]
  },
  {
    id: 11,
    question: "여행 취향은?",
    options: [
      "도시의 럭셔리한 호텔",
      "해변의 리조트",
      "숲속의 조용한 산장",
      "이국적인 감성의 장소"
    ]
  },
  {
    id: 12,
    question: "오늘의 키워드는?",
    options: [
      "목표 달성",
      "사랑과 관계",
      "안정과 평화",
      "창조와 영감"
    ]
  },
  {
    id: 13,
    question: "집중하고 싶은 영역은?",
    options: [
      "커리어와 성장",
      "인간관계와 소통",
      "건강과 웰빙",
      "영감과 창의성"
    ]
  },
  {
    id: 14,
    question: "오늘의 속도감은?",
    options: [
      "빠르게 진행",
      "균형 있게 조절",
      "여유 있게 흘러감",
      "느리게 깊이 있게"
    ]
  }
];

// ============================================
// 보석 매핑 (각 문항의 4개 선택지 → 보석)
// ============================================

const gemMapping = {
  // 문항 0: 오늘 기분은?
  0: ["Diamond", "Emerald", "Ruby", "Moonstone"],
  
  // 문항 1: 지금 필요한 에너지는?
  1: ["Topaz", "RoseQuartz", "Amethyst", "Sapphire"],
  
  // 문항 2: 선호하는 액세서리 스타일은?
  2: ["Diamond", "Opal", "Pearl", "Ruby"],
  
  // 문항 3: 좋아하는 색감은?
  3: ["Diamond", "Emerald", "Ruby", "Sapphire"],
  
  // 문항 4: 가장 중요한 가치는?
  4: ["Diamond", "Jade", "Garnet", "Aquamarine"],
  
  // 문항 5: 주말 계획은?
  5: ["Citrine", "RoseQuartz", "Peridot", "Opal"],
  
  // 문항 6: 당신의 이미지는?
  6: ["Diamond", "RoseQuartz", "Amethyst", "Tanzanite"],
  
  // 문항 7: 위로가 되는 것은?
  7: ["Diamond", "RoseQuartz", "Moonstone", "Opal"],
  
  // 문항 8: 도전 앞에서의 태도는?
  8: ["Diamond", "Emerald", "Onyx", "Labradorite"],
  
  // 문항 9: 보석 타입 자화상은?
  9: ["Diamond", "Emerald", "Ruby", "Sapphire"],
  
  // 문항 10: 감정 표현 방식은?
  10: ["Diamond", "RoseQuartz", "Pearl", "Opal"],
  
  // 문항 11: 여행 취향은?
  11: ["Diamond", "Aquamarine", "Malachite", "Tanzanite"],
  
  // 문항 12: 오늘의 키워드는?
  12: ["Citrine", "RoseQuartz", "Amethyst", "Moonstone"],
  
  // 문항 13: 집중하고 싶은 영역은?
  13: ["Diamond", "Emerald", "Garnet", "Sapphire"],
  
  // 문항 14: 오늘의 속도감은?
  14: ["Ruby", "Emerald", "Aquamarine", "Amethyst"]
};

// ============================================
// 보석 데이터 (GEMSTONES)
// ============================================

const GEMSTONES = {
  Diamond: {
    id: "Diamond",
    nameKo: "다이아몬드",
    keywords: ["순수", "완벽", "강인함"],
    meaning: "순수한 빛을 발하는 다이아몬드는 완벽함과 강인함을 상징합니다. 명확한 목표와 결단력을 가져다줍니다.",
    palette: {
      primary: "#E8F4F8",
      gradientFrom: "#B9E2F0",
      gradientTo: "#7FC8E8"
    }
  },
  Emerald: {
    id: "Emerald",
    nameKo: "에메랄드",
    keywords: ["균형", "성장", "자연"],
    meaning: "깊은 녹색의 에메랄드는 균형과 성장을 상징합니다. 자연과의 조화를 이루며 내면의 평화를 가져다줍니다.",
    palette: {
      primary: "#50C878",
      gradientFrom: "#2E7D32",
      gradientTo: "#66BB6A"
    }
  },
  Ruby: {
    id: "Ruby",
    nameKo: "루비",
    keywords: ["열정", "용기", "사랑"],
    meaning: "불타는 듯한 붉은색 루비는 열정과 용기를 상징합니다. 사랑의 에너지를 높이고 추진력을 부여합니다.",
    palette: {
      primary: "#E0115F",
      gradientFrom: "#DC143C",
      gradientTo: "#FF1493"
    }
  },
  Sapphire: {
    id: "Sapphire",
    nameKo: "사파이어",
    keywords: ["지혜", "평화", "통찰"],
    meaning: "고요한 푸른색 사파이어는 지혜와 평화를 상징합니다. 깊은 통찰력과 내면의 평온을 가져다줍니다.",
    palette: {
      primary: "#0F52BA",
      gradientFrom: "#1E3A8A",
      gradientTo: "#3B82F6"
    }
  },
  Amethyst: {
    id: "Amethyst",
    nameKo: "자수정",
    keywords: ["평온", "직관", "영성"],
    meaning: "신비로운 보라색 자수정은 평온과 직관을 상징합니다. 영적인 깨달음과 마음의 안정을 제공합니다.",
    palette: {
      primary: "#9966CC",
      gradientFrom: "#6A0DAD",
      gradientTo: "#9B59B6"
    }
  },
  Aquamarine: {
    id: "Aquamarine",
    nameKo: "아쿠아마린",
    keywords: ["평화", "청명", "소통"],
    meaning: "바다처럼 푸른 아쿠아마린은 평화와 청명함을 상징합니다. 소통과 이해를 돕고 마음을 열어줍니다.",
    palette: {
      primary: "#7FFFD4",
      gradientFrom: "#00CED1",
      gradientTo: "#40E0D0"
    }
  },
  Topaz: {
    id: "Topaz",
    nameKo: "토파즈",
    keywords: ["자신감", "명확함", "성공"],
    meaning: "황금빛 토파즈는 자신감과 명확함을 상징합니다. 목표 달성과 성공의 에너지를 가져다줍니다.",
    palette: {
      primary: "#FFC87C",
      gradientFrom: "#FFB347",
      gradientTo: "#FFD700"
    }
  },
  Garnet: {
    id: "Garnet",
    nameKo: "가넷",
    keywords: ["열정", "결단", "보호"],
    meaning: "짙은 붉은색 가넷은 열정과 결단력을 상징합니다. 보호의 에너지와 강한 의지를 부여합니다.",
    palette: {
      primary: "#9A2A2A",
      gradientFrom: "#722F37",
      gradientTo: "#C73E1D"
    }
  },
  Opal: {
    id: "Opal",
    nameKo: "오팔",
    keywords: ["창의", "변화", "영감"],
    meaning: "무지개빛을 뿜는 오팔은 창의성과 변화를 상징합니다. 예술적 영감과 새로운 시작을 가져다줍니다.",
    palette: {
      primary: "#F5F5DC",
      gradientFrom: "#FFE4E1",
      gradientTo: "#FFEFD5"
    }
  },
  Pearl: {
    id: "Pearl",
    nameKo: "진주",
    keywords: ["순수", "우아", "조화"],
    meaning: "부드러운 빛의 진주는 순수와 우아함을 상징합니다. 조화로운 관계와 내면의 아름다움을 표현합니다.",
    palette: {
      primary: "#F8F8FF",
      gradientFrom: "#E6E6FA",
      gradientTo: "#FFF8DC"
    }
  },
  Peridot: {
    id: "Peridot",
    nameKo: "페리도트",
    keywords: ["성장", "희망", "치유"],
    meaning: "밝은 올리브 그린 페리도트는 성장과 희망을 상징합니다. 치유의 에너지와 새로운 시작을 제공합니다.",
    palette: {
      primary: "#9AB973",
      gradientFrom: "#6B8E23",
      gradientTo: "#ADFF2F"
    }
  },
  Moonstone: {
    id: "Moonstone",
    nameKo: "문스톤",
    keywords: ["직관", "감성", "평화"],
    meaning: "달빛 같은 문스톤은 직관과 감성을 상징합니다. 내면의 평화와 영적인 연결을 가져다줍니다.",
    palette: {
      primary: "#C7CEEA",
      gradientFrom: "#A8A8D0",
      gradientTo: "#E0E0F0"
    }
  },
  Tanzanite: {
    id: "Tanzanite",
    nameKo: "탄자나이트",
    keywords: ["변화", "통찰", "변화"],
    meaning: "깊은 보라빛 탄자나이트는 변화와 통찰을 상징합니다. 새로운 관점과 영적인 성장을 가져다줍니다.",
    palette: {
      primary: "#6C4F8F",
      gradientFrom: "#483D8B",
      gradientTo: "#9370DB"
    }
  },
  Citrine: {
    id: "Citrine",
    nameKo: "시트린",
    keywords: ["풍요", "낙관", "성공"],
    meaning: "밝은 노란색 시트린은 풍요와 낙관을 상징합니다. 성공과 부의 에너지를 끌어당깁니다.",
    palette: {
      primary: "#E4D00A",
      gradientFrom: "#FFD700",
      gradientTo: "#FFEF00"
    }
  },
  Onyx: {
    id: "Onyx",
    nameKo: "오닉스",
    keywords: ["보호", "집중", "안정"],
    meaning: "검은색 오닉스는 보호와 집중을 상징합니다. 안정감과 정신적 균형을 가져다줍니다.",
    palette: {
      primary: "#353839",
      gradientFrom: "#1C1C1E",
      gradientTo: "#4A4A4A"
    }
  },
  Jade: {
    id: "Jade",
    nameKo: "비취",
    keywords: ["조화", "지혜", "장수"],
    meaning: "아름다운 녹색 비취는 조화와 지혜를 상징합니다. 건강과 장수를 기원하며 평화를 가져다줍니다.",
    palette: {
      primary: "#00A86B",
      gradientFrom: "#2E7D32",
      gradientTo: "#66BB6A"
    }
  },
  RoseQuartz: {
    id: "RoseQuartz",
    nameKo: "로즈 쿼츠",
    keywords: ["사랑", "치유", "따뜻함"],
    meaning: "부드러운 분홍색 로즈 쿼츠는 사랑과 치유를 상징합니다. 따뜻한 감정과 관계의 회복을 가져다줍니다.",
    palette: {
      primary: "#F7CAC9",
      gradientFrom: "#FFB6C1",
      gradientTo: "#FFC0CB"
    }
  },
  Labradorite: {
    id: "Labradorite",
    nameKo: "라브라도라이트",
    keywords: ["변화", "통찰", "보호"],
    meaning: "반짝이는 빛의 라브라도라이트는 변화와 통찰을 상징합니다. 보호의 에너지와 영적인 깨달음을 제공합니다.",
    palette: {
      primary: "#6B7F9F",
      gradientFrom: "#4A5568",
      gradientTo: "#718096"
    }
  },
  Malachite: {
    id: "Malachite",
    nameKo: "말라카이트",
    keywords: ["변화", "치유", "변화"],
    meaning: "대리석 무늬의 말라카이트는 변화와 치유를 상징합니다. 전환점에서 새로운 기회를 가져다줍니다.",
    palette: {
      primary: "#0BDA51",
      gradientFrom: "#1B4332",
      gradientTo: "#40916C"
    }
  },
  Lapis: {
    id: "Lapis",
    nameKo: "라피스 라줄리",
    keywords: ["진실", "지혜", "소통"],
    meaning: "깊은 파란색 라피스 라줄리는 진실과 지혜를 상징합니다. 명확한 소통과 깊은 이해를 가져다줍니다.",
    palette: {
      primary: "#26619C",
      gradientFrom: "#1E3A8A",
      gradientTo: "#3B82F6"
    }
  },
  Turquoise: {
    id: "Turquoise",
    nameKo: "터키석",
    keywords: ["보호", "행운", "소통"],
    meaning: "톡톡 튀는 청록색 터키석은 보호와 행운을 상징합니다. 소통과 우정의 에너지를 높여줍니다.",
    palette: {
      primary: "#40E0D0",
      gradientFrom: "#00CED1",
      gradientTo: "#7FFFD4"
    }
  },
  BlackTourmaline: {
    id: "BlackTourmaline",
    nameKo: "블랙 투어마린",
    keywords: ["보호", "정화", "안정"],
    meaning: "검은색 투어마린은 강력한 보호와 정화를 상징합니다. 부정적인 에너지를 차단하고 안정을 가져다줍니다.",
    palette: {
      primary: "#2C2C2C",
      gradientFrom: "#1A1A1A",
      gradientTo: "#404040"
    }
  },
  Hematite: {
    id: "Hematite",
    nameKo: "헤마타이트",
    keywords: ["집중", "근본", "균형"],
    meaning: "은은한 빛의 헤마타이트는 집중과 근본을 상징합니다. 정신적 균형과 땅에 발을 딛는 에너지를 제공합니다.",
    palette: {
      primary: "#5C5C5C",
      gradientFrom: "#2F2F2F",
      gradientTo: "#7A7A7A"
    }
  }
};

// ============================================
// 운세 템플릿 (TEMPLATES)
// ============================================

const TEMPLATES = {
  // 사랑 관련 템플릿
  love: {
    today: [
      "{user}님, {gem}의 {k1} 에너지가 관계의 미묘한 온도를 높여요. 작은 배려 한 마디가 깊은 신뢰로 번집니다. 오늘은 솔직함과 여유를 한 스푼 더해 보세요.",
      "{gem}의 {k2} 빛이 오늘 당신의 관계에 따뜻함을 더합니다. 예상치 못한 만남이나 대화가 특별한 순간을 만들 거예요. 마음을 열고 받아들이는 하루가 될 것입니다.",
      "오늘은 {gem}의 {k3} 에너지가 사랑의 꽃을 피웁니다. 깊은 대화나 진심 어린 표현이 관계를 한 단계 끌어올려요. 용기를 내어 마음을 표현해 보세요."
    ],
    weekly: [
      "이번 주 {gem}의 {k1}이 사랑 영역에 새로운 기회를 가져옵니다. 주중에는 조용한 시간, 주말에는 활기찬 만남이 조화를 이루네요. 서로의 공간을 존중하면서도 연결을 유지하세요.",
      "다음 7일간 {gem}의 {k2}가 관계의 깊이를 더해갑니다. 목요일 전후로 중요한 대화나 결정이 있을 수 있어요. 차분하게 소통하며 서로를 이해하려 노력하세요.",
      "이번 주는 {gem}의 {k3} 에너지가 애정의 기운을 높입니다. 화요일과 금요일이 특히 유리한 날이에요. 작은 선물이나 깜짝 이벤트가 관계를 더욱 돈독하게 만들 거예요."
    ],
    monthly: [
      "이번 달 {gem}의 {k1}이 사랑 생활에 큰 변화를 가져옵니다. 새로운 인연을 만나거나 기존 관계가 더 깊어지는 시기예요. 자신감을 갖고 적극적으로 나서 보세요.",
      "한 달 동안 {gem}의 {k2}가 로맨스에 활력을 불어넣습니다. 중순 무렵 중요한 전환점이 있을 수 있어요. 솔직한 대화와 서로에 대한 배려가 핵심입니다.",
      "이번 달은 {gem}의 {k3} 에너지가 사랑의 기운을 강하게 이끕니다. 후반부에 예상치 못한 만남이나 깊은 감정의 교류가 있겠네요. 마음을 열고 기다려 보세요."
    ],
    lifestage: [
      "{user}님의 인생 단계에서 {gem}의 {k1}이 사랑에 깊은 의미를 더합니다. 이 시기의 관계는 성장과 학습의 기회예요. 서로를 지지하며 함께 발전하는 연인이 되세요.",
      "{gem}의 {k2} 빛이 이 인생 단계의 사랑에 지혜를 더해갑니다. 감정뿐만 아니라 이해와 존중이 중요한 시기입니다. 차근차근 쌓아가는 관계를 만들어 가세요.",
      "이 단계에서 {gem}의 {k3}가 사랑에 새로운 차원을 열어갑니다. 과거의 경험을 바탕으로 더 성숙한 관계를 형성할 수 있어요. 진정성과 신뢰를 바탕으로 나아가세요."
    ]
  },
  
  // 커리어 관련 템플릿
  career: {
    today: [
      "{gem}의 {k1}이 오늘 업무에 명료함을 줍니다. 중요한 제안이나 결정은 오후가 더 유리해요. 디테일에 집중하면 좋은 결과가 있을 거예요.",
      "오늘은 {gem}의 {k2} 에너지가 커리어에 활력을 더합니다. 새로운 아이디어나 협업 기회가 찾아올 수 있어요. 적극적으로 소통하고 자신을 어필하세요.",
      "{gem}의 {k3}가 오늘 업무 환경에 긍정적인 변화를 만듭니다. 어려웠던 과제가 해결의 실마리를 찾게 될 거예요. 인내심을 갖고 차근차근 접근하세요."
    ],
    weekly: [
      "이번 주 {gem}의 {k1}이 직장에서 중요한 전환점을 만듭니다. 화~수 사이에 중요한 미팅이나 제안이 있을 수 있어요. 준비를 철저히 하고 자신감을 갖으세요.",
      "다음 7일간 {gem}의 {k2}가 커리어 성장을 이끕니다. 주중에는 실무에 집중하고, 주말에는 네트워킹이나 자기계발에 시간을 투자하세요. 새로운 기회가 눈에 보일 거예요.",
      "이번 주는 {gem}의 {k3} 에너지가 업무 능률을 높입니다. 목요일 전후로 중요한 프로젝트나 협상이 진행될 수 있어요. 팀워크와 소통이 성공의 열쇠입니다."
    ],
    monthly: [
      "이번 달 {gem}의 {k1}이 커리어에 큰 변화를 가져옵니다. 새로운 프로젝트나 승진 기회가 찾아올 수 있어요. 중순 무렵 중요한 결정을 내려야 할 시기가 올 거예요.",
      "한 달 동안 {gem}의 {k2}가 직장에서 인정과 성과를 이끕니다. 전반부에는 기반을 다지고, 후반부에는 성과를 발휘하는 흐름이네요. 목표를 명확히 하고 집중하세요.",
      "이번 달은 {gem}의 {k3} 에너지가 커리어의 새로운 장을 엽니다. 새로운 분야나 역할에 도전할 기회가 생길 수 있어요. 자신의 역량을 믿고 도전해 보세요."
    ],
    lifestage: [
      "{user}님의 인생 단계에서 {gem}의 {k1}이 커리어에 방향을 제시합니다. 이 시기는 중요한 선택의 기로예요. 장기적인 비전을 생각하며 신중하게 결정하세요.",
      "{gem}의 {k2} 빛이 이 인생 단계의 직업적 성장을 돕습니다. 경험과 지식을 쌓아가는 시기이니 인내심을 갖고 꾸준히 노력하세요. 작은 성과들이 모여 큰 변화를 만듭니다.",
      "이 단계에서 {gem}의 {k3}가 커리어에 깊이를 더합니다. 전문성과 리더십을 발휘할 기회가 생길 수 있어요. 자신만의 강점을 살려 영향력을 넓혀 가세요."
    ]
  },
  
  // 재정 관련 템플릿
  finance: {
    today: [
      "오늘 {gem}의 {k1}이 재정에 신중함을 더합니다. 큰 지출보다는 필요한 것에 집중하세요. 작은 저축이나 계획이 미래에 큰 도움이 될 거예요.",
      "{gem}의 {k2} 에너지가 오늘 금전 운에 안정을 가져다줍니다. 예상치 못한 작은 수입이나 절약 기회가 있을 수 있어요. 현명한 선택이 재정을 튼튼하게 만듭니다.",
      "오늘은 {gem}의 {k3}가 지출 패턴을 정돈합니다. 필요한 것과 원하는 것을 구분하는 날이에요. 장기 목표와 연결되는 지출을 우선하세요."
    ],
    weekly: [
      "이번 주 {gem}의 {k1}이 재정 계획에 구조를 만듭니다. 주초에 예산을 정리하고, 주말에 작은 투자나 저축 계획을 세워보세요. 체계적인 관리가 풍요를 만듭니다.",
      "다음 7일간 {gem}의 {k2}가 금전 운에 긍정적인 흐름을 만듭니다. 중반 무렵 재정 관련 결정이나 기회가 있을 수 있어요. 신중하게 검토하고 행동하세요.",
      "이번 주는 {gem}의 {k3} 에너지가 재정에 균형을 줍니다. 수입과 지출의 균형을 맞추는 시기예요. 불필요한 비용을 줄이고 여유 자금을 확보하세요."
    ],
    monthly: [
      "이번 달 {gem}의 {k1}이 재정에 구조적 변화를 가져옵니다. 새로운 수입원이나 절약 방법을 발견할 수 있어요. 중순 무렵 중요한 재정 결정을 내려야 할 수도 있습니다.",
      "한 달 동안 {gem}의 {k2}가 재정 안정을 돕습니다. 전반부에는 지출을 관리하고, 후반부에는 수입 증대를 노려보세요. 장기적인 투자나 저축 계획을 세우는 것도 좋아요.",
      "이번 달은 {gem}의 {k3} 에너지가 재정에 새로운 기회를 만듭니다. 창의적인 수입 방법이나 현명한 투자 기회가 생길 수 있어요. 신중하되 적극적으로 접근하세요."
    ],
    lifestage: [
      "{user}님의 인생 단계에서 {gem}의 {k1}이 재정 계획에 지혜를 더합니다. 이 시기는 장기적인 재정 목표를 세우는 중요한 때예요. 미래를 위해 현명하게 관리하세요.",
      "{gem}의 {k2} 빛이 이 인생 단계의 재정 관리에 안정을 가져다줍니다. 경험을 바탕으로 더 나은 선택을 할 수 있는 시기입니다. 여유를 확보하고 미래를 준비하세요.",
      "이 단계에서 {gem}의 {k3}가 재정에 깊이를 더합니다. 기존의 노하우를 활용해 재정을 튼튼하게 만들어가세요. 후배나 가족에게도 좋은 영향을 줄 수 있어요."
    ]
  },
  
  // 건강 관련 템플릿
  health: {
    today: [
      "오늘 {gem}의 {k1}이 건강에 활력을 더합니다. 적절한 휴식과 움직임의 균형을 찾으세요. 가벼운 운동이나 스트레칭이 기분을 좋게 만들 거예요.",
      "{gem}의 {k2} 에너지가 오늘 몸과 마음에 평화를 가져다줍니다. 스트레스를 줄이고 충분한 수면을 취하세요. 작은 관심이 건강의 기반이 됩니다.",
      "오늘은 {gem}의 {k3}가 건강 회복을 돕습니다. 피로가 느껴진다면 무리하지 말고 휴식을 취하세요. 균형 잡힌 식사와 규칙적인 생활이 중요해요."
    ],
    weekly: [
      "이번 주 {gem}의 {k1}이 건강 관리에 리듬을 만들어갑니다. 규칙적인 운동 습관이나 식단 조절을 시작하기 좋은 시기예요. 작은 변화가 큰 개선을 만들 거예요.",
      "다음 7일간 {gem}의 {k2}가 웰빙에 긍정적인 영향을 줍니다. 주중에는 활동적으로, 주말에는 충분히 휴식하세요. 몸의 신호를 듣고 무리하지 마세요.",
      "이번 주는 {gem}의 {k3} 에너지가 건강에 활력을 더합니다. 새로운 운동 프로그램이나 건강 습관을 시도해보세요. 꾸준함이 가장 중요한 요소입니다."
    ],
    monthly: [
      "이번 달 {gem}의 {k1}이 건강 생활에 큰 변화를 가져옵니다. 생활 습관을 개선하거나 건강 검진을 받기 좋은 시기예요. 장기적인 건강 목표를 세워보세요.",
      "한 달 동안 {gem}의 {k2}가 건강 관리에 안정을 줍니다. 전반부에는 기초를 다지고, 후반부에는 성과를 확인하는 흐름이네요. 꾸준한 관리가 최선의 약입니다.",
      "이번 달은 {gem}의 {k3} 에너지가 건강에 새로운 시작을 만듭니다. 건강한 습관을 만들거나 오래 미뤘던 건강 관리를 시작하세요. 작은 노력이 큰 변화로 이어집니다."
    ],
    lifestage: [
      "{user}님의 인생 단계에서 {gem}의 {k1}이 건강 관리에 지혜를 더합니다. 이 시기는 장기적인 건강을 위해 중요한 때예요. 예방과 관리에 더욱 신경 쓰세요.",
      "{gem}의 {k2} 빛이 이 인생 단계의 웰빙에 안정을 가져다줍니다. 경험을 통해 몸을 잘 아는 시기이니, 자신에게 맞는 건강 방식을 찾아가세요.",
      "이 단계에서 {gem}의 {k3}가 건강에 깊이를 더합니다. 무리하지 않으면서도 활력을 유지하는 균형이 중요해요. 정기적인 점검과 관리로 건강을 지켜가세요."
    ]
  },
  
  // 관계 관련 템플릿
  relationship: {
    today: [
      "오늘 {gem}의 {k1}이 인간관계에 따뜻함을 더합니다. 작은 대화나 인사가 관계를 돈독하게 만듭니다. 주변 사람들과의 소통에 시간을 할애하세요.",
      "{gem}의 {k2} 에너지가 오늘 관계에 이해를 가져다줍니다. 서로 다른 의견도 존중하며 대화하세요. 공감과 배려가 깊은 유대를 만듭니다.",
      "오늘은 {gem}의 {k3}가 관계에 새로운 연결을 만듭니다. 새로운 사람을 만나거나 오래된 관계를 회복할 수 있어요. 마음을 열고 적극적으로 소통하세요."
    ],
    weekly: [
      "이번 주 {gem}의 {k1}이 인간관계에 활력을 더합니다. 주중에는 업무 관계, 주말에는 개인 관계에 집중하세요. 다양한 사람들과의 만남이 기회를 만들어갑니다.",
      "다음 7일간 {gem}의 {k2}가 관계에 깊이를 더해갑니다. 중반 무렵 중요한 대화나 화해의 기회가 있을 수 있어요. 솔직하고 진심 어린 소통이 핵심입니다.",
      "이번 주는 {gem}의 {k3} 에너지가 관계에 조화를 만듭니다. 갈등이 있다면 차분하게 해결하고, 새로운 관계는 신중하게 시작하세요. 서로의 공간을 존중하는 것이 중요해요."
    ],
    monthly: [
      "이번 달 {gem}의 {k1}이 인간관계에 큰 변화를 가져옵니다. 새로운 인맥을 만들거나 기존 관계가 더 깊어지는 시기예요. 네트워킹과 소통에 적극적으로 나서세요.",
      "한 달 동안 {gem}의 {k2}가 관계에 안정과 성장을 가져다줍니다. 전반부에는 새로운 만남, 후반부에는 기존 관계 강화에 집중하세요. 신뢰와 배려가 관계를 튼튼하게 만듭니다.",
      "이번 달은 {gem}의 {k3} 에너지가 관계에 새로운 차원을 엽니다. 갈등 해소나 관계 회복의 기회가 생길 수 있어요. 용기를 내어 먼저 다가가 보세요."
    ],
    lifestage: [
      "{user}님의 인생 단계에서 {gem}의 {k1}이 인간관계에 깊이를 더합니다. 이 시기는 진정한 친구와 동반자를 구분하는 중요한 때예요. 소중한 관계에 더 집중하세요.",
      "{gem}의 {k2} 빛이 이 인생 단계의 관계에 지혜를 더해갑니다. 경험을 통해 더 나은 소통 방식을 배울 수 있어요. 후배나 젊은 세대에게 좋은 영향을 줄 수 있습니다.",
      "이 단계에서 {gem}의 {k3}가 관계에 의미를 더합니다. 깊은 유대와 상호 존중이 중요한 시기예요. 가족이나 오래된 친구들과의 관계를 소중히 여기세요."
    ]
  },
  
  // 창의 관련 템플릿
  creativity: {
    today: [
      "오늘 {gem}의 {k1}이 창의성에 영감을 더합니다. 새로운 아이디어나 해결책이 떠오를 수 있어요. 기록하고 실천하는 하루가 되세요.",
      "{gem}의 {k2} 에너지가 오늘 예술적 감각을 자극합니다. 아름다운 것들을 감상하거나 창작 활동을 해보세요. 작은 시도가 큰 영감으로 이어질 거예요.",
      "오늘은 {gem}의 {k3}가 창의적 표현에 자유를 줍니다. 틀에 박히지 않은 사고와 시도가 좋은 결과를 만듭니다. 두려움 없이 표현해 보세요."
    ],
    weekly: [
      "이번 주 {gem}의 {k1}이 창의 프로젝트에 활기를 더합니다. 새로운 기술이나 방법을 배우기 좋은 시기예요. 실험과 도전을 두려워하지 마세요.",
      "다음 7일간 {gem}의 {k2}가 예술적 영감을 높입니다. 주말에 창작 활동이나 문화 예술을 즐겨보세요. 다양한 경험이 아이디어의 원천이 됩니다.",
      "이번 주는 {gem}의 {k3} 에너지가 창의성에 깊이를 더합니다. 중반 무렵 중요한 작품이나 프로젝트에 집중할 수 있어요. 꾸준한 노력이 빛을 발할 거예요."
    ],
    monthly: [
      "이번 달 {gem}의 {k1}이 창의 활동에 큰 전환을 만듭니다. 새로운 프로젝트를 시작하거나 기존 작업을 완성하기 좋은 시기예요. 목표를 세우고 차근차근 진행하세요.",
      "한 달 동안 {gem}의 {k2}가 예술적 성장을 이끕니다. 전반부에는 영감을 모으고, 후반부에는 구체화하는 흐름이네요. 다른 사람들의 작품도 참고하며 발전하세요.",
      "이번 달은 {gem}의 {k3} 에너지가 창의성에 새로운 기회를 만듭니다. 대회나 전시, 협업 등의 기회가 생길 수 있어요. 자신의 작품을 세상에 내보일 용기를 갖으세요."
    ],
    lifestage: [
      "{user}님의 인생 단계에서 {gem}의 {k1}이 창의성에 깊이를 더합니다. 이 시기는 경험과 지식을 창작에 녹여낼 수 있는 때예요. 자신만의 스타일을 만들어가세요.",
      "{gem}의 {k2} 빛이 이 인생 단계의 예술적 표현에 지혜를 더합니다. 과거의 시행착오가 이제 보석처럼 빛날 거예요. 후배들에게 영감을 주는 창작자가 되세요.",
      "이 단계에서 {gem}의 {k3}가 창의성에 의미를 더합니다. 작품을 통한 소통과 영향력이 중요한 시기예요. 자신의 경험을 예술로 승화시켜 세상과 나누세요."
    ]
  }
};

// ============================================
// 문자열 상수 (STRINGS)
// ============================================

const STRINGS = {
  // 공통
  appName: "GemFortune Quiz",
  appDescription: "나의 보석 운세를 알아보세요",
  
  // 버튼
  start: "시작하기",
  next: "다음",
  prev: "이전",
  submit: "퀴즈 시작",
  restart: "다시 하기",
  copyResult: "결과 복사",
  shareApp: "앱 주소 복사/공유",
  close: "닫기",
  
  // 폼
  userName: "이름",
  birthdate: "생년월일",
  gender: "성별",
  genderOptional: "선택 안 함",
  genderMale: "남성",
  genderFemale: "여성",
  genderOther: "기타",
  required: "*",
  
  // 검증 메시지
  errorRequired: "필수 입력 항목입니다.",
  errorInvalidDate: "유효한 날짜를 입력하세요.",
  errorFutureDate: "미래 날짜는 입력할 수 없습니다.",
  
  // 진행
  quizTitle: "퀴즈",
  questionProgress: "{current} / {total}",
  
  // 결과
  primaryGem: "대표 보석",
  secondaryGem: "보조 보석",
  keywords: "키워드",
  luckyColor: "럭키 컬러",
  luckyNumber: "럭키 넘버",
  luckyTime: "럭키 타임",
  jewelryRecommendation: "추천 주얼리",
  
  // 탭
  tabToday: "오늘",
  tabWeekly: "다음주",
  tabMonthly: "월별",
  tabLifeStages: "인생 단계",
  
  // 섹션
  sectionLove: "사랑",
  sectionCareer: "커리어",
  sectionFinance: "재정",
  sectionHealth: "건강",
  sectionRelationship: "관계",
  sectionCreativity: "창의",
  
  // 복사/공유
  copySuccess: "복사됐어요! 붙여넣어 공유해 보세요.",
  shareSuccess: "앱 주소가 복사되었습니다.",
  shareError: "공유할 수 없습니다. 주소를 복사했습니다.",
  
  // 모달
  modalTitle: "작동 원리",
  modalDescription: "GemFortune Quiz는 당신의 선택과 정보를 바탕으로 보석 상징의 일반 지식을 활용해 맞춤형 운세를 제공합니다.",
  modalSource: "출처 안내",
  modalSourceText: "본 서비스는 공개된 보석 상징과 의미를 바탕으로 한 엔터테인먼트 목적의 콘텐츠입니다.",
  modalDisclaimer: "의료, 법률, 투자 조언이 아니며, 개인적인 참고용으로만 사용하시기 바랍니다.",
  
  // 인생 단계
  lifestageChild: "소년기",
  lifestageTeen: "청소년기",
  lifestageYoung: "청년기",
  lifestageMiddle: "중년기",
  lifestageSenior: "노년기",
  
  // 시간
  am: "오전",
  pm: "오후",
  hour: "시",
  
  // 메탈
  metalSilver: "실버",
  metal14k: "14K 골드",
  metal18k: "18K 골드",
  
  // 스타일
  styleSolitaire: "솔리테어",
  styleMinimal: "미니멀",
  styleVintage: "빈티지",
  styleBold: "볼드",
  styleDelicate: "델리케이트",
  styleStatement: "스테이트먼트"
};

// ============================================
// 인생 단계별 조언 (LIFE_STAGE_ADVICE)
// ============================================

const LIFE_STAGE_ADVICE = {
  child: {
    name: "소년기 (0-12세)",
    advantages: [
      "순수한 호기심과 학습력이 뛰어난 시기입니다. 다양한 경험을 통해 세상을 알아가고 자신만의 재능을 발견해 나가세요.",
      "상상력과 창의성이 풍부한 때이니 예술 활동이나 놀이를 통해 자신을 표현하는 즐거움을 느껴보세요.",
      "부모님과의 관계에서 안정감과 신뢰를 쌓아가며 건강한 자아 형성의 기초를 만들어가세요."
    ],
    cautions: [
      "무리한 학습이나 압박보다는 놀이와 학습의 균형을 맞추는 것이 중요합니다.",
      "다른 아이들과의 비교보다는 자신만의 속도와 재능을 존중받아야 합니다."
    ],
    tips: [
      "호기심을 자극하는 활동과 안전한 탐험 기회를 제공하세요.",
      "긍정적인 피드백과 격려로 자신감을 키워주세요.",
      "규칙적인 생활 습관과 건강한 식습관을 기르는 것이 중요합니다."
    ]
  },
  teen: {
    name: "청소년기 (13-19세)",
    advantages: [
      "자아 정체성을 찾아가는 중요한 시기입니다. 다양한 관심사를 탐색하며 자신의 가치관과 목표를 형성해 나가세요.",
      "뛰어난 학습 능력과 적응력을 바탕으로 새로운 지식과 기술을 빠르게 습득할 수 있습니다.",
      "또래 관계를 통해 소통 능력과 사회성을 기르며 진정한 친구를 만나게 됩니다."
    ],
    cautions: [
      "감정의 기복이 심한 시기이니 충분한 휴식과 스트레스 관리가 필요합니다.",
      "SNS나 외모에 과도하게 집착하지 않고 내면의 가치를 키우는 것이 중요합니다."
    ],
    tips: [
      "건강한 취미 활동과 운동을 통해 정신적, 신체적 균형을 유지하세요.",
      "부모님, 선생님, 친구들과의 소통을 통해 조언을 구하고 지원을 받으세요.",
      "미래의 꿈과 목표를 설정하되 유연하게 변화를 받아들이는 자세가 필요합니다."
    ]
  },
  young: {
    name: "청년기 (20-39세)",
    advantages: [
      "에너지와 열정이 넘치는 시기로 커리어와 관계를 구축하는 중요한 단계입니다.",
      "새로운 경험과 도전을 통해 자신의 역량을 키우고 전문성을 쌓아갈 수 있습니다.",
      "진정한 사랑과 깊은 우정을 경험하며 인간관계의 깊이를 알아갑니다."
    ],
    cautions: [
      "과도한 일이나 스트레스로 인한 건강 관리 소홀에 주의해야 합니다.",
      "재정 계획과 미래 설계를 미루지 말고 체계적으로 준비해야 합니다."
    ],
    tips: [
      "장기적인 비전을 세우고 단계적으로 목표를 달성해 나가세요.",
      "네트워킹과 자기계발에 투자하며 인생의 기반을 다지세요.",
      "건강한 생활 습관과 재정 관리 습관을 일찍부터 기르는 것이 중요합니다."
    ]
  },
  middle: {
    name: "중년기 (40-64세)",
    advantages: [
      "경험과 지식이 축적되어 리더십과 전문성을 발휘할 수 있는 시기입니다.",
      "가정과 직장에서 안정감을 누리며 후배들을 이끌고 가르치는 역할을 할 수 있습니다.",
      "경제적으로 여유가 생기며 삶의 질을 높이고 의미 있는 활동에 참여할 수 있습니다."
    ],
    cautions: [
      "건강 관리와 정기적인 검진을 통해 질병을 예방하는 것이 중요합니다.",
      "스트레스와 과로로 인한 번아웃을 주의하고 적절한 휴식을 취해야 합니다."
    ],
    tips: [
      "건강한 식습관과 규칙적인 운동으로 체력을 유지하세요.",
      "새로운 취미나 학습을 통해 정신적 활력을 유지하세요.",
      "가족과의 시간을 소중히 하며 후배와 사회에 기여하는 삶을 살아가세요."
    ]
  },
  senior: {
    name: "노년기 (65세 이상)",
    advantages: [
      "인생의 지혜와 경험이 쌓인 시기로 후배들에게 조언과 지도를 제공할 수 있습니다.",
      "시간의 여유를 갖고 취미 활동과 여행을 통해 삶을 풍요롭게 만들 수 있습니다.",
      "가족과의 깊은 유대와 진정한 친구들과의 관계를 소중히 누릴 수 있습니다."
    ],
    cautions: [
      "건강 관리를 최우선으로 하며 정기적인 검진과 약물 관리를 철저히 해야 합니다.",
      "고립되지 않도록 가족, 친구, 지역사회와의 연결을 유지하는 것이 중요합니다."
    ],
    tips: [
      "규칙적인 운동과 건강한 식습관으로 활력을 유지하세요.",
      "지식과 경험을 나누며 사회에 기여하는 활동에 참여하세요.",
      "새로운 취미나 학습을 통해 정신적 활동을 지속하고 긍정적인 마인드를 유지하세요."
    ]
  }
};

// ============================================
// 유틸리티 함수 (RNG, 날짜, 계산 등)
// ============================================

// 문자열을 시드로 변환
function seedFromString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // 32bit 정수로 변환
  }
  return Math.abs(hash);
}

// Mulberry32 난수 생성기 (각 인스턴스가 독립적인 시드를 가짐)
function mulberry32(seed) {
  let state = seed;
  return function() {
    let t = state += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

// 정수 난수 생성 (min 이상 max 이하)
function randInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

// 배열에서 랜덤 선택
function pick(rng, array) {
  if (!array || array.length === 0) {
    console.error("pick: array is empty or undefined");
    return null;
  }
  if (!rng || typeof rng !== "function") {
    console.error("pick: rng is not a function");
    return array[0];
  }
  const index = randInt(rng, 0, array.length - 1);
  return array[index];
}

// 가중치를 가진 배열에서 선택
function pickWeighted(rng, items, weights) {
  if (!items || items.length === 0) {
    console.error("pickWeighted: items is empty or undefined");
    return null;
  }
  if (!weights || weights.length !== items.length) {
    console.error("pickWeighted: weights length mismatch");
    return items[0];
  }
  if (!rng || typeof rng !== "function") {
    console.error("pickWeighted: rng is not a function");
    return items[0];
  }
  const total = weights.reduce((sum, w) => sum + w, 0);
  if (total <= 0) {
    return items[0];
  }
  let random = rng() * total;
  for (let i = 0; i < items.length; i++) {
    random -= weights[i];
    if (random <= 0) {
      return items[i];
    }
  }
  return items[items.length - 1];
}

// 시간 범위 포맷팅 (예: "오전 9시")
function formatTimeRange(hour) {
  const period = hour < 12 ? STRINGS.am : STRINGS.pm;
  const displayHour = hour === 0 ? 12 : (hour > 12 ? hour - 12 : hour);
  return `${period} ${displayHour}${STRINGS.hour}`;
}

// 생년월일로부터 나이 계산
function ageFromBirthdate(birthdate) {
  const today = new Date();
  const birth = new Date(birthdate);
  let age = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

// 인생 단계 결정
function getLifeStage(age) {
  if (age <= 12) return "child";
  if (age <= 19) return "teen";
  if (age <= 39) return "young";
  if (age <= 64) return "middle";
  return "senior";
}

// 오늘 날짜를 YYYY-MM-DD 형식으로 반환
function getTodayString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// 주차 계산 (연도와 주차)
function getWeekInfo(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 3 - (d.getDay() + 6) % 7);
  const week1 = new Date(d.getFullYear(), 0, 4);
  return 1 + Math.round(((d - week1) / 86400000 + (week1.getDay() + 6) % 7 - 3) / 7);
}

// 템플릿 플레이스홀더 치환
function replaceTemplate(template, data) {
  return template
    .replace(/{user}/g, data.user || "")
    .replace(/{gem}/g, data.gem || "")
    .replace(/{k1}/g, data.k1 || "")
    .replace(/{k2}/g, data.k2 || "")
    .replace(/{k3}/g, data.k3 || "")
    .replace(/{luckyColor}/g, data.luckyColor || "");
}

// ============================================
// 점수 계산 및 보석 분석
// ============================================

// 퀴즈 답변을 기반으로 보석 점수 계산
function calculateGemScores(answers, userName, birthdate, gender) {
  const scores = {};
  
  // answers는 객체 { 0: 1, 1: 2, ... } 형태
  // 각 문항별로 보석에 점수 부여
  for (let questionId = 0; questionId < quizQuestions.length; questionId++) {
    const answerIndex = answers[questionId];
    
    // 답변이 없으면 건너뛰기
    if (answerIndex === undefined || answerIndex === null) {
      continue;
    }
    
    const gems = gemMapping[questionId];
    if (gems && gems[answerIndex] !== undefined) {
      const gemId = gems[answerIndex];
      
      // 보석 ID가 유효한지 확인
      if (!gemId || !GEMSTONES[gemId]) {
        console.warn(`Invalid gem ID: ${gemId} for question ${questionId}, answer ${answerIndex}`);
        continue;
      }
      
      // 가중치 계산 (일부 핵심 문항은 높은 가중치)
      let weight = 1.0;
      if ([0, 4, 9, 13].includes(questionId)) {
        weight = 1.3; // 기분, 가치관, 자화상, 집중 영역
      } else if ([1, 7, 12].includes(questionId)) {
        weight = 1.2; // 에너지, 위로, 키워드
      }
      
      scores[gemId] = (scores[gemId] || 0) + weight;
    }
  }
  
  // Tie-break: 생년월일, 성별을 활용한 미세 조정
  if (birthdate) {
    const birth = new Date(birthdate);
    const month = birth.getMonth() + 1;
    const dayOfWeek = birth.getDay();
    
    // 월에 따른 보정 (간단한 매핑, GEMSTONES에 존재하는 보석만 사용)
    const monthAdjustments = {
      1: "Garnet", 2: "Amethyst", 3: "Aquamarine", 4: "Diamond",
      5: "Emerald", 6: "Pearl", 7: "Ruby", 8: "Peridot",
      9: "Sapphire", 10: "Opal", 11: "Citrine", 12: "Turquoise"
    };
    const monthGemId = monthAdjustments[month];
    // 보석이 GEMSTONES에 존재하고 점수에 있을 때만 보정
    if (monthGemId && GEMSTONES[monthGemId] && scores[monthGemId] !== undefined) {
      scores[monthGemId] += 0.5;
    }
    
    // 요일에 따른 보정 (GEMSTONES에 존재하는 보석만 사용)
    const dayAdjustments = {
      0: "Moonstone", 1: "Ruby", 2: "Emerald", 3: "Sapphire",
      4: "Diamond", 5: "Amethyst", 6: "Moonstone"
    };
    const dayGemId = dayAdjustments[dayOfWeek];
    // 보석이 GEMSTONES에 존재하고 점수에 있을 때만 보정
    if (dayGemId && GEMSTONES[dayGemId] && scores[dayGemId] !== undefined) {
      scores[dayGemId] += 0.3;
    }
  }
  
  // 성별에 따른 미세 보정 (보석이 점수에 있을 때만)
  if (gender === "female") {
    if (scores["RoseQuartz"] !== undefined) scores["RoseQuartz"] += 0.2;
    if (scores["Pearl"] !== undefined) scores["Pearl"] += 0.2;
  } else if (gender === "male") {
    if (scores["BlackTourmaline"] !== undefined) scores["BlackTourmaline"] += 0.2;
    if (scores["Hematite"] !== undefined) scores["Hematite"] += 0.2;
  }
  
  console.log("Final scores:", scores);
  return scores;
}

// 점수에서 상위 보석 추출
function getTopGems(scores, count = 2) {
  const entries = Object.entries(scores);
  if (entries.length === 0) {
    // 기본 보석 반환 (점수가 없을 경우)
    return ["Diamond", "Emerald"].slice(0, count);
  }
  entries.sort((a, b) => b[1] - a[1]);
  const topGems = entries.slice(0, count).map(([gemId]) => gemId);
  
  // 보석이 2개 미만일 경우 기본 보석으로 채움
  while (topGems.length < count) {
    const defaultGems = ["Diamond", "Emerald", "Ruby", "Sapphire", "Amethyst"];
    for (const gem of defaultGems) {
      if (!topGems.includes(gem)) {
        topGems.push(gem);
        break;
      }
    }
  }
  
  return topGems.slice(0, count);
}

// ============================================
// 결과 생성 함수들
// ============================================

// 일일 운세 생성
function buildDailyFortune(rng, primaryGem, secondaryGem, answers, userName) {
  try {
    const primary = GEMSTONES[primaryGem];
    const secondary = GEMSTONES[secondaryGem];
    
    if (!primary || !secondary) {
      console.error("Invalid gem data:", { primaryGem, secondaryGem });
      return { error: "Invalid gem data" };
    }
    
    // 섹션 선택 (최소 2개 이상)
    const sectionOptions = ["love", "career", "finance", "health", "relationship", "creativity"];
    const sectionWeights = [1, 1, 1, 1, 0.8, 0.8];
    
    const firstSection = pickWeighted(rng, sectionOptions, sectionWeights);
    const selectedSections = [firstSection];
    
    // 두 번째 섹션 추가 (중복 제외)
    const remaining = sectionOptions.filter(s => s !== firstSection);
    if (remaining.length > 0) {
      selectedSections.push(pick(rng, remaining));
    }
    
    // 템플릿 선택 및 생성
    const fortune = {
      primaryGem: primaryGem,
      secondaryGem: secondaryGem,
      primaryName: primary.nameKo,
      secondaryName: secondary.nameKo,
      keywords: primary.keywords || [],
      sections: []
    };
    
    const sectionTitles = {
      love: STRINGS.sectionLove,
      career: STRINGS.sectionCareer,
      finance: STRINGS.sectionFinance,
      health: STRINGS.sectionHealth,
      relationship: STRINGS.sectionRelationship,
      creativity: STRINGS.sectionCreativity
    };
    
    selectedSections.forEach(sectionKey => {
      try {
        // TEMPLATES 객체 확인
        if (!TEMPLATES || typeof TEMPLATES !== "object") {
          console.error("TEMPLATES is not defined or invalid");
          return;
        }
        
        if (!TEMPLATES[sectionKey]) {
          console.error("Template section not found:", sectionKey);
          console.error("Available sections:", Object.keys(TEMPLATES));
          return;
        }
        
        if (!TEMPLATES[sectionKey].today) {
          console.error("Template today not found for section:", sectionKey);
          return;
        }
        
        const templates = TEMPLATES[sectionKey].today;
        if (!Array.isArray(templates) || templates.length === 0) {
          console.error("Templates array is empty or invalid:", sectionKey);
          return;
        }
        
        const template = pick(rng, templates);
        if (!template || typeof template !== "string") {
          console.error("Template is invalid:", sectionKey, template);
          return;
        }
        
        const text = replaceTemplate(template, {
          user: userName || "",
          gem: primary.nameKo || "",
          k1: (primary.keywords && primary.keywords[0]) || "",
          k2: (primary.keywords && primary.keywords[1]) || "",
          k3: (primary.keywords && primary.keywords[2]) || "",
          luckyColor: ""
        });
        
        if (text && text.trim().length > 0) {
          fortune.sections.push({
            title: sectionTitles[sectionKey] || sectionKey,
            content: text
          });
        }
      } catch (err) {
        console.error("Error processing section:", sectionKey, err);
        console.error("Error stack:", err.stack);
      }
    });
    
    // 섹션이 없으면 기본 섹션 추가
    if (fortune.sections.length === 0) {
      fortune.sections.push({
        title: STRINGS.sectionLove,
        content: `${userName || "당신"}님, ${primary.nameKo}의 에너지가 오늘 하루를 밝게 비춥니다.`
      });
    }
    
    // Lucky 값들
    fortune.luckyNumber = randInt(rng, 1, 99);
    fortune.luckyTime = formatTimeRange(randInt(rng, 6, 22));
    
    // Lucky Color (보석 팔레트와 조화)
    const colorPalette = [
      "#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A",
      "#98D8C8", "#F7DC6F", "#BB8FCE", "#85C1E2"
    ];
    fortune.luckyColor = pick(rng, colorPalette) || "#6366f1";
    
    // 추천 주얼리
    const metals = [STRINGS.metalSilver, STRINGS.metal14k, STRINGS.metal18k];
    const styles = [
      STRINGS.styleSolitaire, STRINGS.styleMinimal,
      STRINGS.styleVintage, STRINGS.styleBold,
      STRINGS.styleDelicate, STRINGS.styleStatement
    ];
    
    const selectedMetal = pick(rng, metals) || STRINGS.metalSilver;
    const selectedStyle = pick(rng, styles) || STRINGS.styleMinimal;
    
    fortune.jewelry = {
      gem: primary.nameKo,
      metal: selectedMetal,
      style: selectedStyle,
      description: `${primary.nameKo}와 ${selectedMetal}의 ${selectedStyle} 스타일이 당신에게 잘 어울립니다.`
    };
    
    return fortune;
  } catch (error) {
    console.error("Error in buildDailyFortune:", error);
    return { 
      error: "운세 생성 중 오류가 발생했습니다.",
      primaryName: GEMSTONES[primaryGem]?.nameKo || primaryGem,
      secondaryName: GEMSTONES[secondaryGem]?.nameKo || secondaryGem,
      sections: [{
        title: "오늘",
        content: "운세를 생성하는 중 오류가 발생했습니다."
      }]
    };
  }
}

// 주간 운세 생성
function buildWeeklyFortune(rng, primaryGem, secondaryGem, answers, userName) {
  try {
    const primary = GEMSTONES[primaryGem];
    const secondary = GEMSTONES[secondaryGem];
    
    if (!primary || !secondary) {
      console.error("Invalid gem data:", { primaryGem, secondaryGem });
      return { error: "Invalid gem data" };
    }
  
    const sections = ["love", "career", "finance", "health"];
    const selectedSections = [];
    
    // 2-3개 섹션 선택
    const numSections = randInt(rng, 2, 3);
    const shuffled = [...sections].sort(() => rng() - 0.5);
    
    for (let i = 0; i < numSections && i < shuffled.length; i++) {
      selectedSections.push(shuffled[i]);
    }
    
    const fortune = {
      primaryGem: primaryGem,
      secondaryGem: secondaryGem,
      primaryName: primary.nameKo,
      secondaryName: secondary.nameKo,
      keywords: primary.keywords || [],
      sections: []
    };
    
    const sectionTitles = {
      love: STRINGS.sectionLove,
      career: STRINGS.sectionCareer,
      finance: STRINGS.sectionFinance,
      health: STRINGS.sectionHealth,
      relationship: STRINGS.sectionRelationship,
      creativity: STRINGS.sectionCreativity
    };
    
    selectedSections.forEach(sectionKey => {
      try {
        if (!TEMPLATES[sectionKey] || !TEMPLATES[sectionKey].weekly) {
          console.error("Template not found:", sectionKey, "weekly");
          return;
        }
        
        const templates = TEMPLATES[sectionKey].weekly;
        if (!templates || templates.length === 0) {
          console.error("Templates array is empty:", sectionKey, "weekly");
          return;
        }
        
        const template = pick(rng, templates);
        if (!template) {
          console.error("Template is null:", sectionKey);
          return;
        }
        
        const text = replaceTemplate(template, {
          user: userName || "",
          gem: primary.nameKo || "",
          k1: (primary.keywords && primary.keywords[0]) || "",
          k2: (primary.keywords && primary.keywords[1]) || "",
          k3: (primary.keywords && primary.keywords[2]) || "",
          luckyColor: ""
        });
        
        fortune.sections.push({
          title: sectionTitles[sectionKey] || sectionKey,
          content: text || "내용을 생성할 수 없습니다."
        });
      } catch (err) {
        console.error("Error processing section:", sectionKey, err);
      }
    });
    
    // 섹션이 없으면 기본 섹션 추가
    if (fortune.sections.length === 0) {
      fortune.sections.push({
        title: STRINGS.sectionCareer,
        content: `${userName || "당신"}님, ${primary.nameKo}의 에너지가 이번 주를 밝게 비춥니다.`
      });
    }
    
    fortune.luckyNumber = randInt(rng, 1, 99);
    fortune.luckyTime = formatTimeRange(randInt(rng, 6, 22));
    fortune.luckyColor = pick(rng, [
      "#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A",
      "#98D8C8", "#F7DC6F", "#BB8FCE", "#85C1E2"
    ]) || "#6366f1";
    
    const metals = [STRINGS.metalSilver, STRINGS.metal14k, STRINGS.metal18k];
    const styles = [
      STRINGS.styleSolitaire, STRINGS.styleMinimal,
      STRINGS.styleVintage, STRINGS.styleBold
    ];
    
    const selectedMetal = pick(rng, metals) || STRINGS.metalSilver;
    const selectedStyle = pick(rng, styles) || STRINGS.styleMinimal;
    
    fortune.jewelry = {
      gem: primary.nameKo,
      metal: selectedMetal,
      style: selectedStyle,
      description: `이번 주에는 ${primary.nameKo} ${selectedStyle} 스타일이 특히 유리합니다.`
    };
    
    return fortune;
  } catch (error) {
    console.error("Error in buildWeeklyFortune:", error);
    return { 
      error: "운세 생성 중 오류가 발생했습니다.",
      primaryName: GEMSTONES[primaryGem]?.nameKo || primaryGem,
      secondaryName: GEMSTONES[secondaryGem]?.nameKo || secondaryGem,
      sections: [{
        title: "다음주",
        content: "운세를 생성하는 중 오류가 발생했습니다."
      }]
    };
  }
}

// 월별 운세 생성
function buildMonthlyFortune(rng, primaryGem, secondaryGem, answers, userName) {
  try {
    const primary = GEMSTONES[primaryGem];
    const secondary = GEMSTONES[secondaryGem];
    
    if (!primary || !secondary) {
      console.error("Invalid gem data:", { primaryGem, secondaryGem });
      return { error: "Invalid gem data" };
    }
  
    const sections = ["love", "career", "finance", "health", "relationship"];
    const selectedSections = [];
    
    const numSections = randInt(rng, 2, 3);
    const shuffled = [...sections].sort(() => rng() - 0.5);
    
    for (let i = 0; i < numSections && i < shuffled.length; i++) {
      selectedSections.push(shuffled[i]);
    }
    
    const fortune = {
      primaryGem: primaryGem,
      secondaryGem: secondaryGem,
      primaryName: primary.nameKo,
      secondaryName: secondary.nameKo,
      keywords: primary.keywords || [],
      sections: []
    };
    
    const sectionTitles = {
      love: STRINGS.sectionLove,
      career: STRINGS.sectionCareer,
      finance: STRINGS.sectionFinance,
      health: STRINGS.sectionHealth,
      relationship: STRINGS.sectionRelationship,
      creativity: STRINGS.sectionCreativity
    };
    
    selectedSections.forEach(sectionKey => {
      try {
        if (!TEMPLATES[sectionKey] || !TEMPLATES[sectionKey].monthly) {
          console.error("Template not found:", sectionKey, "monthly");
          return;
        }
        
        const templates = TEMPLATES[sectionKey].monthly;
        if (!templates || templates.length === 0) {
          console.error("Templates array is empty:", sectionKey, "monthly");
          return;
        }
        
        const template = pick(rng, templates);
        if (!template) {
          console.error("Template is null:", sectionKey);
          return;
        }
        
        const text = replaceTemplate(template, {
          user: userName || "",
          gem: primary.nameKo || "",
          k1: (primary.keywords && primary.keywords[0]) || "",
          k2: (primary.keywords && primary.keywords[1]) || "",
          k3: (primary.keywords && primary.keywords[2]) || "",
          luckyColor: ""
        });
        
        fortune.sections.push({
          title: sectionTitles[sectionKey] || sectionKey,
          content: text || "내용을 생성할 수 없습니다."
        });
      } catch (err) {
        console.error("Error processing section:", sectionKey, err);
      }
    });
    
    // 섹션이 없으면 기본 섹션 추가
    if (fortune.sections.length === 0) {
      fortune.sections.push({
        title: STRINGS.sectionFinance,
        content: `${userName || "당신"}님, ${primary.nameKo}의 에너지가 이번 달을 밝게 비춥니다.`
      });
    }
    
    fortune.luckyNumber = randInt(rng, 1, 99);
    fortune.luckyTime = formatTimeRange(randInt(rng, 6, 22));
    fortune.luckyColor = pick(rng, [
      "#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A"
    ]) || "#6366f1";
    
    const metals = [STRINGS.metalSilver, STRINGS.metal14k, STRINGS.metal18k];
    const styles = [
      STRINGS.styleSolitaire, STRINGS.styleMinimal,
      STRINGS.styleVintage, STRINGS.styleBold
    ];
    
    const selectedMetal = pick(rng, metals) || STRINGS.metalSilver;
    const selectedStyle = pick(rng, styles) || STRINGS.styleMinimal;
    
    fortune.jewelry = {
      gem: primary.nameKo,
      metal: selectedMetal,
      style: selectedStyle,
      description: `이번 달에는 ${primary.nameKo}와 조화로운 ${selectedStyle} 디자인을 추천합니다.`
    };
    
    return fortune;
  } catch (error) {
    console.error("Error in buildMonthlyFortune:", error);
    return { 
      error: "운세 생성 중 오류가 발생했습니다.",
      primaryName: GEMSTONES[primaryGem]?.nameKo || primaryGem,
      secondaryName: GEMSTONES[secondaryGem]?.nameKo || secondaryGem,
      sections: [{
        title: "월별",
        content: "운세를 생성하는 중 오류가 발생했습니다."
      }]
    };
  }
}

// 인생 단계별 운세 생성 (5단계 모두)
function buildLifeStageFortunes(rng, primaryGem, secondaryGem, answers, userName, birthdate) {
  try {
    const primary = GEMSTONES[primaryGem];
    if (!primary) {
      console.error("Invalid primary gem:", primaryGem);
      return {};
    }
    
    const age = ageFromBirthdate(birthdate);
    const currentStage = getLifeStage(age);
    
    const stages = ["child", "teen", "young", "middle", "senior"];
    const fortunes = {};
    
    stages.forEach(stage => {
      try {
        const advice = LIFE_STAGE_ADVICE[stage];
        
        if (!advice) {
          console.error("Life stage advice not found:", stage);
          return;
        }
        
        // 템플릿 선택 (love 또는 career 중 하나)
        const sectionKey = pick(rng, ["love", "career"]);
        if (!TEMPLATES[sectionKey] || !TEMPLATES[sectionKey].lifestage) {
          console.error("Template not found:", sectionKey, "lifestage");
          return;
        }
        
        const templates = TEMPLATES[sectionKey].lifestage;
        if (!templates || templates.length === 0) {
          console.error("Templates array is empty:", sectionKey, "lifestage");
          return;
        }
        
        const template = pick(rng, templates);
        if (!template) {
          console.error("Template is null:", sectionKey);
          return;
        }
        
        const text = replaceTemplate(template, {
          user: userName || "",
          gem: primary.nameKo || "",
          k1: (primary.keywords && primary.keywords[0]) || "",
          k2: (primary.keywords && primary.keywords[1]) || "",
          k3: (primary.keywords && primary.keywords[2]) || "",
          luckyColor: ""
        });
        
        const advantages = advice.advantages && advice.advantages.length > 0 
          ? pick(rng, advice.advantages) 
          : "이 시기의 장점을 살려 나가세요.";
        const cautions = advice.cautions && advice.cautions.length > 0
          ? pick(rng, advice.cautions)
          : "주의를 기울이세요.";
        const tips = advice.tips && advice.tips.length > 0
          ? pick(rng, advice.tips)
          : "건강한 생활을 유지하세요.";
        
        fortunes[stage] = {
          name: advice.name,
          gem: primary.nameKo,
          content: text || `${primary.nameKo}의 조언입니다.`,
          advantages: advantages,
          cautions: cautions,
          tips: tips,
          isCurrent: stage === currentStage
        };
      } catch (err) {
        console.error("Error processing life stage:", stage, err);
      }
    });
    
    return fortunes;
  } catch (error) {
    console.error("Error in buildLifeStageFortunes:", error);
    return {};
  }
}

// ============================================
// 보석 SVG 생성 함수
// ============================================

function createGemSvg(gemId, size = 120) {
  const gem = GEMSTONES[gemId];
  if (!gem) return "";
  
  const palette = gem.palette;
  
  // 간단한 다각형 스타일 SVG
  const svg = `
    <svg width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad-${gemId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${palette.gradientFrom};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${palette.gradientTo};stop-opacity:1" />
        </linearGradient>
      </defs>
      <polygon points="50,10 85,30 85,70 50,90 15,70 15,30" 
               fill="url(#grad-${gemId})" 
               stroke="${palette.primary}" 
               stroke-width="2"
               class="sparkle">
        <animate attributeName="opacity" values="1;0.7;1" dur="3s" repeatCount="indefinite" />
      </polygon>
      <circle cx="50" cy="50" r="8" fill="${palette.primary}" opacity="0.6">
        <animate attributeName="r" values="8;12;8" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  `;
  
  return svg;
}

// ============================================
// 앱 상태 관리
// ============================================

const AppState = {
  currentStep: "hero", // hero, form, quiz, results
  currentQuestion: 0,
  answers: {},
  userData: {
    userName: "",
    birthdate: "",
    gender: ""
  },
  results: null,
  currentTab: "today"
};

// ============================================
// UI 렌더링 함수들
// ============================================

// 섹션 표시/숨김
function showSection(sectionId) {
  document.querySelectorAll("section").forEach(section => {
    section.classList.add("hidden");
  });
  const section = document.getElementById(sectionId);
  if (section) {
    section.classList.remove("hidden");
  }
}

// 토스트 메시지 표시
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  toast.classList.add("show");
  
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => {
      toast.classList.add("hidden");
    }, 300);
  }, 2000);
}

// 진행바 업데이트
function updateProgress() {
  const current = AppState.currentQuestion;
  const total = quizQuestions.length;
  // 현재 질문 번호 표시 (1부터 시작)
  const progress = ((current + 1) / total) * 100;
  document.getElementById("progressFill").style.width = `${progress}%`;
  document.getElementById("currentQuestion").textContent = current + 1;
  document.getElementById("totalQuestions").textContent = total;
}

// 퀴즈 화면 렌더링
function renderQuiz() {
  // 모든 질문을 완료했는지 확인
  if (AppState.currentQuestion >= quizQuestions.length) {
    generateResults();
    return;
  }
  
  const question = quizQuestions[AppState.currentQuestion];
  if (!question) {
    console.error("Question not found:", AppState.currentQuestion);
    return;
  }
  
  document.getElementById("questionTitle").textContent = question.question;
  
  const optionsContainer = document.getElementById("optionsContainer");
  optionsContainer.innerHTML = "";
  
  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-btn";
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", AppState.answers[question.id] === index ? "true" : "false");
    button.textContent = option;
    
    if (AppState.answers[question.id] === index) {
      button.classList.add("selected");
    }
    
    button.addEventListener("click", () => {
      // 다른 선택 해제
      optionsContainer.querySelectorAll(".option-btn").forEach(btn => {
        btn.classList.remove("selected");
        btn.setAttribute("aria-checked", "false");
      });
      
      // 현재 선택
      button.classList.add("selected");
      button.setAttribute("aria-checked", "true");
      AppState.answers[question.id] = index;
      
      // localStorage에 저장
      saveProgress();
      
      // 다음 버튼 활성화
      const nextBtn = document.getElementById("nextBtn");
      if (nextBtn) {
        nextBtn.disabled = false;
      }
      
      // 마지막 질문이면 자동으로 결과 생성할 수도 있음 (선택사항)
      // if (AppState.currentQuestion === quizQuestions.length - 1) {
      //   setTimeout(() => {
      //     AppState.currentQuestion++;
      //     generateResults();
      //   }, 500);
      // }
    });
    
    optionsContainer.appendChild(button);
  });
  
  // 이전/다음 버튼 상태 업데이트
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  
  if (prevBtn) {
    prevBtn.disabled = AppState.currentQuestion === 0;
  }
  
  if (nextBtn) {
    // 마지막 질문일 때 버튼 텍스트 변경
    if (AppState.currentQuestion === quizQuestions.length - 1) {
      nextBtn.textContent = "결과 보기";
    } else {
      nextBtn.textContent = STRINGS.next;
    }
    nextBtn.disabled = AppState.answers[question.id] === undefined;
  }
  
  updateProgress();
}

// 결과 생성 (메인 로직)
function generateResults() {
  try {
    console.log("generateResults called");
    console.log("AppState.userData:", AppState.userData);
    console.log("AppState.answers:", AppState.answers);
    console.log("AppState.currentQuestion:", AppState.currentQuestion);
    console.log("quizQuestions.length:", quizQuestions.length);
    
    const { userName, birthdate, gender } = AppState.userData;
    
    // 필수 데이터 검증
    if (!userName || !birthdate) {
      console.error("Missing user data:", { userName, birthdate });
      showToast("사용자 정보가 누락되었습니다.");
      return;
    }
    
    // 모든 질문에 답했는지 확인 (15개 질문)
    const answeredCount = Object.keys(AppState.answers).length;
    console.log("Answered questions:", answeredCount, "Total:", quizQuestions.length);
    
    if (answeredCount < quizQuestions.length) {
      // 모든 질문에 답하지 않았으면 누락된 질문 확인
      const missingQuestions = [];
      for (let i = 0; i < quizQuestions.length; i++) {
        if (AppState.answers[i] === undefined) {
          missingQuestions.push(i + 1);
        }
      }
      console.error("Missing answers for questions:", missingQuestions);
      showToast(`모든 질문에 답해주세요. (${missingQuestions.length}개 남음)`);
      return;
    }
    
    const today = getTodayString();
    
    // 시드 생성 (이름 + 생년월일 + 오늘 날짜) - 결정적 랜덤을 위해
    const seedStr = `${userName}${birthdate}${today}`;
    const seed = seedFromString(seedStr);
    
    // 보석 점수 계산
    const scores = calculateGemScores(AppState.answers, userName, birthdate, gender);
    console.log("Calculated scores:", scores);
    
    const topGems = getTopGems(scores, 2);
    console.log("Top gems:", topGems);
    
    if (!topGems || topGems.length < 2) {
      showToast("보석을 계산할 수 없습니다.");
      console.error("Failed to get top gems:", topGems);
      return;
    }
    
    const [primaryGem, secondaryGem] = topGems;
    
    // 보석 데이터 검증
    if (!primaryGem || !secondaryGem) {
      showToast("보석을 찾을 수 없습니다.");
      console.error("Invalid gems:", primaryGem, secondaryGem);
      return;
    }
    
    if (!GEMSTONES[primaryGem] || !GEMSTONES[secondaryGem]) {
      showToast("보석 데이터를 찾을 수 없습니다.");
      console.error("GEMSTONES not found:", primaryGem, secondaryGem);
      console.error("Available gems:", Object.keys(GEMSTONES));
      return;
    }
    
    console.log("Primary gem:", primaryGem, GEMSTONES[primaryGem]);
    console.log("Secondary gem:", secondaryGem, GEMSTONES[secondaryGem]);
    
    // 각 운세별 독립적인 시드 생성 (오늘/주간/월별/인생단계가 다르게 나오도록)
    const weekInfo = getWeekInfo(new Date());
    const month = new Date().getMonth() + 1;
    const year = new Date().getFullYear();
    
    const dailySeed = seedFromString(`${seedStr}`);
    const weeklySeed = seedFromString(`${userName}${birthdate}${year}W${weekInfo}`);
    const monthlySeed = seedFromString(`${userName}${birthdate}${year}M${month}`);
    const lifestageSeed = seedFromString(`${userName}${birthdate}LIFE`);
    
    // 각 운세 생성 (독립적인 RNG 인스턴스 사용)
    const dailyRng = mulberry32(dailySeed);
    const weeklyRng = mulberry32(weeklySeed);
    const monthlyRng = mulberry32(monthlySeed);
    const lifestageRng = mulberry32(lifestageSeed);
    
    console.log("Generating fortunes...");
    
    // 결과 생성 (각 함수에서 에러가 발생해도 계속 진행)
    let dailyFortune, weeklyFortune, monthlyFortune, lifestageFortunes;
    
    try {
      dailyFortune = buildDailyFortune(dailyRng, primaryGem, secondaryGem, AppState.answers, userName);
      console.log("Daily fortune:", dailyFortune);
    } catch (err) {
      console.error("Error building daily fortune:", err);
      dailyFortune = {
        error: "오늘의 운세를 생성할 수 없습니다.",
        primaryName: GEMSTONES[primaryGem]?.nameKo || primaryGem,
        sections: [{ title: "오늘", content: "운세를 생성하는 중 오류가 발생했습니다." }]
      };
    }
    
    try {
      weeklyFortune = buildWeeklyFortune(weeklyRng, primaryGem, secondaryGem, AppState.answers, userName);
      console.log("Weekly fortune:", weeklyFortune);
    } catch (err) {
      console.error("Error building weekly fortune:", err);
      weeklyFortune = {
        error: "주간 운세를 생성할 수 없습니다.",
        primaryName: GEMSTONES[primaryGem]?.nameKo || primaryGem,
        sections: [{ title: "다음주", content: "운세를 생성하는 중 오류가 발생했습니다." }]
      };
    }
    
    try {
      monthlyFortune = buildMonthlyFortune(monthlyRng, primaryGem, secondaryGem, AppState.answers, userName);
      console.log("Monthly fortune:", monthlyFortune);
    } catch (err) {
      console.error("Error building monthly fortune:", err);
      monthlyFortune = {
        error: "월별 운세를 생성할 수 없습니다.",
        primaryName: GEMSTONES[primaryGem]?.nameKo || primaryGem,
        sections: [{ title: "월별", content: "운세를 생성하는 중 오류가 발생했습니다." }]
      };
    }
    
    try {
      lifestageFortunes = buildLifeStageFortunes(lifestageRng, primaryGem, secondaryGem, AppState.answers, userName, birthdate);
      console.log("Life stage fortunes:", lifestageFortunes);
    } catch (err) {
      console.error("Error building life stage fortunes:", err);
      lifestageFortunes = {};
    }
    
    console.log("All fortunes generated successfully");
    
    // 결과 저장
    AppState.results = {
      primaryGem,
      secondaryGem,
      today: dailyFortune,
      weekly: weeklyFortune,
      monthly: monthlyFortune,
      lifestages: lifestageFortunes
    };
    
    console.log("Results saved to AppState.results:", AppState.results);
    
    // 결과 저장
    saveProgress();
    
    // 결과 화면 렌더링
    console.log("Rendering results...");
    try {
      renderResults();
      showSection("resultsSection");
      AppState.currentStep = "results";
      saveProgress();
      
      // 결과 섹션으로 스크롤
      setTimeout(() => {
        const resultsSection = document.getElementById("resultsSection");
        if (resultsSection) {
          resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 200);
      
      console.log("Results generation and rendering completed!");
    } catch (renderError) {
      console.error("Error rendering results:", renderError);
      showToast("결과를 표시하는 중 오류가 발생했습니다.");
    }
    
  } catch (error) {
    console.error("Error generating results:", error);
    console.error("Error stack:", error.stack);
    showToast("결과 생성 중 오류가 발생했습니다: " + (error.message || "알 수 없는 오류"));
  }
}

// 결과 화면 렌더링
function renderResults() {
  if (!AppState.results) {
    console.error("AppState.results is null");
    showToast("결과 데이터가 없습니다.");
    return;
  }
  
  try {
    const { primaryGem, secondaryGem } = AppState.results;
    
    if (!primaryGem || !secondaryGem) {
      console.error("Gems are missing:", { primaryGem, secondaryGem });
      showToast("보석 정보가 없습니다.");
      return;
    }
    
    const primary = GEMSTONES[primaryGem];
    const secondary = GEMSTONES[secondaryGem];
    
    if (!primary || !secondary) {
      console.error("GEMSTONES not found:", { primaryGem, secondaryGem });
      console.error("Available gems:", Object.keys(GEMSTONES));
      showToast("보석 정보를 불러올 수 없습니다.");
      return;
    }
    
    // 보석 SVG
    const svgContainer = document.getElementById("primaryGemSvg");
    if (svgContainer) {
      try {
        svgContainer.innerHTML = createGemSvg(primaryGem);
      } catch (err) {
        console.error("Error creating SVG:", err);
        svgContainer.innerHTML = `<div style="width: 120px; height: 120px; background: ${primary.palette?.primary || '#6366f1'}; border-radius: 50%;"></div>`;
      }
    }
    
    // 보석 배지
    const primaryBadge = document.getElementById("primaryGemBadge");
    const secondaryBadge = document.getElementById("secondaryGemBadge");
    if (primaryBadge) primaryBadge.textContent = primary.nameKo || primaryGem;
    if (secondaryBadge) secondaryBadge.textContent = secondary.nameKo || secondaryGem;
    
    // 키워드
    const keywordsContainer = document.getElementById("keywordsContainer");
    if (keywordsContainer) {
      keywordsContainer.innerHTML = "";
      const keywords = primary.keywords || [];
      if (keywords.length > 0) {
        keywords.forEach(keyword => {
          if (keyword) {
            const chip = document.createElement("span");
            chip.className = "keyword-chip";
            chip.textContent = keyword;
            keywordsContainer.appendChild(chip);
          }
        });
      } else {
        // 키워드가 없으면 기본값
        const defaultChips = ["운세", "보석", "행운"];
        defaultChips.forEach(keyword => {
          const chip = document.createElement("span");
          chip.className = "keyword-chip";
          chip.textContent = keyword;
          keywordsContainer.appendChild(chip);
        });
      }
    }
    
    // 탭 콘텐츠 렌더링
    try {
      renderTabContent("today");
    } catch (err) {
      console.error("Error rendering today tab:", err);
    }
    
    try {
      renderTabContent("weekly");
    } catch (err) {
      console.error("Error rendering weekly tab:", err);
    }
    
    try {
      renderTabContent("monthly");
    } catch (err) {
      console.error("Error rendering monthly tab:", err);
    }
    
    try {
      renderTabContent("lifestages");
    } catch (err) {
      console.error("Error rendering lifestages tab:", err);
    }
    
    // 저장된 탭 또는 첫 번째 탭 활성화
    const savedTab = AppState.currentTab || "today";
    switchTab(savedTab);
    
    console.log("Results rendered successfully");
    
  } catch (error) {
    console.error("Error rendering results:", error);
    console.error("Error stack:", error.stack);
    showToast("결과를 표시하는 중 오류가 발생했습니다: " + (error.message || ""));
  }
}

// 탭 콘텐츠 렌더링
function renderTabContent(tabName) {
  try {
    const tabPane = document.getElementById(`tab-${tabName}`);
    if (!tabPane || !AppState.results) {
      console.error("Tab pane or results not found:", tabName);
      return;
    }
    
    let fortune = AppState.results[tabName];
    if (tabName === "lifestages") {
      renderLifeStagesTab(tabPane);
      return;
    }
    
    if (!fortune) {
      console.error("Fortune not found for tab:", tabName);
      tabPane.innerHTML = "<p>결과를 생성할 수 없습니다.</p>";
      return;
    }
    
    if (fortune.error) {
      console.error("Fortune has error:", fortune.error);
      tabPane.innerHTML = `<p>${fortune.error}</p>`;
      return;
    }
    
    let html = '<div class="fortune-card">';
    
    // 섹션들
    if (fortune.sections && fortune.sections.length > 0) {
      fortune.sections.forEach(section => {
        if (section && section.title && section.content) {
          html += `
            <div class="fortune-section">
              <h4 class="section-title">${section.title}</h4>
              <p class="section-content">${section.content}</p>
            </div>
          `;
        }
      });
    } else {
      // 섹션이 없으면 기본 메시지
      html += `
        <div class="fortune-section">
          <h4 class="section-title">${tabName === "today" ? "오늘" : tabName === "weekly" ? "다음주" : "월별"}</h4>
          <p class="section-content">운세를 생성하는 중입니다.</p>
        </div>
      `;
    }
    
    // Lucky 정보
    html += `
      <div class="lucky-info">
        <div class="lucky-item">
          <div class="lucky-label">${STRINGS.luckyColor}</div>
          <div class="lucky-value" style="color: ${fortune.luckyColor || "#6366f1"}">●</div>
        </div>
        <div class="lucky-item">
          <div class="lucky-label">${STRINGS.luckyNumber}</div>
          <div class="lucky-value">${fortune.luckyNumber || "?"}</div>
        </div>
        <div class="lucky-item">
          <div class="lucky-label">${STRINGS.luckyTime}</div>
          <div class="lucky-value">${fortune.luckyTime || "오후 3시"}</div>
        </div>
      </div>
    `;
    
    // 주얼리 추천
    if (fortune.jewelry && fortune.jewelry.description) {
      html += `
        <div class="jewelry-recommendation">
          <div class="jewelry-title">${STRINGS.jewelryRecommendation}</div>
          <div class="jewelry-desc">${fortune.jewelry.description}</div>
        </div>
      `;
    }
    
    html += '</div>';
    tabPane.innerHTML = html;
  } catch (error) {
    console.error("Error rendering tab content:", tabName, error);
    const tabPane = document.getElementById(`tab-${tabName}`);
    if (tabPane) {
      tabPane.innerHTML = "<p>결과를 표시하는 중 오류가 발생했습니다.</p>";
    }
  }
}

// 인생 단계 탭 렌더링
function renderLifeStagesTab(tabPane) {
  const lifestages = AppState.results.lifestages;
  if (!lifestages) {
    tabPane.innerHTML = "<p>결과를 생성할 수 없습니다.</p>";
    return;
  }
  
  let html = '<div class="lifestage-grid">';
  
  const stages = ["child", "teen", "young", "middle", "senior"];
  stages.forEach(stage => {
    const data = lifestages[stage];
    if (!data) return;
    
    const currentClass = data.isCurrent ? " current" : "";
    html += `
      <div class="lifestage-card${currentClass}">
        <h4 class="lifestage-title">${data.name}${data.isCurrent ? " (현재)" : ""}</h4>
        <div class="lifestage-content">
          <p><strong>${data.gem}의 조언:</strong></p>
          <p>${data.content}</p>
          <p><strong>장점:</strong> ${data.advantages}</p>
          <p><strong>주의사항:</strong> ${data.cautions}</p>
          <p><strong>팁:</strong> ${data.tips}</p>
        </div>
      </div>
    `;
  });
  
  html += '</div>';
  tabPane.innerHTML = html;
}

// 탭 전환
function switchTab(tabName) {
  // 탭 버튼 업데이트
  document.querySelectorAll(".tab-btn").forEach(btn => {
    const isActive = btn.dataset.tab === tabName;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive);
  });
  
  // 탭 콘텐츠 업데이트 (페이드 애니메이션)
  document.querySelectorAll(".tab-pane").forEach(pane => {
    if (pane.id === `tab-${tabName}`) {
      pane.classList.add("active");
    } else {
      pane.classList.remove("active");
    }
  });
  
  AppState.currentTab = tabName;
  saveProgress(); // 현재 탭 저장
  
  // 탭 전환 시 스크롤 (모바일 대응)
  const activePane = document.getElementById(`tab-${tabName}`);
  if (activePane) {
    setTimeout(() => {
      activePane.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 100);
  }
}

// 결과 복사
function copyResultToClipboard() {
  if (!AppState.results) return;
  
  const fortune = AppState.results[AppState.currentTab];
  if (!fortune || fortune.error) {
    showToast("복사할 결과가 없습니다.");
    return;
  }
  
  let text = `💎 ${AppState.results.primaryGem} 운세\n\n`;
  text += `대표 보석: ${fortune.primaryName}\n`;
  text += `보조 보석: ${fortune.secondaryName}\n`;
  text += `키워드: ${fortune.keywords.join(", ")}\n\n`;
  
  fortune.sections.forEach(section => {
    text += `${section.title}\n${section.content}\n\n`;
  });
  
  text += `럭키 컬러: ${fortune.luckyColor}\n`;
  text += `럭키 넘버: ${fortune.luckyNumber}\n`;
  text += `럭키 타임: ${fortune.luckyTime}\n\n`;
  
  if (fortune.jewelry) {
    text += `추천 주얼리: ${fortune.jewelry.description}\n`;
  }
  
  navigator.clipboard.writeText(text).then(() => {
    showToast(STRINGS.copySuccess);
  }).catch(() => {
    showToast("복사에 실패했습니다.");
  });
}

// 앱 주소 공유
async function shareApp() {
  const url = window.location.href;
  
  if (navigator.share) {
    try {
      await navigator.share({
        title: STRINGS.appName,
        text: STRINGS.appDescription,
        url: url
      });
      showToast(STRINGS.shareSuccess);
    } catch (error) {
      // 사용자가 공유를 취소한 경우
      if (error.name !== "AbortError") {
        copyUrlToClipboard();
      }
    }
  } else {
    copyUrlToClipboard();
  }
}

// URL 복사
function copyUrlToClipboard() {
  const url = window.location.href;
  navigator.clipboard.writeText(url).then(() => {
    showToast(STRINGS.shareSuccess);
  }).catch(() => {
    showToast(STRINGS.shareError);
  });
}

// ============================================
// localStorage 관리
// ============================================

function saveProgress() {
  try {
    const data = {
      answers: AppState.answers,
      currentQuestion: AppState.currentQuestion,
      userData: AppState.userData,
      currentTab: AppState.currentTab,
      theme: document.documentElement.getAttribute("data-theme") || "light",
      timestamp: new Date().toISOString()
    };
    localStorage.setItem("gemFortuneProgress", JSON.stringify(data));
  } catch (error) {
    console.error("Failed to save progress:", error);
  }
}

function loadProgress() {
  const saved = localStorage.getItem("gemFortuneProgress");
  if (saved) {
    try {
      const data = JSON.parse(saved);
      AppState.answers = data.answers || {};
      AppState.currentQuestion = data.currentQuestion || 0;
      AppState.userData = data.userData || AppState.userData;
      AppState.currentTab = data.currentTab || "today";
      
      // 테마 복원
      if (data.theme) {
        document.documentElement.setAttribute("data-theme", data.theme);
        updateThemeIcon(data.theme);
      }
      
      // 폼 데이터 복원
      if (data.userData) {
        if (data.userData.userName) {
          const userNameInput = document.getElementById("userName");
          if (userNameInput) userNameInput.value = data.userData.userName;
        }
        if (data.userData.birthdate) {
          const birthdateInput = document.getElementById("birthdate");
          const birthdatePicker = document.getElementById("birthdatePicker");
          if (birthdateInput) birthdateInput.value = data.userData.birthdate;
          if (birthdatePicker) {
            birthdatePicker.value = data.userData.birthdate;
            birthdatePicker.max = getTodayString();
          }
        }
        if (data.userData.gender) {
          const genderSelect = document.getElementById("gender");
          if (genderSelect) genderSelect.value = data.userData.gender;
        }
      }
    } catch (e) {
      console.error("Failed to load progress:", e);
    }
  }
}

function clearProgress() {
  localStorage.removeItem("gemFortuneProgress");
  AppState.answers = {};
  AppState.currentQuestion = 0;
  AppState.results = null;
}

// ============================================
// 테마 관리
// ============================================

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const newTheme = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", newTheme);
  updateThemeIcon(newTheme);
  saveProgress();
}

function updateThemeIcon(theme) {
  const icon = document.querySelector(".theme-icon");
  if (icon) {
    icon.textContent = theme === "light" ? "🌙" : "☀️";
  }
}

// ============================================
// 폼 검증
// ============================================

function validateForm() {
  const userName = document.getElementById("userName").value.trim();
  const birthdateInput = document.getElementById("birthdate").value.trim();
  
  let isValid = true;
  
  // 이름 검증
  if (!userName) {
    document.getElementById("userNameError").textContent = STRINGS.errorRequired;
    isValid = false;
  } else {
    document.getElementById("userNameError").textContent = "";
  }
  
  // 생년월일 검증 (YYYY-MM-DD 형식)
  if (!birthdateInput) {
    document.getElementById("birthdateError").textContent = STRINGS.errorRequired;
    isValid = false;
  } else {
    // 날짜 형식 검증 (YYYY-MM-DD)
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    if (!datePattern.test(birthdateInput)) {
      document.getElementById("birthdateError").textContent = "YYYY-MM-DD 형식으로 입력하세요 (예: 1990-01-15)";
      isValid = false;
    } else {
      const birth = new Date(birthdateInput);
      const today = new Date();
      today.setHours(23, 59, 59, 999); // 오늘의 끝으로 설정
      
      // 유효한 날짜인지 확인
      if (isNaN(birth.getTime())) {
        document.getElementById("birthdateError").textContent = "유효한 날짜를 입력하세요.";
        isValid = false;
      } else if (birth > today) {
        document.getElementById("birthdateError").textContent = STRINGS.errorFutureDate;
        isValid = false;
      } else {
        // 최소 나이 확인 (예: 1900년 이후)
        const minDate = new Date("1900-01-01");
        if (birth < minDate) {
          document.getElementById("birthdateError").textContent = "1900년 이후의 날짜를 입력하세요.";
          isValid = false;
        } else {
          document.getElementById("birthdateError").textContent = "";
        }
      }
    }
  }
  
  return isValid;
}

// ============================================
// 이벤트 리스너
// ============================================

function initEventListeners() {
  // 시작하기 버튼
  document.getElementById("startBtn").addEventListener("click", () => {
    // 퀴즈 상태 초기화
    AppState.currentStep = "form";
    AppState.currentQuestion = 0;
    AppState.answers = {};
    AppState.results = null;
    
    // 폼 초기화
    const userNameInput = document.getElementById("userName");
    const birthdateInput = document.getElementById("birthdate");
    const genderSelect = document.getElementById("gender");
    
    if (userNameInput) userNameInput.value = "";
    if (birthdateInput) birthdateInput.value = "";
    if (genderSelect) genderSelect.value = "";
    
    // 에러 메시지 클리어
    const userNameError = document.getElementById("userNameError");
    const birthdateError = document.getElementById("birthdateError");
    if (userNameError) userNameError.textContent = "";
    if (birthdateError) birthdateError.textContent = "";
    
    showSection("formSection");
    saveProgress(); // 초기화 상태 저장
  });
  
  // 폼 제출
  document.getElementById("onboardingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    const birthdateInput = document.getElementById("birthdate").value.trim();
    
    // 사용자 데이터 저장
    AppState.userData = {
      userName: document.getElementById("userName").value.trim(),
      birthdate: birthdateInput,
      gender: document.getElementById("gender").value
    };
    
    // 퀴즈 상태 초기화 (새로운 퀴즈 시작)
    AppState.currentStep = "quiz";
    AppState.currentQuestion = 0;
    AppState.answers = {};
    AppState.results = null;
    AppState.currentTab = "today";
    
    saveProgress();
    showSection("quizSection");
    renderQuiz();
  });
  
  // 생년월일 날짜 선택기 버튼
  const datePickerBtn = document.getElementById("datePickerBtn");
  const birthdateInput = document.getElementById("birthdate");
  const birthdatePicker = document.getElementById("birthdatePicker");
  
  if (datePickerBtn && birthdatePicker) {
    datePickerBtn.addEventListener("click", () => {
      // 텍스트 입력값을 date picker에 설정
      const currentValue = birthdateInput.value;
      if (currentValue && /^\d{4}-\d{2}-\d{2}$/.test(currentValue)) {
        birthdatePicker.value = currentValue;
      } else {
        // 값이 없으면 오늘 날짜로 설정
        birthdatePicker.value = getTodayString();
      }
      
      // date picker 표시 (showPicker 메서드 사용)
      if (birthdatePicker.showPicker) {
        try {
          birthdatePicker.showPicker();
        } catch (error) {
          // showPicker가 지원되지 않으면 click으로 대체
          birthdatePicker.style.display = "block";
          birthdatePicker.style.position = "absolute";
          birthdatePicker.style.top = "0";
          birthdatePicker.style.left = "0";
          birthdatePicker.style.width = "100%";
          birthdatePicker.style.height = "100%";
          birthdatePicker.style.opacity = "0";
          birthdatePicker.click();
          setTimeout(() => {
            birthdatePicker.style.display = "none";
          }, 100);
        }
      } else {
        // showPicker 미지원 시 click 이벤트로 대체
        birthdatePicker.click();
      }
    });
    
    // date picker 값이 변경되면 텍스트 입력에 반영
    birthdatePicker.addEventListener("change", (e) => {
      if (e.target.value) {
        birthdateInput.value = e.target.value;
        // 검증 트리거
        birthdateInput.dispatchEvent(new Event("input", { bubbles: true }));
        validateForm();
      }
    });
  }
  
  // 생년월일 입력 필드에 자동 포맷팅 (YYYY-MM-DD)
  if (birthdateInput) {
    // paste 이벤트 처리
    birthdateInput.addEventListener("paste", function(e) {
      e.preventDefault();
      const pastedText = (e.clipboardData || window.clipboardData).getData("text");
      const numbersOnly = pastedText.replace(/\D/g, "");
      
      if (numbersOnly.length > 0) {
        let formatted = "";
        for (let i = 0; i < numbersOnly.length && i < 8; i++) {
          if (i === 4 || i === 6) {
            formatted += "-";
          }
          formatted += numbersOnly[i];
        }
        e.target.value = formatted;
        validateForm();
      }
    });
    
    // input 이벤트 - 숫자 입력 및 자동 포맷팅
    birthdateInput.addEventListener("input", function(e) {
      let value = e.target.value;
      const cursorPos = e.target.selectionStart || 0;
      
      // 숫자만 추출 (하이픈은 제외)
      const numbersOnly = value.replace(/\D/g, "");
      
      // 자동 포맷팅: YYYY-MM-DD
      let formatted = "";
      for (let i = 0; i < numbersOnly.length && i < 8; i++) {
        if (i === 4 || i === 6) {
          formatted += "-";
        }
        formatted += numbersOnly[i];
      }
      
      // 최대 길이 제한 (YYYY-MM-DD = 10자)
      if (formatted.length > 10) {
        formatted = formatted.substring(0, 10);
      }
      
      const oldValue = e.target.value;
      e.target.value = formatted;
      
      // 커서 위치 조정
      let newCursorPos = cursorPos;
      if (oldValue !== formatted) {
        // 값이 변경된 경우 커서 위치 재계산
        const numbersBeforeCursor = oldValue.substring(0, cursorPos).replace(/\D/g, "").length;
        let pos = 0;
        for (let i = 0; i < numbersBeforeCursor && i < formatted.length; i++) {
          if (formatted[pos] === "-") pos++;
          pos++;
        }
        newCursorPos = pos;
      }
      newCursorPos = Math.min(newCursorPos, formatted.length);
      
      // 다음 틱에서 커서 위치 설정 (값이 변경된 후)
      setTimeout(() => {
        e.target.setSelectionRange(newCursorPos, newCursorPos);
      }, 0);
    });
    
    // 키다운 이벤트 - 숫자와 하이픈 입력 허용
    birthdateInput.addEventListener("keydown", function(e) {
      // 허용된 키: 숫자, 백스페이스, 삭제, 탭, 화살표
      const allowedKeys = [
        "Backspace", "Delete", "Tab", "ArrowLeft", "ArrowRight", 
        "ArrowUp", "ArrowDown", "Home", "End", "Enter"
      ];
      
      const isNumber = (e.key >= "0" && e.key <= "9");
      const isAllowed = allowedKeys.includes(e.key);
      const isCtrl = e.ctrlKey || e.metaKey;
      const isCtrlA = (e.key === "a" || e.key === "A") && isCtrl;
      const isCtrlC = (e.key === "c" || e.key === "C") && isCtrl;
      const isCtrlV = (e.key === "v" || e.key === "V") && isCtrl;
      const isCtrlX = (e.key === "x" || e.key === "X") && isCtrl;
      const isCtrlZ = (e.key === "z" || e.key === "Z") && isCtrl;
      
      // 숫자, 허용된 키, 또는 복사/붙여넣기/실행취소가 아닌 경우 차단
      if (!isNumber && !isAllowed && !isCtrlA && !isCtrlC && !isCtrlV && !isCtrlX && !isCtrlZ) {
        e.preventDefault();
      }
    });
    
    // 포커스 아웃 시 검증
    birthdateInput.addEventListener("blur", () => {
      validateForm();
    });
  }
  
  // 퀴즈 이전 버튼
  document.getElementById("prevBtn").addEventListener("click", () => {
    if (AppState.currentQuestion > 0) {
      AppState.currentQuestion--;
      saveProgress(); // 진행 상황 저장
      renderQuiz();
    }
  });
  
  // 퀴즈 다음 버튼
  document.getElementById("nextBtn").addEventListener("click", () => {
    const currentQ = quizQuestions[AppState.currentQuestion];
    if (!currentQ) {
      console.error("Current question not found:", AppState.currentQuestion);
      return;
    }
    
    // 답변 확인
    if (AppState.answers[currentQ.id] === undefined || AppState.answers[currentQ.id] === null) {
      showToast("답변을 선택해주세요.");
      return;
    }
    
    console.log(`Question ${AppState.currentQuestion + 1} answered:`, AppState.answers[currentQ.id]);
    
    // 다음 질문으로 이동
    AppState.currentQuestion++;
    saveProgress(); // 진행 상황 저장
    
    // 모든 질문을 완료했는지 확인 (15개 질문: 인덱스 0-14, currentQuestion이 15가 되면 완료)
    if (AppState.currentQuestion >= quizQuestions.length) {
      // 모든 질문 완료 - 결과 생성
      console.log("All questions completed! Total answers:", Object.keys(AppState.answers).length);
      console.log("Answers:", AppState.answers);
      
      // 약간의 지연 후 결과 생성 (UI 업데이트 완료 대기)
      setTimeout(() => {
        generateResults();
      }, 100);
    } else {
      // 다음 질문 표시
      renderQuiz();
    }
  });
  
  // 탭 버튼
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      switchTab(btn.dataset.tab);
    });
  });
  
  // 결과 복사 버튼
  document.getElementById("copyResultBtn").addEventListener("click", copyResultToClipboard);
  
  // 앱 공유 버튼
  document.getElementById("shareAppBtn").addEventListener("click", shareApp);
  
  // 다시 하기 버튼
  document.getElementById("restartBtn").addEventListener("click", () => {
    if (confirm("정말 다시 시작하시겠습니까? 진행 상황이 초기화됩니다.")) {
      clearProgress();
      
      // 모든 상태 초기화
      AppState.currentStep = "hero";
      AppState.currentQuestion = 0;
      AppState.answers = {};
      AppState.userData = {
        userName: "",
        birthdate: "",
        gender: ""
      };
      AppState.results = null;
      AppState.currentTab = "today";
      
      // 폼 초기화
      const userNameInput = document.getElementById("userName");
      const birthdateInput = document.getElementById("birthdate");
      const genderSelect = document.getElementById("gender");
      
      if (userNameInput) userNameInput.value = "";
      if (birthdateInput) birthdateInput.value = "";
      if (genderSelect) genderSelect.value = "";
      
      // 에러 메시지 클리어
      document.getElementById("userNameError").textContent = "";
      document.getElementById("birthdateError").textContent = "";
      
      showSection("hero");
      
      // 페이지 상단으로 스크롤
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
  
  // 테마 토글
  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
  
  // 모달 열기/닫기
  document.getElementById("infoBtn").addEventListener("click", () => {
    const modal = document.getElementById("infoModal");
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
  });
  
  document.getElementById("closeModal").addEventListener("click", () => {
    const modal = document.getElementById("infoModal");
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
  });
  
  // 모달 배경 클릭 시 닫기
  document.getElementById("infoModal").addEventListener("click", (e) => {
    if (e.target.id === "infoModal") {
      const modal = document.getElementById("infoModal");
      modal.classList.add("hidden");
      modal.setAttribute("aria-hidden", "true");
    }
  });
  
  // 키보드 이벤트 (ESC로 모달 닫기)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const modal = document.getElementById("infoModal");
      if (!modal.classList.contains("hidden")) {
        modal.classList.add("hidden");
        modal.setAttribute("aria-hidden", "true");
      }
    }
  });
}

// ============================================
// 앱 초기화
// ============================================

function initApp() {
  // URL 파라미터 확인 (초기화 플래그)
  const urlParams = new URLSearchParams(window.location.search);
  const shouldReset = urlParams.get("reset") === "true" || urlParams.get("new") === "true";
  
  // 처음 시작할 때는 무조건 초기화 (저장된 진행 상황이 없거나 reset 플래그가 있을 때)
  const hasProgress = localStorage.getItem("gemFortuneProgress");
  
  if (shouldReset || !hasProgress) {
    // 모든 상태 초기화
    AppState.currentStep = "hero";
    AppState.currentQuestion = 0;
    AppState.answers = {};
    AppState.userData = {
      userName: "",
      birthdate: "",
      gender: ""
    };
    AppState.results = null;
    AppState.currentTab = "today";
    
    // localStorage 초기화
    if (shouldReset) {
      clearProgress();
      // URL에서 파라미터 제거
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  } else {
    // 저장된 진행 상황 로드
    loadProgress();
  }
  
  // 생년월일 최대값 설정 (date picker용)
  const birthdatePicker = document.getElementById("birthdatePicker");
  if (birthdatePicker) {
    birthdatePicker.max = getTodayString();
  }
  
  // 이벤트 리스너 초기화
  initEventListeners();
  
  // 폼 초기화 (항상)
  const userNameInput = document.getElementById("userName");
  const birthdateInput = document.getElementById("birthdate");
  const genderSelect = document.getElementById("gender");
  
  if (!hasProgress || shouldReset) {
    // 처음 시작이거나 초기화 요청 시 폼 클리어
    if (userNameInput) userNameInput.value = "";
    if (birthdateInput) birthdateInput.value = "";
    if (genderSelect) genderSelect.value = "";
    
    // 에러 메시지 클리어
    const userNameError = document.getElementById("userNameError");
    const birthdateError = document.getElementById("birthdateError");
    if (userNameError) userNameError.textContent = "";
    if (birthdateError) birthdateError.textContent = "";
  }
  
  // 섹션 표시
  if (shouldReset || !hasProgress) {
    // 처음 시작 - hero 섹션 표시
    showSection("hero");
  } else {
    // 저장된 진행 상황이 있으면 복원
    showSection(AppState.currentStep === "quiz" ? "quizSection" : 
                AppState.currentStep === "form" ? "formSection" : 
                AppState.currentStep === "results" ? "resultsSection" : "hero");
    
    // 퀴즈 진행 중이면 퀴즈 화면 복원
    if (AppState.currentStep === "quiz" && AppState.currentQuestion < quizQuestions.length) {
      renderQuiz();
    } else if (AppState.currentStep === "quiz" && AppState.currentQuestion >= quizQuestions.length) {
      // 모든 질문을 답했으면 결과 생성
      generateResults();
    } else if (AppState.currentStep === "results" && AppState.results) {
      // 결과 화면 복원
      renderResults();
    }
  }
  
  // prefers-color-scheme 감지
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (!document.documentElement.hasAttribute("data-theme")) {
    document.documentElement.setAttribute("data-theme", prefersDark ? "dark" : "light");
    updateThemeIcon(prefersDark ? "dark" : "light");
  }
}

// DOM 로드 완료 시 앱 초기화
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
