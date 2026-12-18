import { Link } from 'react-router-dom'
import { GuidePageLayout } from '../../components/guide/GuidePageLayout'
import { Card } from '../../components/ui/Card'
import { GuideTable } from '../../components/guide/GuideTable'
import { PokemonLink } from '../../components/guide/PokemonLink'
import { SpriteImage } from '../../components/pokemon/SpriteImage'
import { linkifyGuideText } from '../../lib/linkifyGuideText'
import { findSamplePokemon } from '../../data/sample/pokemon.sample'
import { CATEGORY_STYLE } from '../../lib/guideCategory'
import {
  SEVII_BOSS_ROCKET_ADMINS,
  SEVII_CATCH_TABLE,
  SEVII_ITEM_TABLE,
  SEVII_HM_NOTES,
  SEVII_LORELEI_NOTE,
  SEVII_NAME_TO_ID,
  SEVII_MOVE_NAMES,
  SEVII_NATIONAL_DEX_NOTE,
  SEVII_ROCKET_WAREHOUSE,
  SEVII_STORY_RAINBOW_STEPS,
  SEVII_STORY_RUBY_STEPS,
  SEVII_STORY_TRIPASS_STEPS,
  SEVII_UNOWN_NOTE,
} from '../../data/sample/pokemonFireredSeviiIslands.data'

function L(text: string) {
  return linkifyGuideText(text, SEVII_NAME_TO_ID, SEVII_MOVE_NAMES)
}

function SectionHeading({ children }: { children: string }) {
  return <h2 className="mb-3 text-lg font-black text-ink">{children}</h2>
}

const ICON_POKEMON_IDS = [146, 219, 220, 214, 246, 201]

