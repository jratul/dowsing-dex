// 포켓몬 파이어레드(3세대) 스토리 엔트리 공략 데이터.
// .ref/pokemon_firered_story_guide_charmander.md 를 사이트용으로 구조화한 것.
// .ref/firered_guide_revision.md 에 따라 나시 → 윤겔라 교체, 버터플 캐이시 포획 경로, 진행 순서를 반영했다.

export const FIRERED_STORY_FINAL_PARTY_IDS = [6, 34, 64, 135, 143, 131] // 리자몽/니드킹/윤겔라/쥬피썬더/잠만보/라프라스

export interface RoleRow {
  pokemon: string
  role: string
  joinTiming: string
}

export const FIRERED_STORY_FINAL_ROLES: RoleRow[] = [
  { pokemon: '리자몽', role: '불꽃·비행 공격, 공중날기 담당', joinTiming: '스타팅' },
  { pokemon: '니드킹', role: '땅·격투·바위 견제, 넓은 기술폭의 물리 딜러. 중반까지 풀베기 담당', joinTiming: '웅 격파 후 3번도로' },
  { pokemon: '윤겔라', role: '고속 에스퍼 특수 딜러. 독·격투 타입 처리, 선택적으로 플래시 담당', joinTiming: '24·25번도로 캐이시 포획 후 Lv.16' },
  { pokemon: '쥬피썬더', role: '물·비행 견제, 전기자석파 마비', joinTiming: '무지개시티 이브이' },
  { pokemon: '잠만보', role: '특수내구, 섀도볼로 고스트·에스퍼 견제, 괴력 담당', joinTiming: '포켓몬피리 획득 후' },
  { pokemon: '라프라스', role: '물·얼음 공격, 파도타기 담당', joinTiming: '실프주식회사' },
]

export const FIRERED_STORY_GOALS = [
  '통신교환 없이 첫 사천왕·챔피언 클리어',
  '최종 전투력뿐 아니라 조기 합류, 육성량, 이동 거리, 기술머신 비용, 포획 편의성까지 고려',
  '버터플을 캐이시 포획까지 활용하는 경로를 기본으로 채택',
  '비전머신 전담 포켓몬 없이 최종 엔트리 6마리로 필요한 비전머신을 모두 사용',
  '1회성 기술머신을 중복 없이 배분',
]

/** 선택이 갈릴 때의 우선순위. 위에 있을수록 먼저다. */
export const FIRERED_STORY_PRIORITIES = [
  '포켓몬 교체와 불필요한 이동 최소화',
  '불필요한 레벨업과 노가다 최소화',
  '주요 전투의 안정적인 승리',
  '최종 기술 구성 최적화',
]

/** 최종 엔트리를 정하며 바뀐 점. 선택 사항을 필수처럼 읽지 않도록 따로 적는다. */
export const FIRERED_STORY_ENTRY_NOTES = [
  '나시는 최종 엔트리에서 빠지고 선택형 대체 포켓몬으로 옮겼다. 아라리 포획·육성은 기본 동선에 없다.',
  '윤겔라의 3세대 종족값은 HP 40 / 공격 35 / 방어 30 / 특공 120 / 특방 70 / 스피드 105다. 통신교환이 가능하면 후딘으로 진화할 수 있지만 필수는 아니다.',
  '윤겔라는 로켓단의 독 타입, 포켓몬타워의 고스트·독 타입, 독수, 시바에게 강하다. 낮은 물리내구와 악·고스트·벌레 약점은 주의한다.',
  '풀 타입이 빠지므로 물 타입은 쥬피썬더, 땅·바위 타입은 라프라스가 맡는다. 전기가 안 통하는 땅 복합 타입 상대는 라프라스로 따로 대응한다.',
]

export interface TempPokemonRow {
  pokemon: string
  role: string
  switchTiming: string
}

export const FIRERED_STORY_TEMP_POKEMON: TempPokemonRow[] = [
  { pokemon: '버터플', role: '웅전 염동력, 캐이시 포획, 수면가루 보조', switchTiming: '윤겔라 합류 후 전투 육성 종료. 잠만보 포획까지 파티에 두고 라프라스와 교체' },
  { pokemon: '망키', role: '웅전 안정성 확보용 선택지', switchTiming: '웅 격파 후' },
  { pokemon: '뚜벅쵸 / 냄새꼬', role: '이슬전 풀 공격', switchTiming: '이슬 격파 후' },
  { pokemon: '피카츄', role: '이슬전 전기 공격', switchTiming: '이슬 격파 후, 늦어도 쥬피썬더 합류 때' },
]

export const FIRERED_STORY_TEMP_NOTES = [
  '망키는 웅전만 보면 효율적이지만, 버터플을 캐이시 포획에 쓰는 기본 경로에서는 필수가 아니다. 초반 안다리걸기(Lv.6)를 쓰고 싶을 때 고른다.',
  '비전머신만 쓰려고 데리고 다니는 포켓몬은 없다. 풀베기는 니드킹, 플래시는 윤겔라가 맡는다.',
  '리자몽은 Lv.36에 진화한다. HM02를 먼저 얻었다면 임시 비행 포켓몬을 넣지 말고 진화할 때까지 걸어서 이동한다.',
  '피카츄와 뚜벅쵸를 둘 다 키울 필요는 없다. 이슬전 안정성에 따라 고른다.',
]

/** 버터플 기본 육성 경로 — 웅전부터 캐이시 포획까지 */
export const FIRERED_STORY_BUTTERFREE_STEPS = [
  '상록숲에서 캐터피 또는 단데기를 포획한다.',
  'Lv.10에 버터플로 진화시키고 염동력을 확보한다.',
  '웅전에서는 파이리의 메탈클로(Lv.13)와 버터플의 염동력을 함께 쓴다. 염동력은 바위·땅에 보통 데미지이고, 롱스톤의 암석봉인은 버터플에게 4배다. 버터플 혼자 이긴다고 보장하지 않는다.',
  '달맞이산과 이후 트레이너 전투에서 버터플을 Lv.15까지 키워 수면가루를 배운다.',
  '24·25번도로에서 캐이시를 만나면 첫 턴에 수면가루를 쓴다. 복안 특성으로 명중률이 약 97.5%가 되지만, 캐이시가 더 빠르면 순간이동으로 도망간다. 버터플의 실제 스피드를 확인하고 실패하면 다시 시도한다. 체력을 깎기보다 잠재운 뒤 바로 몬스터볼을 던진다.',
  '캐이시는 교체 육성으로 Lv.16까지 올려 윤겔라로 진화시킨다. 진화할 때 염동력을 배우는지 확인한다.',
  '버터플은 잠만보를 잡을 때까지 파티 빈자리에 두고, 라프라스가 합류하면 교체한다.',
]

export interface RouteStep {
  step: number
  area: string
  tasks: string
}

