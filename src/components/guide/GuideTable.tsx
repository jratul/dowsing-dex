import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export interface GuideTableProps {
  headers: string[]
  rows: ReactNode[][]
  /**
   * 긴 설명이 들어가는 칸의 번호(0부터). 이 칸이 남는 폭을 쓰며 줄바꿈되고,
   * 나머지 칸은 내용 폭만큼만 차지한다. 여러 칸이면 배열로 주고, 남는 폭은 내용 양에 맞춰 나뉜다.
   * 이 칸에는 폭을 묶는 `CellText` 를 쓰지 않는다.
   */
  wideColumn?: number | number[]
}

export function GuideTable({ headers, rows, wideColumn }: GuideTableProps) {
  const wide = wideColumn === undefined ? null : [wideColumn].flat()
  return (
    <div className="overflow-x-auto rounded-card border border-border-strong">
      <table className={cn('w-full text-left text-xs', !wide && 'min-w-max')}>
        <thead>
          <tr className="border-b border-border-strong bg-surface-hover">
            {headers.map((h) => (
              <th key={h} className="px-3 py-2 font-black text-ink-faint whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border last:border-0">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={cn(
                    'px-3 py-2 text-ink',
                    wide &&
                      (wide.includes(j)
                        ? cn('min-w-48', wide.length === 1 && 'w-full')
                        : 'whitespace-nowrap'),
                  )}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
