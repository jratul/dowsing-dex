// 포켓몬 파이어레드 일곱섬 스토리 공략 데이터.
// 진행 순서·조건은 디컴파일 소스(pret/pokefirered)의 이벤트 스크립트로 확인했다.
// 1~3의 섬은 챔피언 전(강연 격파 직후), 루비·사파이어 의뢰는 챔피언·전국도감 이후다.

export interface StageRow {
  step: string
  island: string
  action: string
  note: string
}

export const SEVII_STORY_TRIPASS_STEPS: StageRow[] = [
  {
    step: '① 강연 격파',
    island: '홍련섬',
    action: '홍련섬 체육관에서 강연을 이기고 나오면 이수재가 기다리고 있다가 1의 섬에 같이 가자고 한다',
    note: '챔피언 전에 일어나는 이벤트다. 거절하면 이수재는 홍련섬 포켓몬센터에서 기다린다. 상록체육관은 배지 7개만 있으면 열리므로 거절해도 진행은 막히지 않는다.',
  },
  {
    step: '② 셀리오와 만남',
    island: '1의 섬',
    action: '포켓몬센터에서 셀리오를 소개받고, 이수재에게서 운석을, 셀리오에게서 트라이패스를 받는다',
    note: '운석은 2의 섬 게임코너 주인에게 전해 달라는 부탁이다. 이때부터 3의 섬 항구에 도착할 때까지 PC 박스를 쓸 수 없으니 파티를 정비하고 출발한다.',
  },
  {
    step: '③ 딸 찾기 의뢰',
    island: '2의 섬',
    action: '게임코너 주인에게 운석을 주러 가면 딸이 없어졌다며 찾아 달라고 한다',
    note: '운석은 딸을 찾은 뒤에 전한다.',
  },
  {
    step: '④ 폭주족 소동',
    island: '3의 섬',
    action: '마을을 점거한 폭주족들과 두목을 격파한다',
    note: '항구에 내리면 PC 박스가 다시 열린다.',
  },
  {
    step: '⑤ 나무열매 숲',
    island: '3의 섬',
    action: '숲 안쪽에서 딸을 찾으면 슬리퍼(Lv.30)가 나타나 야생 배틀이 벌어진다',
    note: '이기면 딸이 2의 섬 게임코너로 돌아간다.',
  },
  {
    step: '⑥ 운석 전달',
    island: '2의 섬',
    action: '게임코너 주인에게 운석을 전하고 달의돌을 받는다',
    note: '',
  },
  {
    step: '⑦ 관동 복귀',
    island: '1의 섬 → 홍련섬',
    action: '1의 섬 포켓몬센터로 돌아가면 이수재와 함께 홍련섬으로 돌아온다',
    note: '이후 상록체육관 → 사천왕·챔피언으로 진행한다. 트라이패스로 1~3의 섬은 언제든 다시 갈 수 있다.',
  },
]

/** 챔피언 이후 — 셀리오의 루비 의뢰 */
export const SEVII_STORY_RUBY_STEPS: StageRow[] = [
  {
    step: '⑧ 전국도감',
    island: '관동',
    action: '챔피언을 이긴 뒤 관동 포켓몬 60종을 잡은 상태로 태초마을 오박사 연구소에 가서 전국도감을 받는다',
    note: '전국도감이 없으면 셀리오가 다음 의뢰를 주지 않는다.',
  },
  {
    step: '⑨ 루비 의뢰',
    island: '1의 섬',
    action: '셀리오에게 말을 걸면 네트워크 기계에 쓸 보석(루비)을 찾아 달라고 한다',
    note: '',
  },
  {
    step: '⑩ 횃불산',
    island: '1의 섬',
    action: '입구의 로켓단 조무래기 2명을 격파하고 루비 길 최심부에서 루비를 줍는다',
    note: '조무래기들이 로켓단 창고 비밀번호 하나(「GOLDEEN need log」)를 흘린다.',
  },
  {
    step: '⑪ 레인보우패스',
    island: '1의 섬',
    action: '셀리오에게 루비를 건네면 트라이패스 대신 레인보우패스를 받는다',
    note: '4~7의 섬으로 갈 수 있게 된다.',
  },
]