/** 스토리 진행 순서 */
export const FIRERED_STORY_ROUTE: RouteStep[] = [
  { step: 1, area: '태초마을 ~ 상록숲', tasks: '파이리, 캐터피/단데기, 선택적으로 피카츄 확보' },
  { step: 2, area: '회색시티', tasks: '버터플 염동력·파이리 메탈클로 또는 망키로 웅 격파, 러닝슈즈 획득' },
  { step: 3, area: '3번도로 ~ 달맞이산', tasks: '니드런♂ 포획, 달의돌 확보, 버터플 Lv.15 목표' },
  { step: 4, area: '블루시티 ~ 24·25번도로', tasks: '캐이시 포획, 선택적으로 뚜벅쵸 포획, 이수재 이벤트와 승선티켓, 이슬 격파, 구멍파기 확보' },
  { step: 5, area: '갈색시티', tasks: '배틀서처, 자전거 교환권, 상트앙느호에서 풀베기·깨뜨리다 확보. 니드킹에게 풀베기를 가르쳐 체육관 앞 나무를 베고 마티스 격파' },
  { step: 6, area: '디그다의굴 ~ 2번도로 (선택)', tasks: '포획 10종을 채웠다면 플래시를 얻어 윤겔라에게 습득, 블루시티에서 자전거 교환' },
  { step: 7, area: '9·10번도로 ~ 돌산터널', tasks: '9번도로 입구 나무를 풀베기로 통과, 니드킹에게 스톤샤워 기술가르침, 보라타운으로 이동' },
  { step: 8, area: '보라타운', tasks: '포켓몬타워는 아직 들어가지 않는다. 8번도로 지하통로를 지나 무지개시티로 간다' },
  { step: 9, area: '무지개시티', tasks: '차, 이브이, 천둥의돌, 동전케이스, 공중날기 확보. 민화 격파와 로켓단 아지트 공략으로 실프스코프 획득. 백화점에서 깨뜨리다 추가 구매, 옥상에서 리플렉터 확보' },
  { step: 10, area: '보라타운', tasks: '포켓몬타워 첫 진입, 라이벌전, 텅구리 유령과 로켓단 처리, 포켓몬피리 획득' },
  { step: 11, area: '12번 또는 16번도로', tasks: '잠만보 포획. 다우징머신이 있으면 그 자리에서 먹다남은음식 회수' },
  { step: 12, area: '노랑시티', tasks: '사이코키네시스 TM 확보, 실프주식회사 공략, 라프라스 합류, 마스터볼, 전기자석파 기술가르침. 초련은 준비에 따라 격파' },
  { step: 13, area: '연분홍시티', tasks: '사파리존에서 파도타기·금틀니, 원장에게 괴력 획득, 독수 격파. 기술을 잊게 해 주는 NPC에게 풀베기·플래시를 지우고 전투 기술 복구' },
  { step: 14, area: '홍련섬', tasks: '포켓몬저택에서 비밀의열쇠, 강연 격파' },
  { step: 15, area: '상록시티', tasks: '비주기 격파, 지진을 니드킹에게 배정' },
  { step: 16, area: '챔피언로드 ~ 석영고원', tasks: '드래곤클로 확보, 최종 기술·회복 아이템 정비, 사천왕과 챔피언 격파' },
]

export const FIRERED_STORY_ROUTE_NOTES = [
  '포켓몬타워 라이벌전을 실프스코프보다 먼저 할 필요는 없다. 무지개시티에서 실프스코프를 먼저 얻어 재방문을 줄인다.',
  '차를 가지고 가면 노랑시티 검문소를 지날 수 있다. 실프주식회사를 공략하려면 포켓몬타워의 로켓단 이벤트까지 마친다.',
  '실프주식회사를 연분홍시티보다 먼저 들러 라프라스를 일찍 합류시킨다. 상대 레벨이 부담되면 연분홍시티를 먼저 진행해도 된다.',
  '강연 격파 후 이수재의 일곱섬 제안은 첫 챔피언 클리어가 목적이라면 나중으로 미뤄도 된다.',
]

export interface CatchRow {
  timing: string
  pokemonId: number
  pokemon: string
  note: string
}

export const FIRERED_STORY_CATCH_TABLE: CatchRow[] = [
  { timing: '시작', pokemonId: 4, pokemon: '파이리', note: '스타팅 선택. 최종 리자몽' },
  { timing: '상록숲', pokemonId: 10, pokemon: '캐터피', note: '단데기도 가능. Lv.10에 버터플로 진화시켜 웅 보조와 캐이시 포획을 맡긴다' },
  { timing: '상록숲 (선택)', pokemonId: 25, pokemon: '피카츄', note: '이슬전 전기 공격. 쥬피썬더 합류 전까지 임시' },
  { timing: '22번도로 (선택)', pokemonId: 56, pokemon: '망키', note: '웅전 안정성이 필요할 때만. 안다리걸기(Lv.6)로 꼬마돌·롱스톤 대응' },
  { timing: '3번도로 (웅 격파 후)', pokemonId: 32, pokemon: '니드런♂', note: '최종 니드킹. 달맞이산에서 달의돌 확보' },
  { timing: '24·25번도로', pokemonId: 63, pokemon: '캐이시', note: '버터플 수면가루로 잠재운 뒤 포획. Lv.16에 윤겔라' },
  { timing: '24·25번도로 (선택)', pokemonId: 43, pokemon: '뚜벅쵸', note: '파이어레드 한정. 이슬전 풀 공격 담당' },
  { timing: '무지개시티', pokemonId: 133, pokemon: '이브이', note: '무지개맨션 뒷문으로 들어가 획득. 최종 쥬피썬더' },
  { timing: '12번도로 / 16번도로', pokemonId: 143, pokemon: '잠만보', note: '포켓몬피리로 깨운 뒤 포획 (Lv.30). 저장 후 시도' },
  { timing: '실프주식회사', pokemonId: 131, pokemon: '라프라스', note: '라이벌 격파 후 NPC에게 선물로 받는다 (Lv.25)' },
]

export interface StoneEvoRow {
  pokemonId: number
  before: string
  after: string
  stone: string
  available: string
  timing: string
  reason: string
}

export const FIRERED_STORY_STONE_EVO_TABLE: StoneEvoRow[] = [
  // 달의돌
  { pokemonId: 34, before: '니드리노', after: '니드킹', stone: '달의돌', available: '가능', timing: '니드런♂ Lv.16 니드리노 진화 직후', reason: '니드리노 Lv.22 뿔찌르기를 기다리지 않는다. 니드킹 Lv.22 난동부리기를 배우고 높은 종족값을 일찍 쓴다' },
  { pokemonId: 31, before: '니드리나', after: '니드퀸', stone: '달의돌', available: '가능', timing: '니드리나 Lv.16 이후', reason: '내구형. 니드퀸 Lv.22 누르기를 배우면 충분' },
  { pokemonId: 36, before: '삐삐', after: '픽시', stone: '달의돌', available: '가능 (달맞이산)', timing: '삐삐 Lv.21 작아지기 후', reason: '작아지기 확보 후 기술머신 운용. 스토리 활용도는 제한적' },
  { pokemonId: 40, before: '푸린', after: '푸크린', stone: '달의돌', available: '가능 (3번도로)', timing: '푸린 Lv.34 누르기 후', reason: '푸크린은 레벨업 기술이 없다. 주력 파티 외라면 즉시 진화도 무방' },
  // 천둥의돌
  { pokemonId: 26, before: '피카츄', after: '라이츄', stone: '천둥의돌', available: '가능 (상록숲)', timing: '피카츄 Lv.26 10만볼트 후', reason: '이 공략에서는 쥬피썬더가 전기 주력. 피카츄는 임시 운용' },
  { pokemonId: 135, before: '이브이', after: '쥬피썬더', stone: '천둥의돌', available: '가능 (무지개맨션)', timing: '이브이 Lv.30 물기 후 권장 / 즉시도 가능', reason: '물기(악 타입)로 초련·국화전 에스퍼·고스트 보조 견제' },
  // 리프의돌
  { pokemonId: 45, before: '냄새꼬', after: '라플레시아', stone: '리프의돌', available: '가능 (파이어레드 한정)', timing: '뚜벅쵸 Lv.18 수면가루 → Lv.21 냄새꼬 진화 후', reason: '수면가루 확보가 핵심. 라플레시아는 Lv.44 꽃잎댄스 외 레벨업 기술이 없다' },
  { pokemonId: 103, before: '아라리', after: '나시', stone: '리프의돌', available: '가능 (사파리존)', timing: '아라리 Lv.25 저리가루 후 조기 / Lv.37 수면가루 후', reason: '선택형 대체 엔트리. 기본 경로에는 포함하지 않는다' },
  { pokemonId: 71, before: '우츠동', after: '우츠보트', stone: '리프의돌', available: '리프그린 교환 필요', timing: '우츠동 Lv.42 잎날가르기 후 (리프그린 기준)', reason: '파이어레드에서는 모다피 계열이 나오지 않는다. 뚜벅쵸 계열은 파이어레드에 나온다' },
  // 물의돌
  { pokemonId: 62, before: '슈륙챙이', after: '강챙이', stone: '물의돌', available: '가능 (대단한낚싯대)', timing: '슈륙챙이 Lv.35 누르기 후 권장', reason: '강챙이는 진화 후 레벨업 기술이 거의 없다. 라프라스가 물 담당이라 우선순위 낮음' },
  { pokemonId: 91, before: '셀러', after: '파르셀', stone: '물의돌', available: '가능 (태초마을·갈색시티 등 대단한낚싯대)', timing: '셀러 Lv.22 오로라빔 후', reason: '파르셀은 물·얼음 복합. 냉동빔은 기술머신으로 대체 가능' },
  { pokemonId: 121, before: '별가사리', after: '아쿠스타', stone: '물의돌', available: '리프그린 교환 필요', timing: '별가사리 Lv.15 HP회복 후', reason: '별가사리는 리프그린 한정. 파이어레드 단독으로는 잡을 수 없다' },
  { pokemonId: 134, before: '이브이', after: '샤미드', stone: '물의돌', available: '가능 (무지개맨션)', timing: '즉시 진화 가능', reason: '이 공략에서는 라프라스가 물 담당이라 중복' },
  // 불꽃의돌
  { pokemonId: 59, before: '가디', after: '윈디', stone: '불꽃의돌', available: '가능 (파이어레드 한정)', timing: '가디 Lv.31 화염바퀴 후 / 즉시도 가능', reason: '가디는 화염방사를 Lv.49에야 배워 기다릴 가치가 낮다. 윈디의 레벨업 기술은 Lv.49 신속뿐. 리자몽과 불꽃 담당이 겹친다' },
  { pokemonId: 136, before: '이브이', after: '부스터', stone: '불꽃의돌', available: '가능 (무지개맨션)', timing: '즉시 진화 가능 (우선도 낮음)', reason: '3세대 불꽃은 특수인데 부스터는 공격이 높아 효율이 낮다. 리자몽과 중복으로 비권장' },
  { pokemonId: 38, before: '식스테일', after: '나인테일', stone: '불꽃의돌', available: '리프그린 교환 필요', timing: '식스테일 Lv.29 화염방사 후 (리프그린 기준)', reason: '파이어레드에서는 포획 불가. 리프그린에서 교환 필요' },
]

