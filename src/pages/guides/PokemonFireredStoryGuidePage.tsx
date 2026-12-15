import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import { PokemonCard } from '../../components/pokemon/PokemonCard'
import { SpriteImage } from '../../components/pokemon/SpriteImage'
import { GuideTable } from '../../components/guide/GuideTable'
import { CellText } from '../../components/guide/CellText'
import { MOVE_STAT_HEADERS, moveStatCells } from '../../lib/moveStatCells'
import { PokemonLink } from '../../components/guide/PokemonLink'
import { MoveLink } from '../../components/guide/MoveLink'
import { linkifyGuideText } from '../../lib/linkifyGuideText'
import { SAMPLE_POKEMON, findSamplePokemon } from '../../data/sample/pokemon.sample'
import { CATEGORY_STYLE } from '../../lib/guideCategory'
import { cn } from '../../lib/cn'
import { GuidePageLayout } from '../../components/guide/GuidePageLayout'
import {
  FIRERED_STORY_CAUTIONS,
  FIRERED_STORY_CATCH_TABLE,
  FIRERED_STORY_CHAMPION_NOTES,
  FIRERED_STORY_BUTTERFREE_STEPS,
  FIRERED_STORY_CHAMPION_ROWS,
  FIRERED_STORY_ELITE4,
  FIRERED_STORY_ENTRY_NOTES,
  FIRERED_STORY_FINAL_PARTY_IDS,
  FIRERED_STORY_FINAL_ROLES,
  FIRERED_STORY_GOALS,
  FIRERED_STORY_GYMS,
  FIRERED_STORY_HM_MOVESET_NOTE,
  FIRERED_STORY_HM_MOVESETS,
  FIRERED_STORY_HM_NOTES,
  FIRERED_STORY_HM_REMOVE,
  FIRERED_STORY_HM_REMOVE_NOTES,
  FIRERED_STORY_HM_TABLE,
  FIRERED_STORY_HM_TIMELINE,
  FIRERED_STORY_ITEM_NOTES,
  FIRERED_STORY_ITEMS,
  FIRERED_STORY_MOVESETS,
  FIRERED_STORY_NAME_TO_ID,
  FIRERED_STORY_MOVE_NAMES,
  FIRERED_STORY_PRIORITIES,
  FIRERED_STORY_ROUTE,
  FIRERED_STORY_ROUTE_NOTES,
  FIRERED_STORY_STAGES,
  FIRERED_STORY_STONE_EVO_TABLE,
  FIRERED_STORY_TRADE_EVO_POSTGAME,
  FIRERED_STORY_TRADE_EVO_TABLE,
  FIRERED_STORY_SUMMARY_TABLE,
  FIRERED_STORY_SUPPORT,
  FIRERED_STORY_TEMP_NOTES,
  FIRERED_STORY_TEMP_POKEMON,
  FIRERED_STORY_TM_NOTES,
  FIRERED_STORY_TM_OPTIONAL,
  FIRERED_STORY_TM_PRIORITY,
} from '../../data/sample/pokemonFireredStory.data'

function HowBadge({ how }: { how: string }) {
  if (how.startsWith('HM')) return <span className="inline-block rounded bg-red-100 px-1.5 py-0.5 text-xxs font-bold text-red-700 dark:bg-red-900/40 dark:text-red-300">{how}</span>
  if (how.startsWith('TM')) return <span className="inline-block rounded bg-blue-100 px-1.5 py-0.5 text-xxs font-bold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">{how}</span>
  if (how.startsWith('Lv.')) return <span className="inline-block rounded bg-green-100 px-1.5 py-0.5 text-xxs font-bold text-green-700 dark:bg-green-900/40 dark:text-green-300">{how}</span>
  if (how === '기술가르침') return <span className="inline-block rounded bg-purple-100 px-1.5 py-0.5 text-xxs font-bold text-purple-700 dark:bg-purple-900/40 dark:text-purple-300">{how}</span>
  if (how === '번식기술') return <span className="inline-block rounded bg-orange-100 px-1.5 py-0.5 text-xxs font-bold text-orange-700 dark:bg-orange-900/40 dark:text-orange-300">{how}</span>
  return <span className="inline-block rounded bg-surface-hover px-1.5 py-0.5 text-xxs font-bold text-ink-muted">{how}</span>
}