export const SEVII_STORY_RAINBOW_STEPS: StageRow[] = [
  {
    step: '⑫ 사파이어 탈취',
    island: '6의 섬',
    action: '유적의 골짜기 안쪽 동굴 최심부에서 사파이어를 찾지만 과학자가 가로채 간다',
    note: '과학자가 창고 비밀번호의 나머지 하나(「Yes, nah, CHANSEY」)를 알려 준다.',
  },
  {
    step: '⑬ 로켓단 창고',
    island: '5의 섬',
    action: '5의섬 공터의 로켓단 창고에 들어가 간부 2명과 과학자를 격파해 사파이어를 되찾는다',
    note: '비밀번호 두 개가 모두 있어야 문이 열린다.',
  },
  {
    step: '⑭ 사파이어 전달',
    island: '1의 섬',
    action: '셀리오에게 사파이어를 건네 네트워크 기계를 완성한다',
    note: '루비·사파이어·에메랄드(호연)와 통신 교환이 가능해진다.',
  },
  {
    step: '(선택) 얼어붙은 폭포의 동굴',
    island: '4의 섬',
    action: '동굴 1층에서 HM07 폭포오르기를 줍고, 안쪽에서 칸나와 함께 로켓단을 쫓아낸다',
    note: '레인보우패스가 생기면 언제든 갈 수 있다. 메인 퀘스트와 별개다.',
  },
]

export interface IslandCatchRow {
  island: string
  location: string
  pokemonId: number
  pokemon: string
  note: string
}

export const SEVII_CATCH_TABLE: IslandCatchRow[] = [
  // 출현 정보는 한국어 포켓몬 위키의 각 장소·포켓몬 문서 기준으로 대조했다.
  { island: '1의 섬', location: '횃불산', pokemonId: 218, pokemon: '마그마그', note: '불꽃 타입. 마그카르고로 진화. 파이어레드에서 마그마그를 잡을 수 있는 곳은 횃불산뿐이다.' },
  { island: '1의 섬', location: '횃불산 깊은 곳', pokemonId: 219, pokemon: '마그카르고', note: '마그마그의 진화형. 불꽃/바위라 물이 4배로 들어간다.' },
  { island: '1의 섬', location: '보물의 해변 (좋은낚싯대)', pokemonId: 116, pokemon: '쏘드라', note: '물 타입. 시드라로 진화. 대단한낚싯대를 쓰면 시드라가 직접 나온다.' },
  { island: '1의 섬', location: '저녁노을길', pokemonId: 78, pokemon: '날쌩마', note: '불꽃 타입. 포니타의 진화형으로 스피드가 높다.' },
  { island: '2의 섬', location: '가장자리 곶 (낡은낚싯대)', pokemonId: 129, pokemon: '잉어킹', note: '갸라도스 진화용. 대단한낚싯대로는 갸라도스가 직접 나온다.' },
  { island: '3의 섬', location: '3섬 항구', pokemonId: 206, pokemon: '노고치', note: '노말 타입. 내구가 높아 상태이상 걸기 좋다.' },
  { island: '4의 섬', location: '얼어붙은 폭포의 동굴', pokemonId: 220, pokemon: '꾸꾸리', note: '얼음·땅 타입. 메꾸리로 진화. 내구형 얼음 담당.' },
  { island: '4의 섬', location: '얼어붙은 폭포의 동굴', pokemonId: 225, pokemon: '딜리버드', note: '얼음/비행. 종족값은 낮지만 이 동굴에서만 나온다.' },
  { island: '4의 섬', location: '얼어붙은 폭포의 동굴', pokemonId: 215, pokemon: '포푸니', note: '악/얼음. 공격이 높아 실전 투입이 가능하다.' },
  { island: '5의 섬', location: '5의섬 공터', pokemonId: 52, pokemon: '나옹', note: '노말 타입. 페르시온으로 진화. 노름꾼 특성으로 돈을 번다.' },
  { island: '5의 섬', location: '5의섬 공터', pokemonId: 187, pokemon: '통통코', note: '풀/비행. 두솜코·솜솜코로 진화하며 보조기가 많다.' },
  { island: '6의 섬', location: '상징의 숲', pokemonId: 214, pokemon: '헤라크로스', note: '벌레/격투. 이 숲의 최대 수확. 공격 125로 즉시 주력이 된다.' },
  { island: '6의 섬', location: '상징의 숲', pokemonId: 167, pokemon: '페이검', note: '벌레/독. 아리아도스로 진화.' },
  { island: '7의 섬', location: '칠보 계곡', pokemonId: 246, pokemon: '애버라스', note: '바위/땅. 마기라스까지 키우면 최종 파티급이지만 레벨업이 느리다.' },
  { island: '7의 섬', location: '칠보 계곡', pokemonId: 231, pokemon: '코코리', note: '땅 타입. 코리갑으로 진화. 지진 담당.' },
  { island: '7의 섬', location: '아스카나의 석실', pokemonId: 201, pokemon: '안농', note: '에스퍼 타입. 아스카나 유적 열쇠로 봉인을 풀면 석실에 들어갈 수 있다.' },
]