export interface MoveSetSection {
  pokemonId: number
  pokemon: string
  finalMoves: string[]
  moveTable: { move: string; how: string; usage: string }[]
  notes: string[]
}

export const FIRERED_STORY_MOVESETS: MoveSetSection[] = [
  {
    pokemonId: 6,
    pokemon: '리자몽',
    finalMoves: ['화염방사', '공중날기', '깨뜨리다', '드래곤클로'],
    moveTable: [
      { move: '화염방사', how: 'Lv.34', usage: '주력 불꽃 기술. 리자드 Lv.34 레벨업으로 습득' },
      { move: '공중날기', how: 'HM02', usage: '이동용 비전머신 겸 격투·풀·벌레 처리' },
      { move: '깨뜨리다', how: 'TM31', usage: '바위·노말·얼음 견제' },
      { move: '드래곤클로', how: 'TM02', usage: '챔피언로드에서 획득. 3세대에서는 드래곤 타입이라 특수 판정' },
      { move: '메탈클로', how: 'Lv.13', usage: '파이리 시절 웅전 보조. 바위 타입에 2배' },
      { move: '베어가르기', how: 'Lv.44', usage: '드래곤클로를 얻기 전 임시 노말 공격' },
    ],
    notes: [
      '파이리 Lv.13 메탈클로 → 리자드 Lv.34 화염방사 → Lv.36 리자몽 진화.',
      '드래곤클로는 챔피언로드의 TM02를 얻은 뒤 쓴다. 그 전에는 베어가르기 등으로 채운다.',
      '공중날기와 날개치기를 함께 둘 필요는 없다. TM35 화염방사도 사지 않는다.',
    ],
  },
  {
    pokemonId: 34,
    pokemon: '니드킹',
    finalMoves: ['지진', '스톤샤워', '깨뜨리다', '메가혼'],
    moveTable: [
      { move: '지진', how: 'TM26', usage: '주력 땅 기술. 비주기 격파 후 배정' },
      { move: '스톤샤워', how: '기술가르침', usage: '돌산터널 1회성 기술가르침. 비행·불꽃·얼음 견제' },
      { move: '깨뜨리다', how: 'TM31', usage: '바위·노말·얼음 견제' },
      { move: '메가혼', how: 'Lv.43', usage: '에스퍼·악·풀 견제' },
      { move: '구멍파기', how: 'TM28', usage: '지진 전까지 땅 주력. 마티스·강연전 담당' },
      { move: '암석봉인', how: 'TM39', usage: '스톤샤워 전 임시 바위 기술' },
      { move: '난동부리기', how: 'Lv.22', usage: '일찍 진화해야 배울 수 있는 노말 공격. 메가혼 전 임시' },
      { move: '두번차기', how: 'Lv.1', usage: '니드런♂ 시절(Lv.12)부터 쓰던 기술. 풀베기를 지울 때까지 임시 격투 기술' },
      { move: '풀베기', how: 'HM01', usage: '상트앙느호 ~ 연분홍시티 이동용. 지운 뒤 깨뜨리다로 교체' },
    ],
    notes: [
      '니드런♂ Lv.12 두번차기 → Lv.16 니드리노 → 달의돌 즉시 사용.',
      '니드리노 Lv.22 뿔찌르기를 기다리지 않는다. 니드킹 Lv.22 난동부리기를 배우고 높은 종족값을 일찍 쓴다.',
      '교체 순서: 구멍파기 → 지진, 암석봉인 → 스톤샤워, 두번차기·난동부리기 → Lv.43 메가혼, 풀베기 → 깨뜨리다.',
      '상트앙느호부터 연분홍시티까지 한 칸은 풀베기다. 3세대 기술머신은 쓰면 사라지므로 깨뜨리다는 풀베기를 지운 뒤에 가르친다.',
    ],
  },
  {
    pokemonId: 64,
    pokemon: '윤겔라',
    finalMoves: ['사이코키네시스', '전격파', 'HP회복', '리플렉터'],
    moveTable: [
      { move: '사이코키네시스', how: 'Lv.36', usage: '주력 에스퍼 기술. 독·격투 타입 처리' },
      { move: '전격파', how: 'TM34', usage: '물·비행 견제. 마티스 보상 1회성' },
      { move: 'HP회복', how: 'Lv.25', usage: '낮은 내구를 보완하는 회복기' },
      { move: '리플렉터', how: 'Lv.23', usage: '약한 물리내구 보완. 플래시 때문에 건너뛰었다면 TM33으로 배운다' },
      { move: '플래시', how: 'HM05', usage: '돌산터널용 선택 기술. 지운 뒤 리플렉터로 교체' },
      { move: '환상빔', how: 'Lv.21', usage: '사이코키네시스 전까지 주력' },
      { move: '염동력', how: 'Lv.16', usage: '진화 직후 임시 에스퍼 기술' },
      { move: '명상', how: 'TM04', usage: '전격파를 쥬피썬더에게 줬을 때의 대체. 초련 보상' },
    ],
    notes: [
      '캐이시 Lv.16 윤겔라 진화, 염동력 → Lv.21 환상빔 → Lv.36 사이코키네시스.',
      '플래시를 쓰지 않으면 Lv.23 리플렉터, Lv.25 HP회복을 차례로 배운다. 플래시를 넣었다면 Lv.23 리플렉터는 건너뛰고 Lv.25 HP회복을 먼저 챙긴다.',
      '건너뛴 리플렉터는 플래시를 지워도 저절로 돌아오지 않는다. 무지개 백화점 옥상의 아이에게 레모네이드를 주면 TM33 리플렉터를 받는다.',
      'TM29 사이코키네시스는 Lv.36 전에 필요하면 쓰고, 아니면 아껴 둔다.',
      'TM34 전격파는 1회성이다. 쥬피썬더에게 이미 썼다면 윤겔라는 TM04 명상 등으로 대체한다. 같은 1회성 기술머신을 두 포켓몬에게 겹쳐 배정하지 않는다.',
      '공격 종족값이 낮아 3세대에서 물리 판정인 섀도볼은 권장하지 않는다. 냉동빔·10만볼트는 배울 수 없다.',
    ],
  },
  {
    pokemonId: 135,
    pokemon: '쥬피썬더',
    finalMoves: ['10만볼트', '물기', '전기자석파', '전광석화'],
    moveTable: [
      { move: '10만볼트', how: 'TM24', usage: '주력 전기 기술. 칸나, 목호 갸라도스, 챔피언 거북왕 처리' },
      { move: '물기', how: 'Lv.30 (이브이)', usage: '초련·국화전 에스퍼·고스트 보조 견제' },
      { move: '전기자석파', how: 'Lv.42', usage: '빠른 상대 마비. 실프주식회사 1회성 기술가르침으로도 배운다' },
      { move: '전광석화', how: 'Lv.23', usage: '이브이 시절 기술 유지. 마무리 선공기' },
      { move: '전격파', how: 'TM34', usage: '10만볼트 전 임시 전기 기술. 윤겔라에게 줬다면 생략' },
    ],
    notes: [
      '무지개시티의 Lv.25 이브이를 Lv.30까지 키워 물기를 배운 뒤 천둥의돌을 쓴다. 전기 전력이 급하면 바로 진화해도 된다.',
      '고속이동은 기본 스피드가 높아 우선순위가 낮다. 물기는 최종 기술에 반드시 넣는다.',
    ],
  },
  {
    pokemonId: 143,
    pokemon: '잠만보',
    finalMoves: ['괴력', '섀도볼', '깨뜨리다', '잠자기'],
    moveTable: [
      { move: '괴력', how: 'HM04', usage: '노말 주력 겸 이동용 비전머신. 기술칸 절약' },
      { move: '섀도볼', how: 'TM30', usage: '국화의 고스트, 초련·챔피언의 에스퍼 견제' },
      { move: '깨뜨리다', how: 'TM31', usage: '노말·얼음·바위 견제' },
      { move: '잠자기', how: 'Lv.25', usage: '포획 시점부터 가지고 있는 회복기' },
      { move: '누르기', how: 'Lv.33', usage: '마비를 노리는 노말 공격. 깨뜨리다 대신 채용 가능' },
      { move: '은혜갚기', how: 'TM27', usage: '친밀도가 높을 때 강한 노말 공격. 깨뜨리다 대신 채용 가능' },
    ],
    notes: [
      'Lv.30으로 포획하며 누르기는 Lv.33에 배운다. 파이어레드 레벨업 잠자기는 Lv.25라 포획 시 이미 가지고 있는지 확인한다.',
      '괴력을 노말 주력으로 써서 기술칸을 아낀다. 누르기의 마비나 은혜갚기의 화력이 좋다면 깨뜨리다 대신 넣는다.',
      '특수내구가 높아 초련, 국화, 챔피언전의 교체 카드로 쓴다.',
    ],
  },
  {
    pokemonId: 131,
    pokemon: '라프라스',
    finalMoves: ['파도타기', '냉동빔', '누르기', '이상한빛'],
    moveTable: [
      { move: '파도타기', how: 'HM03', usage: '주력 물 기술 겸 이동용 비전머신' },
      { move: '냉동빔', how: 'Lv.31', usage: '목호 신뇽·망나뇽 처리 핵심' },
      { move: '누르기', how: 'Lv.13', usage: '받을 때부터 있는 노말 공격. 마비 기대' },
      { move: '이상한빛', how: 'Lv.19', usage: '받을 때부터 있는 혼란 보조' },
      { move: '멸망의노래', how: 'Lv.25', usage: '받을 때 배우고 있다. 파도타기·냉동빔이 생기면 교체' },
    ],
    notes: [
      '실프주식회사에서 Lv.25로 선물 받는다. Lv.31 냉동빔을 배우고, 누르기·이상한빛은 원래 기술을 그대로 둔다.',
      '받을 때는 물 타입 기술이 없다. 파도타기를 얻기 전까지는 누르기 등 보유 기술로 싸운다.',
      '냉동빔을 레벨업으로 배우므로 TM13 냉동빔은 사지 않는다.',
    ],
  },
]

