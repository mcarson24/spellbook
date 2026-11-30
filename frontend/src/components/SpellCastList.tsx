import { type CSSProperties, useEffect, useRef, useState } from "react"
import { type Wizard } from "../../bindings/changeme"
import { HousePill } from "./HousePill"
import { SpellCard } from "./SpellCard"
import {
  LuChartNoAxesColumn,
  LuChevronLeft,
  LuChevronRight,
  LuGrid2X2,
} from "react-icons/lu"
import { Bar } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js"

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

const views = [
  { id: "spells", label: "Spells", icon: LuGrid2X2 },
  { id: "chart", label: "Chart", icon: LuChartNoAxesColumn },
] as const

const spellTypeColors: Record<string, string> = {
  curse: "#10B981",
  charm: "#F59E0B",
  hex: "#0EA5E9",
  transfiguration: "#9810FA",
}

export const SpellCastList = ({ wizard }: { wizard: Wizard }) => {
  const [view, setView] = useState<(typeof views)[number]["id"]>("spells")
  const [page, setPage] = useState(0)
  const [grid, setGrid] = useState({ columns: 1, rows: 1 })
  const contentRef = useRef<HTMLDivElement>(null)
  const casts = wizard.casts ?? []
  const totalSpellsCount = casts.reduce(
    (sum, cast) => sum + (cast.occurences?.length ?? 0),
    0,
  )

  useEffect(() => {
    const element = contentRef.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      const columns = Math.max(1, Math.floor((width + 14) / 254))
      const rows = Math.max(1, Math.floor((height + 14) / 234))
      setGrid((current) =>
        current.columns === columns && current.rows === rows
          ? current
          : { columns, rows },
      )
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const pageSize = grid.columns * grid.rows
  const pageCount = Math.max(1, Math.ceil(casts.length / pageSize))
  const currentPage = Math.min(page, pageCount - 1)
  const firstCast = currentPage * pageSize
  const visibleCasts = casts.slice(firstCast, firstCast + pageSize)

  return (
    <section className="flex h-full min-h-0 min-w-0 flex-col max-[760px]:h-auto max-[760px]:min-h-125">
      <div className="flex h-12 shrink-0 items-center gap-2.5 border-b border-divider px-7 text-[11px] text-muted [-webkit-app-region:drag] [--wails-draggable:drag] short-window:h-10 max-[760px]:px-5">
        Library <LuChevronRight size={13} />{" "}
        <span className="truncate">{wizard.name}</span>
      </div>
      <header className="flex items-center justify-between gap-5 px-7 pt-[25px] pb-[22px] short-window:py-2.5 max-[760px]:flex-wrap max-[760px]:p-5">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.13em] text-muted uppercase">
            Wizard profile
          </p>
          <div className="mt-[5px] flex flex-wrap items-center gap-3">
            <h2 className="text-[clamp(20px,2vw,27px)] font-semibold tracking-[-0.8px] [overflow-wrap:anywhere] short-window:text-xl">
              {wizard.name}
            </h2>
            <HousePill
              house={wizard.house.name}
              className="rounded-full px-2.5 py-1 text-[11px] narrow-desktop:hidden"
            />
          </div>
        </div>
        <div className="flex shrink-0 gap-6 narrow-desktop:gap-3.5">
          <div className="flex flex-col items-center gap-[3px]">
            <strong className="text-[21px] font-medium tabular-nums">
              {casts.length}
            </strong>
            <span className="text-[10px] text-muted">Unique spells</span>
          </div>
          <div className="flex flex-col items-center gap-[3px]">
            <strong className="text-[21px] font-medium tabular-nums">
              {totalSpellsCount}
            </strong>
            <span className="text-[10px] text-muted">Total casts</span>
          </div>
        </div>
      </header>
      <div className="flex items-center justify-between gap-3 px-7 pb-[17px] short-window:pb-2.5 max-[760px]:px-5 max-[760px]:pb-4">
        <div
          className="flex gap-[3px] rounded-[7px] border border-divider bg-sidebar p-[3px]"
          role="group"
          aria-label="Spell view"
        >
          {views.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => setView(id)}
              className="flex items-center gap-[7px] rounded border border-transparent px-[13px] py-[5px] text-[11px] text-muted aria-pressed:border-divider aria-pressed:bg-surface aria-pressed:text-ink aria-pressed:shadow-[0_1px_2px_#00000008]"
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>
        <span className="text-[11px] text-muted max-[760px]:hidden">
          {view === "spells" ? "Spell collection" : "Casting frequency"}
        </span>
      </div>
      <div
        className="relative mx-7 mb-[18px] min-h-0 flex-1 short-window:overflow-y-auto max-[760px]:mx-5 max-[760px]:mb-5 max-[760px]:h-[520px] max-[760px]:flex-none"
        ref={contentRef}
      >
        {!casts.length ? (
          <div className="flex h-full min-h-0 flex-1 flex-col items-center justify-center p-6 text-center max-[760px]:min-h-[300px]">
            <h3 className="mt-[9px] mb-[11px] font-[Georgia,serif] text-[27px]">
              No spells recorded
            </h3>
            <p className="text-xs leading-[1.8] text-muted">
              No spells cast by {wizard.name} appear in the archive yet.
            </p>
          </div>
        ) : view === "spells" ? (
          <div
            className="grid h-full grid-cols-[repeat(var(--spell-columns),minmax(0,1fr))] grid-rows-[repeat(var(--spell-rows),minmax(0,1fr))] gap-3.5 short-window:min-h-[220px]"
            style={
              {
                "--spell-columns": grid.columns,
                "--spell-rows": grid.rows,
              } as CSSProperties
            }
          >
            {visibleCasts.map((cast) => (
              <SpellCard key={cast.id} cast={cast} />
            ))}
          </div>
        ) : (
          <div className="flex h-full flex-col rounded-lg border border-divider bg-surface p-5 short-window:min-h-[220px]">
            <div className="flex flex-wrap justify-between gap-2 pb-5">
              <h3 className="text-[13px] font-semibold">Casting frequency</h3>
              <span className="text-[11px] text-muted">
                Occurrences by spell
              </span>
            </div>
            <div className="relative min-h-0 min-w-0 flex-1">
              <Bar
                aria-label={`Spell casting frequency for ${wizard.name}`}
                role="img"
                data={{
                  labels: casts.map((cast) => cast.spell.name),
                  datasets: [
                    {
                      label: "Cast occurrences",
                      data: casts.map((cast) => cast.occurences?.length ?? 0),
                      backgroundColor: casts.map(
                        (cast) =>
                          spellTypeColors[
                            cast.spell.category?.name.toLowerCase() ?? ""
                          ] ?? "#94A3B8",
                      ),
                      borderRadius: 4,
                      maxBarThickness: 48,
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    x: {
                      grid: { display: false },
                      ticks: {
                        color: "#94A3B8",
                        autoSkip: true,
                        maxRotation: 45,
                      },
                    },
                    y: {
                      beginAtZero: true,
                      grid: { color: "rgba(148, 163, 184, 0.12)" },
                      border: { display: false },
                      ticks: { precision: 0, color: "#94A3B8" },
                    },
                  },
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      callbacks: {
                        label: (context) => {
                          const count = Number(context.parsed.y)
                          const percentage = totalSpellsCount
                            ? ((count / totalSpellsCount) * 100).toFixed(1)
                            : "0"
                          return `${count} casts · ${percentage}% of total`
                        },
                      },
                    },
                  },
                }}
              />
            </div>
          </div>
        )}
      </div>
      <footer className="flex h-11 shrink-0 items-center justify-between gap-3 border-t border-divider px-7 text-[10px] text-muted max-[760px]:px-5">
        <span role="status">
          {view === "spells" && casts.length
            ? `${firstCast + 1}–${Math.min(firstCast + pageSize, casts.length)} of ${casts.length} spells`
            : `${totalSpellsCount} casts recorded`}
        </span>
        {view === "spells" && pageCount > 1 ? (
          <div className="flex items-center gap-3 tabular-nums">
            <button
              className="grid size-[25px] place-items-center rounded border border-divider bg-surface text-ink enabled:hover:bg-selected disabled:opacity-35"
              type="button"
              aria-label="Previous spell page"
              disabled={currentPage === 0}
              onClick={() => setPage(currentPage - 1)}
            >
              <LuChevronLeft size={15} />
            </button>
            <span>
              {currentPage + 1} / {pageCount}
            </span>
            <button
              className="grid size-[25px] place-items-center rounded border border-divider bg-surface text-ink enabled:hover:bg-selected disabled:opacity-35"
              type="button"
              aria-label="Next spell page"
              disabled={currentPage === pageCount - 1}
              onClick={() => setPage(currentPage + 1)}
            >
              <LuChevronRight size={15} />
            </button>
          </div>
        ) : (
          <span>The wizarding archive</span>
        )}
      </footer>
    </section>
  )
}