export interface IslandItemRow {
  island: string
  location: string
  item: string
  note: string
}

export const SEVII_ITEM_TABLE: IslandItemRow[] = [
  { island: '1의 섬', location: '포켓몬센터 (셀리오)', item: '트라이패스', note: '강연 격파 후 첫 방문 때 받는다. 1~3의 섬 통행증.' },
  { island: '2의 섬', location: '게임코너 주인', item: '달의돌', note: '딸을 찾은 뒤 이수재의 운석을 전하면 받는다.' },
  { island: '1의 섬', location: '횃불산 루비 길 최심부', item: '루비', note: '챔피언·전국도감 이후 셀리오의 의뢰. 셀리오에게 전하면 레인보우패스.' },
  { island: '1의 섬', location: '포켓몬센터 (셀리오)', item: '레인보우패스', note: '루비와 교환. 1~7의 섬 통행증.' },
  { island: '4의 섬', location: '얼어붙은 폭포의 동굴 1층', item: 'HM07 폭포오르기', note: '진홍색배지가 있어야 필드에서 쓴다.' },
  { island: '6의 섬', location: '유적의 골짜기 안쪽 동굴', item: '사파이어(발견 후 탈취)', note: '과학자가 가로채 로켓단 창고로 가져간다.' },
  { island: '5의 섬', location: '로켓단 창고', item: '사파이어', note: '과학자를 격파해 되찾는다. 셀리오에게 전하면 네트워크 완성.' },
  { island: '7의 섬', location: '아스카나 유적', item: '아스카나 유적 열쇠', note: '아스카나 유적에서 암흑의 박스 7개를 밀어 열쇠 모양을 만들면 아스카나 유적이 열린다.' },
]

export interface RocketWarehouseRow {
  task: string
  detail: string
}

export const SEVII_ROCKET_WAREHOUSE: RocketWarehouseRow[] = [
  { task: '비밀번호 1', detail: '1의 섬 횃불산 입구의 로켓단 조무래기에게서 듣는다 (「GOLDEEN need log」).' },
  { task: '비밀번호 2', detail: '6의 섬 유적의 골짜기 안쪽 동굴에서 사파이어를 가로챈 과학자에게서 듣는다 (「Yes, nah, CHANSEY」).' },
  { task: '창고 진입', detail: '5의섬 공터의 로켓단 창고 문 앞에서 두 비밀번호로 잠금을 푼다.' },
  { task: '간부·과학자 격파', detail: '안의 화살표 바닥을 따라 이동하며 간부 2명을 격파하고, 마지막에 사파이어를 가진 과학자를 이긴다.' },
]

export interface BossRow {
  opponent: string
  answer: string
}

// 상대 파티는 pokefirered src/data/trainer_parties.h 기준. 대응은 파이어레드 스토리 공략의 최종 엔트리로 적었다.
export const SEVII_BOSS_ROCKET_ADMINS: { title: string; rows: BossRow[]; notes: string[] }[] = [
  {
    title: '횃불산 입구 로켓단 조무래기 (1의 섬)',
    rows: [
      { opponent: '탕구리 Lv.37 / 텅구리 Lv.37', answer: '라프라스 파도타기 (물 2배)' },
      { opponent: '꼬렛 / 레트라 / 모래두지 / 고지 (Lv.35)', answer: '라프라스 파도타기 / 니드킹 지진' },
    ],
    notes: ['챔피언을 이긴 파티라면 어렵지 않다. 땅 타입이 많아 라프라스 하나로 대부분 끝난다.'],
  },
  {
    title: '로켓단 창고 (5의 섬)',
    rows: [
      { opponent: '조무래기: 델빌 Lv.49 ×2', answer: '라프라스 파도타기 / 니드킹 지진' },
      { opponent: '조무래기: 알통몬 Lv.48 ×2 / 근육몬 Lv.48', answer: '윤겔라 사이코키네시스 / 리자몽 공중날기' },
      { opponent: '조무래기: 슬리퍼 Lv.49 ×2', answer: '잠만보 섀도볼 / 쥬피썬더 물기' },
      { opponent: '간부 1: 질뻐기 Lv.52 / 아보크 Lv.53 / 라플레시아 Lv.54', answer: '윤겔라 사이코키네시스, 라플레시아는 리자몽 화염방사' },
      { opponent: '간부 2: 골뱃 Lv.53 / 또도가스 Lv.54 / 헬가 Lv.55', answer: '골뱃은 쥬피썬더 10만볼트, 또도가스는 윤겔라 사이코키네시스, 헬가는 라프라스 파도타기' },
      { opponent: '과학자: 찌리리공 / 붐볼 / 코일 / 레어코일 / 폴리곤 (Lv.46)', answer: '니드킹 지진, 폴리곤은 니드킹 깨뜨리다' },
    ],
    notes: [
      '또도가스는 부유 특성이라 지진이 통하지 않는다.',
      '과학자의 찌리리공·붐볼은 자폭·대폭발을 쓸 수 있다. 빨리 쓰러뜨린다.',
    ],
  },
]