export interface HmRow {
  hm: string
  move: string
  pokemon: string
  location: string
  badge: string
  note: string
}

export const FIRERED_STORY_HM_TABLE: HmRow[] = [
  { hm: 'HM01', move: '풀베기', pokemon: '니드킹', location: '상트앙느호 선장', badge: '블루배지', note: '필수. 갈색체육관·9번도로·무지개체육관·16번도로 민가에서 쓴다' },
  { hm: 'HM02', move: '공중날기', pokemon: '리자몽', location: '16번도로 민가 (풀베기 필요)', badge: '오렌지배지', note: '편의. Lv.36 리자몽 진화 후 습득' },
  { hm: 'HM03', move: '파도타기', pokemon: '라프라스', location: '사파리존 비밀의집', badge: '핑크배지', note: '필수. 독수 배지 필요. 라프라스 주력기 겸용' },
  { hm: 'HM04', move: '괴력', pokemon: '잠만보', location: '사파리존 금틀니를 원장에게 반환', badge: '무지개배지', note: '필수. 민화 배지 필요. 잠만보 노말 주력기 겸용' },
  { hm: 'HM05', move: '플래시', pokemon: '윤겔라 (선택)', location: '2번도로 오박사 조수, 포획 10종 필요', badge: '회색배지', note: '선택. 돌산터널에서만 쓴다' },
  { hm: 'HM06', move: '바위깨기', pokemon: '배정하지 않음', location: '일곱섬 1섬', badge: '골드배지', note: '첫 챔피언 클리어에 필요 없음' },
  { hm: 'HM07', move: '폭포오르기', pokemon: '배정하지 않음', location: '4섬 얼어붙은 폭포의 동굴', badge: '진홍색배지', note: '첫 챔피언 클리어에 필요 없음' },
]

export const FIRERED_STORY_HM_NOTES = [
  '비전머신 전담 포켓몬은 두지 않는다. 포켓몬센터에 들를 때마다 요원을 넣고 빼는 것보다 기술 한 칸을 잠시 내주는 편이 빠르다.',
  '전투에서 손해를 보는 칸은 풀베기와 플래시뿐이다. 공중날기·파도타기·괴력은 최종 기술 구성에 그대로 남는다.',
  '비전머신 기술은 다른 기술로 덮어쓸 수 없고, 연분홍시티의 기술을 잊게 해 주는 NPC에게서만 지울 수 있다.',
]

/** 풀베기·플래시를 들고 있는 동안의 기술 구성 */
export const FIRERED_STORY_HM_MOVESETS: { pokemonId: number; moves: string[] }[] = [
  { pokemonId: 6, moves: ['화염방사', '공중날기', '깨뜨리다', '드래곤클로'] },
  { pokemonId: 34, moves: ['지진', '스톤샤워', '메가혼', '풀베기'] },
  { pokemonId: 64, moves: ['사이코키네시스', '전격파', 'HP회복', '플래시'] },
  { pokemonId: 135, moves: ['10만볼트', '물기', '전기자석파', '전광석화'] },
  { pokemonId: 131, moves: ['파도타기', '냉동빔', '누르기', '이상한빛'] },
  { pokemonId: 143, moves: ['괴력', '섀도볼', '깨뜨리다', '잠자기'] },
]

export const FIRERED_STORY_HM_MOVESET_NOTE =
  '아직 배우지 못한 기술 자리는 임시 기술로 채운다. 니드킹은 지진 전까지 구멍파기, Lv.43 메가혼 전까지 난동부리기나 두번차기를 쓴다.'

export interface HmTimelineRow {
  area: string
  action: string
}

export const FIRERED_STORY_HM_TIMELINE: HmTimelineRow[] = [
  { area: '상트앙느호', action: '니드킹에게 풀베기 습득' },
  { area: '돌산터널 이전 (선택)', action: '윤겔라에게 플래시 습득. 화면이 어두워도 괜찮다면 생략' },
  { area: '무지개시티 · 16번도로', action: '리자몽에게 공중날기 습득. 아직 리자드라면 Lv.36 진화 후' },
  { area: '연분홍시티', action: '라프라스에게 파도타기, 잠만보에게 괴력 습득. 풀베기·플래시 삭제 가능' },
  { area: '사천왕 도전 이전', action: '아직 남아 있다면 풀베기·플래시를 지우고 전투 기술 복구' },
]

export interface HmRemoveRow {
  pokemon: string
  removeMove: string
  newMove: string
  source: string
}

