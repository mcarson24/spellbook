import { useEffect, useRef, useState } from "react"
import { type Wizard } from "../../bindings/changeme"
import { HousePill } from "./HousePill"
import { SpellCard } from "./SpellCard"
import { LuChartNoAxesColumn, LuChevronLeft, LuChevronRight, LuGrid2X2 } from "react-icons/lu"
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
}

export const SpellCastList = ({ wizard }: { wizard: Wizard }) => {
  const [view, setView] = useState<typeof views[number]["id"]>("spells")
  const [page, setPage] = useState(0)
  const [grid, setGrid] = useState({ columns: 1, rows: 1 })
  const contentRef = useRef<HTMLDivElement>(null)
  const casts = wizard.casts ?? []
  const totalSpellsCount = casts.reduce(
    (sum, cast) => sum + (cast.occurences?.length ?? 0), 0,
  )

  useEffect(() => {
    const element = contentRef.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      const columns = Math.max(1, Math.floor((width + 14) / 254))
      const rows = Math.max(1, Math.floor((height + 14) / 234))
      setGrid((current) => current.columns === columns && current.rows === rows
        ? current : { columns, rows })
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
    <section className="spell-workspace">
      <div className="workspace-titlebar">
        Library <LuChevronRight size={13} /> <span>{wizard.name}</span>
      </div>
      <header className="workspace-header">
        <div>
          <p className="eyebrow">Wizard profile</p>
          <div className="profile-heading">
            <h2>{wizard.name}</h2>
            <HousePill house={wizard.house.name} />
          </div>
        </div>
        <div className="profile-stats">
          <div><strong>{casts.length}</strong><span>Unique spells</span></div>
          <div><strong>{totalSpellsCount}</strong><span>Total casts</span></div>
        </div>
      </header>
      <div className="view-toolbar">
        <div className="view-switch" role="group" aria-label="Spell view">
          {views.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => setView(id)}
            >
              <Icon size={14} /> {label}
            </button>
          ))}
        </div>
        <span className="view-caption">{view === "spells" ? "Spell collection" : "Casting frequency"}</span>
      </div>
      <div className="workspace-content" ref={contentRef}>
        {!casts.length ? (
          <div className="workspace-empty">
            <h3>No spells recorded</h3>
            <p>No spells cast by {wizard.name} appear in the archive yet.</p>
          </div>
        ) : view === "spells" ? (
          <div
            className="spell-grid"
            style={{
              gridTemplateColumns: `repeat(${grid.columns}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${grid.rows}, minmax(0, 1fr))`,
            }}
          >
            {visibleCasts.map((cast) => <SpellCard key={cast.id} cast={cast} />)}
          </div>
        ) : (
          <div className="chart-panel">
            <div className="chart-heading">
              <h3>Casting frequency</h3>
              <span>Occurrences by spell</span>
            </div>
            <div className="spell-chart">
              <Bar
                aria-label={`Spell casting frequency for ${wizard.name}`}
                role="img"
                data={{
                  labels: casts.map((cast) => cast.spell.name),
                  datasets: [{
                    label: "Cast occurrences",
                    data: casts.map((cast) => cast.occurences?.length ?? 0),
                    backgroundColor: casts.map((cast) =>
                      spellTypeColors[cast.spell.category?.name.toLowerCase() ?? ""] ?? "#94A3B8"),
                    borderRadius: 4,
                    maxBarThickness: 48,
                  }],
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    x: {
                      grid: { display: false },
                      ticks: { color: "#94A3B8", autoSkip: true, maxRotation: 45 },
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
                            ? ((count / totalSpellsCount) * 100).toFixed(1) : "0"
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
      <footer className="workspace-footer">
        <span role="status">
          {view === "spells" && casts.length
            ? `${firstCast + 1}–${Math.min(firstCast + pageSize, casts.length)} of ${casts.length} spells`
            : `${totalSpellsCount} casts recorded`}
        </span>
        {view === "spells" && pageCount > 1 ? (
          <div className="pagination">
            <button type="button" aria-label="Previous spell page" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}>
              <LuChevronLeft size={15} />
            </button>
            <span>{currentPage + 1} / {pageCount}</span>
            <button type="button" aria-label="Next spell page" disabled={currentPage === pageCount - 1} onClick={() => setPage(currentPage + 1)}>
              <LuChevronRight size={15} />
            </button>
          </div>
        ) : <span>The wizarding archive</span>}
      </footer>
    </section>
  )
}