export const SEVII_LORELEI_NOTE = [
  '레인보우패스를 받은 뒤 4의 섬 얼어붙은 폭포의 동굴에 들어갈 수 있다. 메인 퀘스트(루비·사파이어)와 별개의 선택 이벤트다.',
  '동굴 1층에 HM07 폭포오르기가 떨어져 있다.',
  '동굴 안쪽에서 포켓몬을 괴롭히는 로켓단을 사천왕 칸나와 함께 쫓아낸다.',
]

export const SEVII_UNOWN_NOTE = [
  '7의 섬 아스카나 유적에서 암흑의 박스 7개를 밀어 열쇠 모양을 완성하면 아스카나 유적이 열린다.',
  '유적의 각 방에서 알파벳 형태별 안농를 포획할 수 있다.',
  '안농는 에스퍼 타입이지만 혼자쓰기 외에 기술이 없어 전투 활용도는 낮다.',
  '도감 완성·컬렉션 목적으로 포획한다.',
]

export const SEVII_NATIONAL_DEX_NOTE = [
  '셀리오에게 루비·사파이어를 모두 건네면 네트워크 기계가 완성된다.',
  '루비·사파이어·에메랄드(호연)와 통신 교환이 가능해진다.',
  '전국도감은 셀리오가 아니라 오박사에게서 받는다. 루비 의뢰를 받기 위한 조건이다.',
]

// 본문 텍스트 속 포켓몬 이름을 자동 링크로 변환하기 위한 이름→ID 매핑.
const SEVII_NAME_TO_ID_ENTRIES: [string, number][] = [
  ['리자몽', 6],
  ['거북왕', 9],
  ['니드퀸', 31],
  ['니드킹', 34],
  ['야돈', 79],
  ['마그마그', 218],
  ['마그카르고', 219],
  ['쏘드라', 116],
  ['잉어킹', 129],
  ['갸라도스', 130],
  ['라프라스', 131],
  ['이브이', 133],
  ['쥬피썬더', 135],
  ['나시', 103],
  ['아라리', 102],
  ['골뱃', 42],
  ['독침붕', 15],
  ['아보크', 24],
  ['나옹', 52],
  ['부우부', 163],
  ['루주라', 124],
  ['꾸꾸리', 220],
  ['메꾸리', 221],
  ['미뇽', 147],
  ['망나뇽', 149],
  ['안농', 201],
  ['암나이트', 138],
  ['암스타', 139],
  ['투구', 140],
  ['투구푸스', 141],
  ['니드런♂', 32],
  ['니드킹', 34],
  ['잠만보', 143],
  ['쥬피썬더', 135],
  ['라프라스', 131],
  ['탕구리', 104],
  ['텅구리', 105],
  ['꼬렛', 19],
  ['레트라', 20],
  ['모래두지', 27],
  ['고지', 28],
  ['델빌', 228],
  ['헬가', 229],
  ['알통몬', 66],
  ['근육몬', 67],
  ['슬리퍼', 97],
  ['질뻐기', 89],
  ['라플레시아', 45],
  ['또도가스', 110],
  ['찌리리공', 100],
  ['붐볼', 101],
  ['코일', 81],
  ['레어코일', 82],
  ['폴리곤', 137],
  ['윤겔라', 64],
  ['파라스', 46],
  ['파라섹트', 47],
]

export const SEVII_NAME_TO_ID = new Map<string, number>(
  [...SEVII_NAME_TO_ID_ENTRIES].sort((a, b) => b[0].length - a[0].length),
)

/**
 * 이 공략 본문에 등장하는 기술 이름 화이트리스트.
 * 전체 기술로 자동 매칭하면 "역할"·"방어" 같은 일반 명사나 다른 낱말의 일부가
 * 기술로 잘못 링크된다. 본문에 새 기술을 쓰면 여기에도 추가해야 링크가 걸린다.
 */
export const SEVII_MOVE_NAMES: ReadonlySet<string> = new Set([
  '사이코키네시스', '10만볼트', '폭포오르기', '고속이동', '수면가루', '파도타기',
  '냉동빔', '봉인', '지진', '섀도볼', '물기', '공중날기', '화염방사', '깨뜨리다',
  '자폭', '대폭발',
])