export const FIRERED_STORY_HM_REMOVE: HmRemoveRow[] = [
  { pokemon: '니드킹', removeMove: '풀베기', newMove: '깨뜨리다', source: 'TM31. 무지개 백화점에서 구매' },
  { pokemon: '윤겔라', removeMove: '플래시', newMove: '리플렉터', source: 'TM33. 무지개 백화점 옥상의 아이에게 레모네이드를 주고 획득' },
]

export const FIRERED_STORY_HM_REMOVE_NOTES = [
  '풀베기가 꼭 필요한 곳은 모두 연분홍시티보다 앞에 있다. 16번도로 민가에서 공중날기까지 얻었다면 연분홍시티에서 바로 지워도 첫 챔피언까지 막히지 않는다.',
  '풀베기로만 갈 수 있는 길가 아이템을 더 챙길 생각이면 볼일을 마친 뒤에 지운다.',
  '깨뜨리다와 리플렉터 기술머신을 무지개시티에서 미리 챙겨 두면 연분홍시티에서 지운 자리에 바로 가르칠 수 있다.',
]

export interface TmRow {
  tm: string
  move: string
  target: string
  location: string
  priority: string
  desc: string
}

export const FIRERED_STORY_TM_PRIORITY: TmRow[] = [
  { tm: 'TM28', move: '구멍파기', target: '니드킹', location: '블루시티 로켓단 / 무지개 백화점', priority: '높음', desc: '지진 전까지 마티스·강연전 담당' },
  { tm: 'TM31', move: '깨뜨리다', target: '리자몽 / 잠만보 / 니드킹', location: '상트앙느호 / 무지개 백화점 (추가 구매 가능)', priority: '높음', desc: '상트앙느호 것은 리자드에게 준다. 니드킹은 풀베기를 지운 뒤 백화점 구매분으로 배운다' },
  { tm: 'TM34', move: '전격파', target: '윤겔라 (또는 쥬피썬더 임시)', location: '갈색시티 체육관, 마티스 격파 보상', priority: '높음', desc: '1회성. 둘 중 한 마리에게만 준다' },
  { tm: '기술가르침', move: '스톤샤워', target: '니드킹', location: '돌산터널', priority: '높음', desc: '1회성. 리자몽도 배울 수 있지만 니드킹에게 준다' },
  { tm: 'TM24', move: '10만볼트', target: '쥬피썬더', location: '무지개시티 게임코너 4,000코인', priority: '매우 높음', desc: '쥬피썬더의 핵심 주력기' },
  { tm: 'TM30', move: '섀도볼', target: '잠만보', location: '무지개시티 게임코너 4,500코인', priority: '높음', desc: '국화·초련·챔피언의 에스퍼·고스트 견제' },
  { tm: 'TM29', move: '사이코키네시스', target: '윤겔라 (조기 습득 선택)', location: '노랑시티 NPC', priority: '선택', desc: '윤겔라가 Lv.36에 레벨업으로 배우므로 급할 때만 쓴다' },
  { tm: '기술가르침', move: '전기자석파', target: '쥬피썬더 (선택)', location: '실프주식회사', priority: '선택', desc: '1회성. 쥬피썬더는 Lv.42에 레벨업으로도 배운다' },
  { tm: 'TM26', move: '지진', target: '니드킹', location: '상록시티 체육관, 비주기 격파 보상', priority: '매우 높음', desc: '니드킹의 최종 주력기' },
  { tm: 'TM02', move: '드래곤클로', target: '리자몽', location: '챔피언로드', priority: '중간', desc: '사천왕 전 리자몽의 네 번째 기술' },
]

export const FIRERED_STORY_TM_OPTIONAL: TmRow[] = [
  { tm: 'TM39', move: '암석봉인', target: '니드킹 임시', location: '회색시티 체육관, 웅 격파 보상', priority: '중간', desc: '스톤샤워 전 임시 바위 기술' },
  { tm: 'TM33', move: '리플렉터', target: '윤겔라 (플래시를 쓴 경우)', location: '무지개 백화점 옥상, 레모네이드와 교환', priority: '선택', desc: '플래시 때문에 Lv.23 리플렉터를 건너뛰었을 때 쓴다' },
  { tm: 'TM04', move: '명상', target: '윤겔라 대체', location: '노랑시티 체육관, 초련 격파 보상', priority: '선택', desc: '전격파를 쥬피썬더에게 줬을 때 윤겔라의 네 번째 기술' },
  { tm: 'TM27', move: '은혜갚기', target: '잠만보 선택', location: '12번도로', priority: '선택', desc: '친밀도가 높으면 깨뜨리다 대신 채용 가능' },
  { tm: 'TM38', move: '불대문자', target: '리자몽 선택', location: '홍련섬 체육관, 강연 격파 보상', priority: '선택', desc: '고위력이지만 명중이 화염방사보다 낮다' },
  { tm: 'TM13', move: '냉동빔', target: '불필요', location: '무지개시티 게임코너 4,000코인', priority: '낮음', desc: '라프라스가 Lv.31에 레벨업으로 배운다' },
  { tm: 'TM35', move: '화염방사', target: '불필요', location: '무지개시티 게임코너 4,000코인', priority: '낮음', desc: '리자드가 Lv.34에 레벨업으로 배운다' },
]

export const FIRERED_STORY_TM_NOTES = [
  '게임코너 코인을 전부 돈으로 사면 10만볼트 80,000원, 섀도볼 90,000원으로 총 170,000원이 든다.',
  '냉동빔·화염방사를 레벨업으로 배우면 코인 비용 160,000원을 아낀다.',
  '돈이 모자라면 배틀서처로 트레이너 재대전을 하고, 포획 40종을 채웠다면 부적금화(선택)를 쓴다.',
  '모든 기술머신은 쓰면 사라진다. 다만 상점·게임코너에서 다시 살 수 있는 종류도 있다.',
  '같은 1회성 기술머신·기술가르침을 두 포켓몬에게 겹쳐 배정하지 않는다 (전격파, 스톤샤워, 전기자석파, 지진).',
]

export interface PartyStage {
  title: string
  members: string[]
  goals: string[]
}

export const FIRERED_STORY_STAGES: PartyStage[] = [
  {
    title: '초반: 태초마을 ~ 회색시티',
    members: ['파이리', '캐터피 / 버터플', '피카츄 (선택)', '망키 (선택)'],
    goals: [
      '파이리는 Lv.13 메탈클로를 배워 웅전 주력으로 쓴다.',
      '캐터피·단데기는 Lv.10 버터플로 진화시켜 염동력으로 웅전을 보조한다.',
      '망키는 웅전 안정성이 더 필요할 때만 잡는다. 니드런♂은 웅 격파 후에 잡으므로 웅전에 나오지 않는다.',
    ],
  },
  {
    title: '초중반: 달맞이산 ~ 갈색시티',
    members: ['리자드', '니드리노 / 니드킹', '버터플', '캐이시 / 윤겔라', '피카츄 / 뚜벅쵸'],
    goals: [
      '니드런♂은 Lv.16 니드리노가 되면 바로 달의돌을 쓴다.',
      '버터플을 Lv.15까지 키워 수면가루를 배우고, 24·25번도로에서 캐이시를 잡는다.',
      '이슬전은 피카츄 또는 뚜벅쵸 중심으로, 버터플 수면가루로 보조한다.',
      '마티스는 니드킹 구멍파기로 처리한다. 전격파는 윤겔라에게 주는 것이 기본이다.',
      '상트앙느호에서 얻은 풀베기는 니드킹에게 가르친다. 따로 요원을 잡지 않는다.',
    ],
  },
  {
    title: '중반: 보라타운 ~ 무지개시티 ~ 포켓몬타워',
    members: ['리자드 / 리자몽', '니드킹', '윤겔라', '이브이 / 쥬피썬더', '버터플', '잠만보'],
    goals: [
      '돌산터널에서 니드킹에게 스톤샤워를 가르친다. 플래시를 쓴다면 들어가기 전에 윤겔라에게 가르친다.',
      '무지개시티에서 이브이를 얻고 Lv.30 물기 후 쥬피썬더로 진화한다. 로켓단 아지트에서 실프스코프를 먼저 얻는다.',
      '포켓몬타워의 고스트·독 타입은 윤겔라가 맡는다. 포켓몬피리를 얻으면 버터플 수면가루로 잠만보를 잡는다.',
    ],
  },
  {
    title: '후반: 노랑시티 ~ 연분홍시티 ~ 홍련섬 ~ 상록시티',
    members: ['리자몽', '니드킹', '윤겔라', '쥬피썬더', '잠만보', '라프라스'],
    goals: [
      '실프주식회사에서 라프라스를 받아 버터플과 교체하고, 이후 파티는 바꾸지 않는다.',
      '독수는 윤겔라 에스퍼 공격으로 처리한다.',
      '사파리존에서 파도타기와 금틀니를 얻고, 라프라스에게 파도타기, 잠만보에게 괴력을 가르친다.',
      '연분홍시티에서 니드킹의 풀베기를 깨뜨리다로, 윤겔라의 플래시를 리플렉터로 바꾼다.',
      '상록체육관에서 비주기를 격파한 뒤 지진을 니드킹에게 배정한다.',
    ],
  },
  {
    title: '사천왕 전 최종 준비',
    members: ['리자몽', '니드킹', '윤겔라', '쥬피썬더', '잠만보', '라프라스'],
    goals: [
      '리자몽: 화염방사, 공중날기, 깨뜨리다, 드래곤클로',
      '니드킹: 지진, 스톤샤워, 깨뜨리다, 메가혼',
      '윤겔라: 사이코키네시스, 전격파, HP회복, 리플렉터',
      '쥬피썬더: 10만볼트, 물기, 전기자석파, 전광석화',
      '잠만보: 괴력, 섀도볼, 깨뜨리다, 잠자기',
      '라프라스: 파도타기, 냉동빔, 누르기, 이상한빛',
    ],
  },
]