function L(text: string) {
  return linkifyGuideText(text, FIRERED_STORY_NAME_TO_ID, FIRERED_STORY_MOVE_NAMES)
}

function SectionHeading({ children }: { children: string }) {
  return <h2 className="mb-3 text-lg font-black text-ink">{children}</h2>
}

export function PokemonFireredStoryGuidePage() {
  const style = CATEGORY_STYLE['공략']
  const finalParty = FIRERED_STORY_FINAL_PARTY_IDS.map((id) => SAMPLE_POKEMON.find((p) => p.id === id)).filter(Boolean)

  return (
    <GuidePageLayout generation="3세대" version="파이어레드·리프그린">
      <div className="mb-2 flex items-center gap-2">
        <Link to="/guides" className="text-sm font-bold text-ink-muted hover:text-ink">
          ← 공략 목록
        </Link>
        <span className={`rounded-chip bg-white px-2 py-0.5 text-xs font-bold ${style.pillClass}`}>공략</span>
      </div>

      <h1 className="mb-4 text-2xl font-black text-ink">포켓몬 파이어레드 스토리 엔트리 공략</h1>

      <div className={`mb-6 grid grid-cols-3 gap-2 rounded-card px-4 py-4 sm:grid-cols-6 ${style.bannerClass}`}>
        {finalParty.map(
          (p) =>
            p && (
              <div key={p.id} className="flex items-center justify-center">
                <SpriteImage src={p.artworkUrl ?? p.spriteUrl} alt={p.nameKo} width={96} height={96} pixelated={false} rounded="none" className="h-20 w-20 sm:h-24 sm:w-24" />
              </div>
            ),
        )}
      </div>

      {/* 기준 */}
      <Card className="mb-6 p-4">
        <SectionHeading>기준</SectionHeading>
        <ul className="list-disc space-y-1 pl-5 text-sm text-ink">
          <li>대상 게임: 포켓몬스터 파이어레드 (FireRed)</li>
          <li>세대 기준: 3세대 (파이어레드/리프그린)</li>
          <li>스타팅 포켓몬: 파이리</li>
          <li>통신교환 없이 첫 사천왕·챔피언 클리어까지</li>
          <li>제외 기준: 포켓몬스터 레드버전(1세대), 파이어레드 섬 퀘스트(전국도감 이후), 버그·글리치 활용</li>
        </ul>
        <p className="mt-3 text-sm font-bold text-ink-faint">목적</p>
        <ul className="list-disc space-y-1 pl-5 text-sm text-ink">
          {FIRERED_STORY_GOALS.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm font-bold text-ink-faint">우선순위</p>
        <ol className="list-decimal space-y-1 pl-5 text-sm text-ink">
          {FIRERED_STORY_PRIORITIES.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ol>
      </Card>

      {/* 최종 추천 엔트리 */}
      <Card className="mb-6 p-4">
        <SectionHeading>최종 추천 엔트리</SectionHeading>
        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {finalParty.map((p) => p && <PokemonCard key={p.id} pokemon={p} to={`/pokemon/${p.id}`} />)}
        </div>
        <GuideTable
          headers={['포켓몬', '주요 역할', '합류 시점']}
          rows={FIRERED_STORY_FINAL_ROLES.map((r) => [L(r.pokemon), r.role, L(r.joinTiming)])}
        />
        <ul className="leading-loose mt-3 list-disc space-y-0.5 pl-5 text-sm text-ink-muted">
          {FIRERED_STORY_ENTRY_NOTES.map((n, i) => (
            <li key={i} className="min-h-7">{L(n)}</li>
          ))}
        </ul>
      </Card>

      {/* 스토리 진행 순서 */}
      <Card className="mb-6 p-4">
        <SectionHeading>스토리 진행 순서</SectionHeading>
        <GuideTable
          headers={['단계', '지역', '주요 작업']}
          rows={FIRERED_STORY_ROUTE.map((r) => [r.step, r.area, <CellText key={r.step}>{L(r.tasks)}</CellText>])}
        />
        <ul className="leading-loose mt-3 list-disc space-y-0.5 pl-5 text-sm text-ink-muted">
          {FIRERED_STORY_ROUTE_NOTES.map((n, i) => (
            <li key={i} className="min-h-7">{L(n)}</li>
          ))}
        </ul>
      </Card>

      {/* 초중반 임시 포켓몬 */}
      <Card className="mb-6 p-4">
        <SectionHeading>초중반 임시 포켓몬</SectionHeading>
        <p className="mb-3 text-sm text-ink-muted">최종 엔트리 합류 전까지 임시로 운용하는 포켓몬이다.</p>
        <GuideTable
          headers={['포켓몬', '용도', '종료 시점']}
          rows={FIRERED_STORY_TEMP_POKEMON.map((r) => [L(r.pokemon), L(r.role), L(r.switchTiming)])}
        />
        <ul className="leading-loose mt-3 list-disc space-y-0.5 pl-5 text-sm text-ink-muted">
          {FIRERED_STORY_TEMP_NOTES.map((n, i) => (
            <li key={i} className="min-h-7">{L(n)}</li>
          ))}
        </ul>
      </Card>

      {/* 버터플 기본 육성 경로 */}
      <Card className="mb-6 p-4">
        <SectionHeading>버터플 기본 육성 경로</SectionHeading>
        <p className="mb-3 text-sm text-ink-muted">웅전 보조에서 캐이시 포획까지 버터플 한 마리로 이어 가는 기본 경로다.</p>
        <ol className="leading-loose list-decimal space-y-0.5 pl-5 text-sm text-ink">
          {FIRERED_STORY_BUTTERFREE_STEPS.map((n, i) => (
            <li key={i} className="min-h-7">{L(n)}</li>
          ))}
        </ol>
      </Card>

      {/* 포획 및 합류 시점 */}
      <Card className="mb-6 p-4">
        <SectionHeading>포획 및 합류 시점</SectionHeading>
        <GuideTable
          headers={['시점', '포켓몬', '확보 방법 및 목적']}
          rows={FIRERED_STORY_CATCH_TABLE.map((r) => [
            r.timing,
            <PokemonLink key={r.pokemonId} id={r.pokemonId} label={r.pokemon} />,
            r.note,
          ])}
        />
      </Card>

      {/* 포켓몬별 기술 배치 */}
      <Card className="mb-6 p-4">
        <SectionHeading>포켓몬별 기술 배치</SectionHeading>
        <div className="flex flex-col gap-6">
          {FIRERED_STORY_MOVESETS.map((m) => {
            const pokemon = findSamplePokemon(m.pokemonId)
            return (
              <div key={m.pokemonId} className="rounded-card border border-border-strong p-3">
                <Link to={`/pokemon/${m.pokemonId}`} className="mb-2 flex items-center gap-2">
                  <SpriteImage src={pokemon.spriteUrl} alt={pokemon.nameKo} width={48} height={48} className="h-12 w-12" />
                  <span className="text-base font-black text-ink hover:underline">{pokemon.nameKo}</span>
                </Link>

                <p className="mb-1 text-xs font-bold text-ink-faint">최종 기술 배치</p>
                <ul className="mb-3 list-disc space-y-0.5 pl-5 text-sm text-ink">
                  {m.finalMoves.map((move) => (
                    <li key={move}>
                      <MoveLink name={move} />
                    </li>
                  ))}
                </ul>

                <GuideTable
                  headers={['기술', ...MOVE_STAT_HEADERS, '습득', '용도']}
                  rows={m.moveTable.map((t) => [
                    <MoveLink key={`${t.move}-link`} name={t.move} />,
                    ...moveStatCells(t.move),
                    <HowBadge key={t.move} how={t.how} />,
                    <CellText key={`${t.move}-use`}>{t.usage}</CellText>,
                  ])}
                />

                <p className="mt-3 mb-1 text-xs font-bold text-ink-faint">메모</p>
                <ul className="leading-loose list-disc space-y-0.5 pl-5 text-sm text-ink-muted">
                  {m.notes.map((n, i) => (
                    <li key={i} className="min-h-7">{L(n)}</li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </Card>

      {/* 비전머신 배분 */}
      <Card className="mb-6 p-4">
        <SectionHeading>비전머신 배분 및 입수 위치</SectionHeading>
        <GuideTable
          headers={['HM', '기술', '추천 담당', '입수 위치', '필드 사용 조건', '비고']}
          rows={FIRERED_STORY_HM_TABLE.map((r) => [r.hm, <MoveLink key={`${r.hm}-mv`} name={r.move} stats />, L(r.pokemon), <CellText key={`${r.hm}-loc`}>{r.location}</CellText>, r.badge, <CellText key={`${r.hm}-note`}>{r.note}</CellText>])}
        />
        <ul className="leading-loose mt-3 list-disc space-y-0.5 pl-5 text-sm text-ink-muted">
          {FIRERED_STORY_HM_NOTES.map((n, i) => (
            <li key={i} className="min-h-7">{L(n)}</li>
          ))}
        </ul>

        <p className="mt-4 mb-2 text-sm font-bold text-ink-faint">진행 단계별 비전머신 운용</p>
        <GuideTable
          headers={['진행 구간', '운용']}
          rows={FIRERED_STORY_HM_TIMELINE.map((r) => [r.area, <CellText key={r.area}>{L(r.action)}</CellText>])}
        />

        <p className="mt-4 mb-2 text-sm font-bold text-ink-faint">풀베기·플래시를 포함한 기술 구성</p>
        <GuideTable
          headers={['포켓몬', '기술 1', '기술 2', '기술 3', '기술 4']}
          rows={FIRERED_STORY_HM_MOVESETS.map((r) => [
            <PokemonLink key={r.pokemonId} id={r.pokemonId} />,
            ...r.moves.map((move) => <MoveLink key={move} name={move} />),
          ])}
        />
        <p className="leading-loose mt-2 text-sm text-ink-muted">{L(FIRERED_STORY_HM_MOVESET_NOTE)}</p>

        <p className="mt-4 mb-2 text-sm font-bold text-ink-faint">연분홍시티에서 지울 기술</p>
        <GuideTable
          headers={['포켓몬', '삭제할 기술', '대체 기술', '입수 방법']}
          rows={FIRERED_STORY_HM_REMOVE.map((r) => [
            L(r.pokemon),
            <MoveLink key={r.removeMove} name={r.removeMove} />,
            <MoveLink key={r.newMove} name={r.newMove} />,
            <CellText key={`${r.newMove}-src`}>{r.source}</CellText>,
          ])}
        />
        <ul className="leading-loose mt-3 list-disc space-y-0.5 pl-5 text-sm text-ink-muted">
          {FIRERED_STORY_HM_REMOVE_NOTES.map((n, i) => (
            <li key={i} className="min-h-7">{L(n)}</li>
          ))}
        </ul>
      </Card>

      {/* 기술머신 배분 */}
      <Card className="mb-6 p-4">
        <SectionHeading>기술머신 배분 및 입수 위치</SectionHeading>
        <p className="mb-2 text-sm font-bold text-ink-faint">기본 배정 (기술머신·기술가르침)</p>
        <GuideTable
          headers={['TM', '기술', '우선 배정', '입수 위치', '우선순위', '설명']}
          rows={FIRERED_STORY_TM_PRIORITY.map((r) => [r.tm, <MoveLink key={`${r.tm}-mv`} name={r.move} stats />, L(r.target), r.location, r.priority, r.desc])}
        />
        <p className="mt-4 mb-2 text-sm font-bold text-ink-faint">선택·불필요 기술머신</p>
        <GuideTable
          headers={['TM', '기술', '우선 배정', '입수 위치', '우선순위', '설명']}
          rows={FIRERED_STORY_TM_OPTIONAL.map((r) => [r.tm, <MoveLink key={`${r.tm}-mv`} name={r.move} stats />, L(r.target), r.location, r.priority, r.desc])}
        />
        <p className="mt-4 mb-1 text-sm font-bold text-ink-faint">기술머신 사용 메모</p>
        <ul className="leading-loose list-disc space-y-0.5 pl-5 text-sm text-ink-muted">
          {FIRERED_STORY_TM_NOTES.map((n, i) => (
            <li key={i} className="min-h-7">{L(n)}</li>
          ))}
        </ul>
      </Card>

      {/* 진행 단계별 파티 구성 */}
      <Card className="mb-6 p-4">
        <SectionHeading>진행 단계별 파티 구성</SectionHeading>
        <div className="flex flex-col gap-4">
          {FIRERED_STORY_STAGES.map((stage) => (
            <div key={stage.title} className="rounded-card border border-border-strong p-3">
              <p className="mb-2 text-sm font-black text-ink">{stage.title}</p>
              <div className="mb-3 flex flex-wrap gap-2">
                {stage.members.map((m, i) => (
                  <span key={i} className="rounded-chip bg-surface-hover px-2.5 py-1 text-xs font-bold text-ink">
                    {L(m)}
                  </span>
                ))}
              </div>
              <ul className="leading-loose list-disc space-y-0.5 pl-5 text-sm text-ink-muted">
                {stage.goals.map((g, i) => (
                  <li key={i} className="min-h-7">{L(g)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      {/* 체육관 대응 */}
      <Card className="mb-6 p-4">
        <SectionHeading>체육관 대응</SectionHeading>
        <div className="flex flex-col gap-4">
          {FIRERED_STORY_GYMS.map((gym) => (
            <div key={gym.title}>
              <p className="mb-2 text-sm font-black text-ink">{gym.title}</p>
              <GuideTable
                headers={['상대 포켓몬', '추천 대응']}
                rows={gym.rows.map((r) => [L(r.opponent), L(r.answer)])}
              />
              {gym.notes && gym.notes.length > 0 && (
                <ul className="leading-loose mt-2 list-disc space-y-0.5 pl-5 text-xs text-ink-muted">
                  {gym.notes.map((n, i) => (
                    <li key={i} className="min-h-6">{L(n)}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* 사천왕 대응 */}
      <Card className="mb-6 p-4">
        <SectionHeading>사천왕 대응</SectionHeading>
        <div className="flex flex-col gap-4">
          {FIRERED_STORY_ELITE4.map((boss) => (
            <div key={boss.title}>
              <p className="mb-2 text-sm font-black text-ink">{boss.title}</p>
              <GuideTable
                headers={['상대 포켓몬', '추천 대응']}
                rows={boss.rows.map((r) => [L(r.opponent), L(r.answer)])}
              />
              {boss.notes && boss.notes.length > 0 && (
                <ul className="leading-loose mt-2 list-disc space-y-0.5 pl-5 text-xs text-ink-muted">
                  {boss.notes.map((n, i) => (
                    <li key={i} className="min-h-6">{L(n)}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* 챔피언전 대응 */}
      <Card className="mb-6 p-4">
        <SectionHeading>챔피언전 대응</SectionHeading>
        <p className="mb-2 text-sm text-ink-faint">파이리를 스타팅으로 선택하면 라이벌의 최종 스타팅은 거북왕이다.</p>
        <GuideTable
          headers={['챔피언 포켓몬', '추천 대응']}
          rows={FIRERED_STORY_CHAMPION_ROWS.map((r) => [L(r.opponent), L(r.answer)])}
        />
        <ul className="leading-loose mt-3 list-disc space-y-0.5 pl-5 text-sm text-ink-muted">
          {FIRERED_STORY_CHAMPION_NOTES.map((n, i) => (
            <li key={i} className="min-h-7">{L(n)}</li>
          ))}
        </ul>
      </Card>

      {/* 필수 및 선택 아이템 */}
      <Card className="mb-6 p-4">
        <SectionHeading>필수 및 선택 아이템</SectionHeading>
        <GuideTable
          headers={['아이템', '위치 / 조건', '구분']}
          rows={FIRERED_STORY_ITEMS.map((r) => [r.item, L(r.location), r.kind])}
        />
        <ul className="leading-loose mt-3 list-disc space-y-0.5 pl-5 text-sm text-ink-muted">
          {FIRERED_STORY_ITEM_NOTES.map((n, i) => (
            <li key={i} className="min-h-7">{L(n)}</li>
          ))}
        </ul>
      </Card>

      {/* 최종 요약 */}
      <Card className="mb-6 p-4">
        <SectionHeading>최종 요약</SectionHeading>
        <p className="mb-2 text-sm font-bold text-ink-faint">최종 엔트리</p>
        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {finalParty.map((p) => p && <PokemonCard key={p.id} pokemon={p} to={`/pokemon/${p.id}`} />)}
        </div>
        <p className="mb-2 text-sm font-bold text-ink-faint">핵심 전략</p>
        <GuideTable
          headers={['구간', '핵심 전략']}
          rows={FIRERED_STORY_SUMMARY_TABLE.map((r) => [r.stage, L(r.strategy)])}
        />
      </Card>

      {/* 보조·대체 포켓몬 */}
      <Card className="mb-6 p-4">
        <SectionHeading>보조·대체 포켓몬</SectionHeading>
        <p className="mb-3 text-sm text-ink-muted">기본 경로 밖에서 필요할 때 쓰는 보조·대체 포켓몬이다. 모두 선택 사항이다.</p>
        <GuideTable
          headers={['포켓몬', '용도']}
          rows={FIRERED_STORY_SUPPORT.map((r) => [
            <PokemonLink key={r.pokemonId} id={r.pokemonId} label={r.pokemon} />,
            r.usage,
          ])}
        />
      </Card>

      {/* 주의사항 */}
      <Card className="mb-6 p-4">
        <SectionHeading>주의사항</SectionHeading>
        <ul className="leading-loose list-disc space-y-1 pl-5 text-sm text-ink">
          {FIRERED_STORY_CAUTIONS.map((c, i) => (
            <li key={i} className="min-h-7">{L(c)}</li>
          ))}
        </ul>
      </Card>

      {/* 부록: 돌 진화 */}
      <Card className="mb-6 p-4">
        <SectionHeading>부록: 돌 진화 포켓몬 종합 (관동 전체)</SectionHeading>
        <p className="mb-3 text-sm text-ink-muted">달의돌·천둥의돌·리프의돌·물의돌·불꽃의돌로 진화하는 관동 포켓몬 전체 목록이다. 파이어레드 단독 입수 불가인 경우 리프그린 교환이 필요하다. 진화 전후 레벨업 기술은 파이어레드·리프그린 학습표 기준이다.</p>
        <div className="overflow-x-auto">
          <GuideTable
            headers={['진화 전', '진화 후', '돌', '파이어레드 입수', '권장 타이밍', '이유']}
            rows={FIRERED_STORY_STONE_EVO_TABLE.map((r) => [
              L(r.before),
              L(r.after),
              r.stone,
              <span key={r.pokemonId} className={cn(
                'rounded-chip px-2 py-0.5 text-xxs font-bold whitespace-nowrap',
                r.available.includes('교환') ? 'bg-surface-hover text-ink-faint' : 'bg-brand-red/10 text-brand-red',
              )}>{r.available}</span>,
              r.timing,
              r.reason,
            ])}
          />
        </div>
      </Card>

      {/* 부록: 교환 진화 (첫 챔피언 전) */}
      <Card className="mb-6 p-4">
        <SectionHeading>부록: 교환 진화 (첫 챔피언 전)</SectionHeading>
        <p className="mb-3 text-sm text-ink-muted">첫 챔피언 전에 교환으로 진화할 수 있는 포켓몬이다. 이 공략은 통신교환 없이 진행하므로 모두 선택 사항이다.</p>
        <div className="overflow-x-auto">
          <GuideTable
            headers={['진화 전', '진화 후', '포획 위치', '권장 타이밍', '비고']}
            rows={FIRERED_STORY_TRADE_EVO_TABLE.map((r) => [
              L(r.before),
              L(r.after),
              r.catchLocation,
              r.timing,
              r.note,
            ])}
          />
        </div>
      </Card>

      {/* 부록: 교환 진화 (전국도감 이후) */}
      <Card className="p-4">
        <SectionHeading>부록: 교환 진화 (전국도감 이후)</SectionHeading>
        <p className="mb-3 text-sm text-ink-muted">진화 후 모습이 2세대 포켓몬이라 전국도감을 얻기 전에는 진화하지 않는다.</p>
        <div className="overflow-x-auto">
          <GuideTable
            headers={['진화 전', '진화 후', '포획 위치', '조건', '비고']}
            rows={FIRERED_STORY_TRADE_EVO_POSTGAME.map((r) => [
              L(r.before),
              L(r.after),
              r.catchLocation,
              r.timing,
              r.note,
            ])}
          />
        </div>
      </Card>
    </GuidePageLayout>
  )
}