export function PokemonFireredSeviiIslandsGuidePage() {
  const style = CATEGORY_STYLE['공략']

  return (
    <GuidePageLayout generation="3세대" version="파이어레드·리프그린">
      <div className="mb-2 flex items-center gap-2">
        <Link to="/guides" className="text-sm font-bold text-ink-muted hover:text-ink">
          ← 공략 목록
        </Link>
        <span className={`rounded-chip bg-white px-2 py-0.5 text-xs font-bold ${style.pillClass}`}>공략</span>
      </div>

      <h1 className="mb-4 text-2xl font-black text-ink">파이어레드 일곱섬 스토리 공략</h1>

      <div className={`mb-6 grid grid-cols-3 gap-2 rounded-card px-4 py-4 sm:grid-cols-6 ${style.bannerClass}`}>
        {ICON_POKEMON_IDS.map((id) => {
          const p = findSamplePokemon(id)
          return (
            <div key={id} className="flex items-center justify-center">
              <SpriteImage
                src={p.artworkUrl ?? p.spriteUrl}
                alt={p.nameKo}
                width={96}
                height={96}
                pixelated={false}
                rounded="none"
                className="h-20 w-20 sm:h-24 sm:w-24"
              />
            </div>
          )
        })}
      </div>

      {/* 개요 */}
      <Card className="mb-6 p-4">
        <SectionHeading>개요</SectionHeading>
        <ul className="list-disc space-y-1 pl-5 text-sm text-ink">
          <li>대상 게임: 포켓몬스터 파이어레드 (3세대)</li>
          <li>
            일곱섬 이야기는 <strong>챔피언 전</strong>에 시작한다. 홍련섬 체육관에서 강연을 이기고 나오면 이수재가 1의 섬으로
            데려간다(1~3의 섬).
          </li>
          <li>4~7의 섬은 챔피언을 이기고 전국도감을 받은 뒤, 셀리오의 루비 의뢰를 마쳐야 갈 수 있다.</li>
          <li>1~3의 섬은 트라이패스, 4~7의 섬은 레인보우패스가 필요하다.</li>
        </ul>
        <p className="mt-3 text-sm font-bold text-ink-faint">일곱섬 방문 목적</p>
        <ul className="list-disc space-y-1 pl-5 text-sm text-ink">
          <li>셀리오의 의뢰(루비·사파이어)를 완수해 호연 지방과의 통신을 연다.</li>
          <li>팀 로켓의 잔당 세력을 완전히 제거한다.</li>
          <li>HM07 폭포오르기 획득 및 4~7의 섬 전용 포켓몬을 포획한다.</li>
          <li>아스카나 유적을 열어 안농을 포획한다.</li>
        </ul>
      </Card>

      {/* 필요한 비전머신 */}
      <Card className="mb-6 p-4">
        <SectionHeading>필요한 비전머신</SectionHeading>
        <ul className="leading-loose list-disc space-y-1 pl-5 text-sm text-ink">
          {SEVII_HM_NOTES.map((n, i) => (
            <li key={i} className="min-h-7">{L(n)}</li>
          ))}
        </ul>
      </Card>

      {/* 강연 격파 직후 — 1~3의 섬 */}
      <Card className="mb-6 p-4">
        <SectionHeading>강연 격파 직후 — 1~3의 섬 (챔피언 전)</SectionHeading>
        <p className="mb-3 text-sm text-ink-muted">
          상록체육관으로 가기 전에 끼어드는 이벤트다. 이수재를 따라가면 셀리오에게 트라이패스를 받고, 2·3의 섬을 돌아 다시
          홍련섬으로 돌아온다.
        </p>
        <GuideTable
          headers={['단계', '섬', '해야 할 일', '비고']}
          wideColumn={[2, 3]}
          rows={SEVII_STORY_TRIPASS_STEPS.map((r) => [r.step, r.island, L(r.action), r.note])}
        />
      </Card>

      {/* 챔피언 이후 — 루비 */}
      <Card className="mb-6 p-4">
        <SectionHeading>챔피언 이후 — 루비와 레인보우패스</SectionHeading>
        <p className="mb-3 text-sm text-ink-muted">사천왕·챔피언을 이긴 뒤 이어지는 셀리오의 의뢰다.</p>
        <GuideTable
          headers={['단계', '섬', '해야 할 일', '비고']}
          wideColumn={[2, 3]}
          rows={SEVII_STORY_RUBY_STEPS.map((r) => [r.step, r.island, L(r.action), r.note])}
        />
        {SEVII_BOSS_ROCKET_ADMINS.filter((b) => b.title.includes('횃불산')).map((boss) => (
          <div key={boss.title} className="mt-4">
            <p className="mb-2 text-sm font-bold text-ink-faint">{boss.title}</p>
            <GuideTable
              headers={['상대 포켓몬', '추천 대응']}
              wideColumn={[0, 1]}
              rows={boss.rows.map((r) => [L(r.opponent), L(r.answer)])}
            />
            <ul className="leading-loose mt-2 list-disc space-y-0.5 pl-5 text-sm text-ink-muted">
              {boss.notes.map((n, i) => (
                <li key={i} className="min-h-7">{L(n)}</li>
              ))}
            </ul>
          </div>
        ))}
      </Card>

      {/* 레인보우패스 단계 */}
      <Card className="mb-6 p-4">
        <SectionHeading>레인보우패스 단계 — 사파이어</SectionHeading>
        <p className="mb-3 text-sm text-ink-muted">레인보우패스로 4~7의 섬에 갈 수 있다. 4의 섬 → 6의 섬 → 5의 섬 순서로 돈다. 사파이어를 되찾아 셀리오에게 건네면 퀘스트가 끝난다.</p>
        <GuideTable
          headers={['단계', '섬', '해야 할 일', '비고']}
          wideColumn={[2, 3]}
          rows={SEVII_STORY_RAINBOW_STEPS.map((r) => [r.step, r.island, L(r.action), r.note])}
        />
      </Card>

      {/* 칸나 이벤트 */}
      <Card className="mb-6 p-4">
        <SectionHeading>칸나 이벤트 (4의 섬 얼어붙은 폭포의 동굴)</SectionHeading>
        <ul className="leading-loose list-disc space-y-1 pl-5 text-sm text-ink">
          {SEVII_LORELEI_NOTE.map((n, i) => (
            <li key={i} className="min-h-7">{L(n)}</li>
          ))}
        </ul>
      </Card>

      {/* 6. 로켓단 창고 공략 */}
      <Card className="mb-6 p-4">
        <SectionHeading>로켓단 창고 공략 (5의 섬)</SectionHeading>
        <p className="mb-3 text-sm text-ink-muted">
          사파이어를 되찾으려면 5의 섬 로켓단 창고를 돌파해야 한다. 비밀번호는 횃불산과 6의 섬에서 하나씩 얻는다.
        </p>
        <GuideTable
          headers={['절차', '내용']}
          wideColumn={1}
          rows={SEVII_ROCKET_WAREHOUSE.map((r) => [r.task, r.detail])}
        />
        <p className="mt-4 mb-2 text-sm font-bold text-ink-faint">창고 상대 파티</p>
        {SEVII_BOSS_ROCKET_ADMINS.filter((b) => b.title.includes('창고')).map((boss) => (
          <div key={boss.title}>
            <GuideTable
              headers={['상대 포켓몬', '추천 대응']}
              wideColumn={[0, 1]}
              rows={boss.rows.map((r) => [L(r.opponent), L(r.answer)])}
            />
            <ul className="leading-loose mt-2 list-disc space-y-0.5 pl-5 text-sm text-ink-muted">
              {boss.notes.map((n, i) => (
                <li key={i} className="min-h-7">{L(n)}</li>
              ))}
            </ul>
          </div>
        ))}
      </Card>

      {/* 네트워크 완성 */}
      <Card className="mb-6 p-4">
        <SectionHeading>네트워크 완성</SectionHeading>
        <ul className="leading-loose list-disc space-y-1 pl-5 text-sm text-ink">
          {SEVII_NATIONAL_DEX_NOTE.map((n, i) => (
            <li key={i} className="min-h-7">{L(n)}</li>
          ))}
        </ul>
      </Card>

      {/* 아스카나 유적 */}
      <Card className="mb-6 p-4">
        <SectionHeading>아스카나 유적 — 안농 포획 (7의 섬)</SectionHeading>
        <ul className="leading-loose list-disc space-y-1 pl-5 text-sm text-ink">
          {SEVII_UNOWN_NOTE.map((n, i) => (
            <li key={i} className="min-h-7">{L(n)}</li>
          ))}
        </ul>
      </Card>

      {/* 9. 섬별 포획 추천 포켓몬 */}
      <Card className="mb-6 p-4">
        <SectionHeading>섬별 포획 추천 포켓몬</SectionHeading>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="pb-2 text-left text-xs font-bold text-ink-faint">섬</th>
                <th className="pb-2 text-left text-xs font-bold text-ink-faint">장소</th>
                <th className="pb-2 text-left text-xs font-bold text-ink-faint">포켓몬</th>
                <th className="pb-2 text-left text-xs font-bold text-ink-faint">비고</th>
              </tr>
            </thead>
            <tbody>
              {SEVII_CATCH_TABLE.map((r, i) => {
                const p = findSamplePokemon(r.pokemonId)
                return (
                  <tr key={i} className="border-b border-border last:border-0">
                    <td className="py-2 pr-3 font-bold text-ink-faint whitespace-nowrap">{r.island}</td>
                    <td className="py-2 pr-3 text-ink-muted whitespace-nowrap">{r.location}</td>
                    <td className="py-2 pr-3 whitespace-nowrap">
                      <span className="flex items-center gap-1.5">
                        <SpriteImage
                          src={p.spriteUrl}
                          alt={p.nameKo}
                          width={28}
                          height={28}
                          className="h-7 w-7 shrink-0"
                        />
                        <PokemonLink id={r.pokemonId} label={r.pokemon} showSprite={false} />
                      </span>
                    </td>
                    <td className="py-2 text-ink-muted">{r.note}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* 10. 섬별 주요 아이템 */}
      <Card className="p-4">
        <SectionHeading>섬별 주요 아이템</SectionHeading>
        <GuideTable
          headers={['섬', '장소', '아이템', '비고']}
          wideColumn={3}
          rows={SEVII_ITEM_TABLE.map((r) => [r.island, r.location, r.item, r.note])}
        />
      </Card>
    </GuidePageLayout>
  )
}