export interface BossSection {
  title: string
  rows: { opponent: string; answer: string }[]
  notes?: string[]
}

export const FIRERED_STORY_GYMS: BossSection[] = [
  {
    title: '회색체육관 웅',
    rows: [
      { opponent: '꼬마돌 Lv.12 (선두, 바위/땅)', answer: '파이리 메탈클로 (바위 2배) / 버터플 염동력' },
      { opponent: '롱스톤 Lv.14 (바위/땅)', answer: '파이리 메탈클로 / 버터플 염동력 / 망키 안다리걸기 (선택)' },
    ],
    notes: [
      '염동력은 바위·땅에 보통 데미지다. 롱스톤의 암석봉인은 버터플에게 4배이므로 버터플 혼자 맡기지 않는다.',
      '니드런♂은 웅 격파 후 3번도로에서 잡으므로 이 전투에는 나오지 않는다.',
    ],
  },
  {
    title: '블루체육관 이슬',
    rows: [
      { opponent: '별가사리 Lv.18 (선두)', answer: '피카츄 전기 기술 (2배) / 뚜벅쵸 풀 기술 (2배)' },
      { opponent: '아쿠스타 Lv.21 (물/에스퍼)', answer: '피카츄 전기 기술 / 뚜벅쵸 풀 기술 + 버터플 수면가루 보조' },
    ],
    notes: ['파이리 스타팅의 최대 초반 고비다.', '피카츄와 뚜벅쵸 중 하나만 키워도 되지만, 버터플 수면가루로 아쿠스타를 잠재우면 훨씬 안정적이다.'],
  },
  {
    title: '갈색체육관 마티스',
    rows: [
      { opponent: '찌리리공 Lv.21 (선두)', answer: '니드킹 구멍파기 (땅 2배)' },
      { opponent: '피카츄 Lv.18', answer: '니드킹 구멍파기' },
      { opponent: '라이츄 Lv.24', answer: '니드킹 구멍파기' },
    ],
    notes: ['전기 기술은 니드킹에게 통하지 않으므로 안정적으로 처리할 수 있다.'],
  },
  {
    title: '무지개체육관 민화',
    rows: [
      { opponent: '우츠보트 Lv.29 (선두, 풀/독)', answer: '리자드·리자몽 불꽃 기술 (2배) / 윤겔라 에스퍼 기술 (2배)' },
      { opponent: '덩쿠리 Lv.24 (풀)', answer: '리자드·리자몽 불꽃 기술 (2배)' },
      { opponent: '라플레시아 Lv.29 (풀/독)', answer: '리자드·리자몽 불꽃 기술 (2배) / 윤겔라 에스퍼 기술 (2배)' },
    ],
    notes: ['파이리 스타팅이 가장 편해지는 구간이다.', '독 타입이 섞인 상대는 윤겔라로도 견제할 수 있다.'],
  },
  {
    title: '연분홍체육관 독수',
    rows: [
      { opponent: '또가스 Lv.37 (선두)', answer: '윤겔라 사이코키네시스 / 환상빔 (에스퍼가 독에 2배)' },
      { opponent: '질뻐기 Lv.39', answer: '윤겔라 사이코키네시스 / 니드킹 구멍파기' },
      { opponent: '또가스 Lv.37', answer: '윤겔라 사이코키네시스' },
      { opponent: '또도가스 Lv.43', answer: '에이스. 윤겔라 사이코키네시스 (에스퍼 2배)' },
    ],
    notes: ['또가스 계열은 부유 특성이라 땅 기술이 통하지 않는다.'],
  },
  {
    title: '노랑체육관 초련',
    rows: [
      { opponent: '윤겔라 Lv.38 (선두)', answer: '잠만보 섀도볼 (고스트 2배) / 쥬피썬더 물기 (악 2배)' },
      { opponent: '마임맨 Lv.37', answer: '잠만보 섀도볼 / 쥬피썬더 물기' },
      { opponent: '도나리 Lv.38 (벌레/독)', answer: '리자몽 화염방사 (불꽃 2배)' },
      { opponent: '후딘 Lv.43', answer: '에이스. 잠만보 섀도볼 / 니드킹 메가혼 (배웠다면)' },
    ],
    notes: [
      '10만볼트는 에스퍼 타입에 보통 데미지다. 2배를 노리는 것은 악 타입인 물기다.',
      '후딘의 특수 공격이 강하므로 잠만보의 특수내구가 유용하다. 우리 윤겔라는 에스퍼끼리라 효과가 별로다.',
    ],
  },
  {
    title: '홍련체육관 강연',
    rows: [
      { opponent: '가디 Lv.42 (선두)', answer: '라프라스 파도타기 (물 2배) / 니드킹 구멍파기 (땅 2배)' },
      { opponent: '포니타 Lv.40', answer: '라프라스 파도타기 / 니드킹 구멍파기' },
      { opponent: '날쌩마 Lv.42', answer: '라프라스 파도타기 / 니드킹 구멍파기' },
      { opponent: '윈디 Lv.47', answer: '에이스. 라프라스 파도타기' },
    ],
    notes: ['이 시점의 니드킹은 아직 지진이 없다. 지진은 다음 상록체육관 보상이다.'],
  },
  {
    title: '상록체육관 비주기',
    rows: [
      { opponent: '뿔카노 Lv.45 (선두, 땅/바위)', answer: '라프라스 파도타기 (물 4배)' },
      { opponent: '닥트리오 Lv.42 (땅)', answer: '라프라스 파도타기' },
      { opponent: '니드퀸 Lv.44', answer: '라프라스 파도타기 / 윤겔라 사이코키네시스' },
      { opponent: '니드킹 Lv.45', answer: '라프라스 파도타기 / 윤겔라 사이코키네시스' },
      { opponent: '뿔카노 Lv.50', answer: '에이스. 파이어레드는 마지막도 뿔카노다(1세대는 코뿌리). 라프라스 파도타기 4배' },
    ],
    notes: ['라프라스 파도타기가 중심이다. 니드퀸·니드킹은 독 타입이라 윤겔라 에스퍼로도 견제한다.', '격파 후 지진을 얻으면 니드킹에게 배정한다.'],
  },
]

export const FIRERED_STORY_ELITE4: BossSection[] = [
  {
    title: '사천왕 칸나',
    rows: [
      { opponent: '쥬레곤', answer: '쥬피썬더 10만볼트' },
      { opponent: '파르셀', answer: '쥬피썬더 10만볼트' },
      { opponent: '야도란', answer: '쥬피썬더 10만볼트' },
      { opponent: '루주라', answer: '리자몽 화염방사' },
      { opponent: '라프라스', answer: '쥬피썬더 10만볼트' },
    ],
    notes: ['쥬피썬더가 칸나전 핵심이다.', '루주라는 얼음·에스퍼라 리자몽 화염방사로 처리한다.'],
  },
  {
    title: '사천왕 시바',
    rows: [
      { opponent: '롱스톤', answer: '라프라스 파도타기' },
      { opponent: '홍수몬', answer: '윤겔라 사이코키네시스 / 리자몽 공중날기' },
      { opponent: '시라소몬', answer: '윤겔라 사이코키네시스 / 리자몽 공중날기' },
      { opponent: '롱스톤', answer: '라프라스 파도타기' },
      { opponent: '괴력몬', answer: '윤겔라 사이코키네시스 / 리자몽 공중날기' },
    ],
    notes: ['롱스톤은 라프라스가 가장 편하다.', '격투 타입은 윤겔라 또는 리자몽으로 처리한다. 윤겔라는 물리내구가 낮으니 선공을 잡을 때만 낸다.'],
  },
  {
    title: '사천왕 국화',
    rows: [
      { opponent: '팬텀', answer: '잠만보 섀도볼 / 윤겔라 사이코키네시스' },
      { opponent: '골뱃', answer: '쥬피썬더 10만볼트 / 라프라스 냉동빔' },
      { opponent: '고우스트', answer: '잠만보 섀도볼 / 윤겔라 사이코키네시스' },
      { opponent: '아보크', answer: '윤겔라 사이코키네시스 / 니드킹 지진' },
      { opponent: '팬텀', answer: '잠만보 섀도볼 / 윤겔라 사이코키네시스' },
    ],
    notes: [
      '잠만보 섀도볼을 먼저 쓰고, 윤겔라 에스퍼 공격으로 보조한다.',
      '팬텀·고우스트는 부유 특성이라 지진이 통하지 않는다.',
      '3세대 고스트 기술은 물리 판정이다. 고스트에 약한 윤겔라는 섀도볼·나이트헤드를 맞지 않게 교체 타이밍을 잡는다.',
      '수면, 혼란, 독 상태이상에 대비해 회복 아이템을 준비한다.',
    ],
  },
  {
    title: '사천왕 목호',
    rows: [
      { opponent: '갸라도스', answer: '쥬피썬더 10만볼트 (전기 4배)' },
      { opponent: '신뇽', answer: '라프라스 냉동빔' },
      { opponent: '신뇽', answer: '라프라스 냉동빔' },
      { opponent: '프테라', answer: '라프라스 파도타기 / 쥬피썬더 10만볼트' },
      { opponent: '망나뇽', answer: '라프라스 냉동빔 (얼음 4배)' },
    ],
    notes: ['라프라스 냉동빔이 목호전 핵심이다.', '프테라는 바위 기술로 리자몽을 위협하므로 리자몽을 내지 않는 것이 안전하다.'],
  },
]

export const FIRERED_STORY_CHAMPION_ROWS = [
  { opponent: '피죤투', answer: '쥬피썬더 10만볼트' },
  { opponent: '후딘', answer: '잠만보 섀도볼' },
  { opponent: '코뿌리', answer: '라프라스 파도타기' },
  { opponent: '윈디', answer: '라프라스 파도타기' },
  { opponent: '나시', answer: '리자몽 화염방사' },
  { opponent: '거북왕', answer: '쥬피썬더 10만볼트' },
]

export const FIRERED_STORY_CHAMPION_NOTES = [
  '파이리 스타팅 기준으로 라이벌은 최종적으로 거북왕을 사용한다.',
  '챔피언전의 핵심은 후딘과 거북왕이다. 후딘은 잠만보로 받아 섀도볼로, 거북왕은 쥬피썬더로 처리한다.',
]

export interface ItemRow {
  item: string
  location: string
  kind: string
}

export const FIRERED_STORY_ITEMS: ItemRow[] = [
  { item: '러닝슈즈', location: '웅 격파 후 3번도로 입구', kind: '편의' },
  { item: '승선티켓', location: '이수재', kind: '필수' },
  { item: '자전거', location: '갈색시티 자전거 교환권 → 블루시티', kind: '편의' },
  { item: '배틀서처', location: '갈색시티 포켓몬센터', kind: '권장' },
  { item: '동전케이스', location: '무지개시티 식당', kind: '게임코너 이용' },
  { item: '차', location: '무지개맨션', kind: '노랑시티 진입' },
  { item: '실프스코프', location: '로켓단 아지트', kind: '기본 진행' },
  { item: '포켓몬피리', location: '포켓몬타워 클리어', kind: '기본 진행' },
  { item: '다우징머신', location: '11번도로, 포획 30종', kind: '선택' },
  { item: '부적금화', location: '16번도로, 포획 40종', kind: '선택' },
  { item: '학습장치', location: '15번도로, 포획 50종', kind: '선택' },
  { item: '먹다남은음식', location: '잠만보가 있던 자리에서 다우징머신 사용', kind: '선택' },
  { item: '마스터볼', location: '실프주식회사 구출 보상', kind: '선택적 사용' },
  { item: '비밀의열쇠', location: '홍련섬 포켓몬저택', kind: '필수' },
]

export const FIRERED_STORY_ITEM_NOTES = [
  '사천왕 전에 회복약, 상태이상 치료약, 기력의조각, PP 회복 아이템을 챙긴다.',
  '도감 포획 수가 필요한 아이템은 최단 진행의 필수 조건이 아니다.',
]

export const FIRERED_STORY_SUMMARY_TABLE: { stage: string; strategy: string }[] = [
  { stage: '웅전', strategy: '파이리 메탈클로 + 버터플 염동력, 필요하면 망키' },
  { stage: '이슬전', strategy: '피카츄 또는 뚜벅쵸로 공격, 버터플 수면가루 보조' },
  { stage: '초중반', strategy: '버터플 수면가루로 캐이시 포획, 니드런♂은 Lv.16에 바로 니드킹' },
  { stage: '중반', strategy: '실프스코프를 먼저 얻고 포켓몬타워, 잠만보 합류. 풀베기는 니드킹, 플래시는 윤겔라' },
  { stage: '후반', strategy: '실프주식회사를 먼저 들러 라프라스 조기 합류, 독수는 윤겔라. 연분홍시티에서 풀베기·플래시 삭제' },
  { stage: '사천왕', strategy: '쥬피썬더로 칸나·목호 갸라도스, 윤겔라로 시바 격투, 잠만보로 국화, 라프라스로 목호 드래곤' },
  { stage: '챔피언', strategy: '잠만보로 후딘, 쥬피썬더로 거북왕·피죤투, 라프라스로 코뿌리·윈디, 리자몽으로 나시' },
]

export interface SupportRow {
  pokemonId: number
  pokemon: string
  usage: string
}

export const FIRERED_STORY_SUPPORT: SupportRow[] = [
  { pokemonId: 12, pokemon: '버터플', usage: '웅전 보조, 캐이시·잠만보 수면가루 포획 담당' },
  { pokemonId: 56, pokemon: '망키 / 성원숭', usage: '웅전 안정성 확보용 선택지' },
  { pokemonId: 25, pokemon: '피카츄 / 라이츄', usage: '쥬피썬더 전까지 전기 임시 요원' },
  { pokemonId: 44, pokemon: '냄새꼬 / 라플레시아', usage: '이슬전 풀 공격' },
  { pokemonId: 102, pokemon: '아라리 / 나시', usage: '선택형 대체 엔트리. 아라리 Lv.25 저리가루 후 조기 진화, 또는 아라리 Lv.37 수면가루 후 진화' },
  { pokemonId: 65, pokemon: '후딘', usage: '통신교환이 가능하면 윤겔라를 진화. 필수 아님' },
  { pokemonId: 121, pokemon: '아쿠스타', usage: '별가사리는 리프그린 한정이라 교환이 필요하다. 라프라스 대체 고속 특수 딜러' },
]

export const FIRERED_STORY_CAUTIONS = [
  '파이어레드는 3세대 기준이므로 물리·특수가 기술이 아니라 타입으로 갈린다.',
  '불꽃, 물, 풀, 전기, 얼음, 에스퍼, 드래곤, 악 타입 기술은 특수 판정이다.',
  '노말, 격투, 독, 땅, 비행, 벌레, 바위, 고스트, 강철 타입 기술은 물리 판정이다.',
  '윤겔라는 특공·스피드가 높지만 물리내구가 낮다. 악·고스트·벌레 기술을 쓰는 상대 앞에는 내지 않는다.',
  '쥬피썬더는 10만볼트 의존도가 높으므로 게임코너 코인 비용을 미리 준비한다.',
  '돌 진화 전후 레벨업 기술은 파이어레드·리프그린 학습표로 확인한다. 핵심 기술을 배운 뒤 진화하는 것이 안전하지만, 니드킹처럼 일찍 진화하는 편이 나은 경우도 있다.',
]

// 본문 텍스트 속 포켓몬 이름을 자동으로 링크로 바꿔주기 위한 이름→ID 매핑.
const FIRERED_STORY_NAME_TO_ID_ENTRIES: [string, number][] = [
  ['캐터피', 10],
  ['단데기', 11],
  ['버터플', 12],
  ['파오리', 83],
  ['파이리', 4],
  ['리자드', 5],
  ['리자몽', 6],
  ['피카츄', 25],
  ['라이츄', 26],
  ['니드런♂', 32],
  ['니드런♀', 29],
  ['니드리나', 30],
  ['니드퀸', 31],
  ['니드리노', 33],
  ['니드킹', 34],
  ['삐삐', 35],
  ['픽시', 36],
  ['식스테일', 37],
  ['나인테일', 38],
  ['푸린', 39],
  ['푸크린', 40],
  ['뚜벅쵸', 43],
  ['냄새꼬', 44],
  ['라플레시아', 45],
  ['망키', 56],
  ['성원숭', 57],
  ['가디', 58],
  ['윈디', 59],
  ['슈륙챙이', 61],
  ['강챙이', 62],
  ['캐이시', 63],
  ['윤겔라', 64],
  ['후딘', 65],
  ['알통몬', 66],
  ['근육몬', 67],
  ['괴력몬', 68],
  ['모다피', 69],
  ['우츠동', 70],
  ['우츠보트', 71],
  ['꼬마돌', 74],
  ['데구리', 75],
  ['딱구리', 76],
  ['포니타', 77],
  ['날쌩마', 78],
  ['야돈', 79],
  ['야도란', 80],
  ['셀러', 90],
  ['파르셀', 91],
  ['고오스', 92],
  ['고우스트', 93],
  ['팬텀', 94],
  ['롱스톤', 95],
  ['찌리리공', 100],
  ['아라리', 102],
  ['나시', 103],
  ['텅구리', 105],
  ['또도가스', 110],
  ['또가스', 109],
  ['질뻐기', 89],
  ['뿔카노', 111],
  ['코뿌리', 112],
  ['덩쿠리', 114],
  ['별가사리', 120],
  ['아쿠스타', 121],
  ['마임맨', 122],
  ['도나리', 49],
  ['루주라', 124],
  ['갸라도스', 130],
  ['라프라스', 131],
  ['이브이', 133],
  ['샤미드', 134],
  ['쥬피썬더', 135],
  ['부스터', 136],
  ['프테라', 142],
  ['잠만보', 143],
  ['신뇽', 148],
  ['망나뇽', 149],
  ['골뱃', 42],
  ['닥트리오', 51],
  ['시라소몬', 106],
  ['홍수몬', 107],
  ['야도킹', 199],
  ['강철톤', 208],
  ['스라크', 123],
  ['핫삼', 212],
  ['쥬레곤', 87],
  ['피죤투', 18],
  ['거북왕', 9],
  ['아보크', 24],
]

export interface TradeEvoRow {
  pokemonId: number
  before: string
  after: string
  catchLocation: string
  timing: string
  note: string
}

/** 첫 챔피언 전에 할 수 있는 교환 진화 */
export const FIRERED_STORY_TRADE_EVO_TABLE: TradeEvoRow[] = [
  {
    pokemonId: 65,
    before: '윤겔라',
    after: '후딘',
    catchLocation: '캐이시: 24·25번도로',
    timing: '윤겔라 Lv.16 이후 언제든',
    note: '이 공략의 윤겔라를 그대로 강화한다. 교환이 어려우면 윤겔라로도 충분하다',
  },
  {
    pokemonId: 68,
    before: '근육몬',
    after: '괴력몬',
    catchLocation: '알통몬: 돌산터널 / 근육몬: 챔피언로드 또는 알통몬 Lv.28 진화',
    timing: '근육몬 확보 즉시',
    note: '3세대 물리 격투 딜러. 잠만보와 역할이 일부 겹친다',
  },
  {
    pokemonId: 76,
    before: '데구리',
    after: '딱구리',
    catchLocation: '꼬마돌: 달맞이산·돌산터널 / 데구리: 꼬마돌 Lv.25 진화',
    timing: '데구리 확보 즉시',
    note: '바위·땅 복합 탱커. 니드킹과 땅 담당이 겹친다',
  },
  {
    pokemonId: 94,
    before: '고우스트',
    after: '팬텀',
    catchLocation: '고오스·고우스트: 포켓몬타워 (실프스코프 필요)',
    timing: '고우스트 확보 즉시',
    note: '고스트·독 복합 + 부유 특성. 이 공략에서는 잠만보 섀도볼이 고스트 견제를 맡는다',
  },
]

/** 전국도감 이후에만 가능한 교환 진화 — 첫 챔피언 전에는 진화시킬 수 없다 */
export const FIRERED_STORY_TRADE_EVO_POSTGAME: TradeEvoRow[] = [
  {
    pokemonId: 199,
    before: '야돈',
    after: '야도킹',
    catchLocation: '야돈: 파이어레드에서는 교환으로만 입수',
    timing: '전국도감 이후, 왕의징표석을 지니게 하고 교환',
    note: '야도란이 아니라 야돈이 진화한다',
  },
  {
    pokemonId: 208,
    before: '롱스톤',
    after: '강철톤',
    catchLocation: '롱스톤: 돌산터널·챔피언로드',
    timing: '전국도감 이후, 메탈코트를 지니게 하고 교환',
    note: '강철톤은 2세대 포켓몬이라 관동도감 단계에서는 진화하지 않는다',
  },
  {
    pokemonId: 212,
    before: '스라크',
    after: '핫삼',
    catchLocation: '스라크: 사파리존 / 무지개 게임코너',
    timing: '전국도감 이후, 메탈코트를 지니게 하고 교환',
    note: '핫삼은 2세대 포켓몬이라 관동도감 단계에서는 진화하지 않는다',
  },
]

export const FIRERED_STORY_NAME_TO_ID = new Map(
  [...FIRERED_STORY_NAME_TO_ID_ENTRIES].sort((a, b) => b[0].length - a[0].length),
)

/**
 * 이 공략 본문에 등장하는 기술 이름 화이트리스트.
 * 전체 기술로 자동 매칭하면 "역할"·"방어" 같은 일반 명사나 다른 낱말의 일부가
 * 기술로 잘못 링크된다. 본문에 새 기술을 쓰면 여기에도 추가해야 링크가 걸린다.
 */
export const FIRERED_STORY_MOVE_NAMES: ReadonlySet<string> = new Set([
  '사이코키네시스', '10만볼트', '드래곤클로', '메탈클로', '난동부리기', '안다리걸기',
  '멸망의노래', '베어가르기', '잎날가르기', '전기자석파', '꽃잎댄스', '화염바퀴',
  '폭포오르기', 'HP회복', '공중날기', '구멍파기', '깨뜨리다', '수면가루', '저리가루',
  '날개치기', '두번차기', '바위깨기', '불대문자', '뿔찌르기', '스톤샤워', '암석봉인',
  '오로라빔', '은혜갚기', '이상한빛', '작아지기', '전광석화', '파도타기', '화염방사',
  '리플렉터', '고속이동', '나이트헤드', '냉동빔', '누르기', '메가혼', '섀도볼',
  '잠자기', '전격파', '풀베기', '플래시', '염동력', '환상빔', '순간이동', '괴력',
  '물기', '명상', '신속',
])
