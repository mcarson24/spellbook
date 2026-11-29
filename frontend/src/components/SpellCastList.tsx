import { type Wizard } from "../../bindings/changeme"
import { SpellCard } from "./SpellCard"
import { Bar } from "react-chartjs-2"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js"

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  Filler,
  Tooltip,
  Legend,
)

type SpellCastListProps = {
  wizard: Wizard
}

export const SpellCastList = ({ wizard }: SpellCastListProps) => {
  const totalSpellsCount = (wizard.casts ?? []).reduce(
    (sum, cast) => sum + (cast.occurences?.length ?? 0),
    0,
  )

  const spellTypeColors: Record<string, string> = {
    curse: "#10B981",
    charm: "#F59E0B",
    hex: "#0EA5E9",
  }

  return (
    <div>
      {wizard.casts?.length ? (
        <div className="flex flex-col">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif text-2xl text-slate-900 dark:text-slate-100">
              Spells cast by {wizard.name}
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {wizard.casts.length}
              {" unique "}
              {wizard.casts.length === 1 ? "spell cast" : "spells cast"}
              {totalSpellsCount && (
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {" "}
                  {totalSpellsCount} {totalSpellsCount == 1 ? "time" : "times"}
                </span>
              )}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {wizard.casts?.map((cast) => (
              <SpellCard key={cast.id} cast={cast} />
            ))}
          </div>
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-slate-300 px-6 py-12 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
          No spells cast by {wizard.name}
        </p>
      )}
      {wizard.casts?.length ? (
        <div className="mt-8 rounded-xl border border-slate-200 p-4 dark:border-slate-700">
          <h3 className="mb-4 font-serif text-xl text-slate-900 dark:text-slate-100">
            {totalSpellsCount} spells casts
          </h3>
          <div className="relative h-64">
            <Bar
              datasetIdKey="id"
              data={{
                labels: wizard.casts.map((cast) => String(cast.spell.name)),
                datasets: [
                  {
                    label: "Cast occurrences",
                    data: wizard.casts.map(
                      (cast) => cast.occurences?.length ?? 0,
                    ),
                    backgroundColor: (context) => {
                      const spellType = String(
                        wizard.casts?.[context.dataIndex]?.spell.category
                          ?.name ?? "",
                      ).toLowerCase()

                      if (spellTypeColors[spellType]) {
                        return spellTypeColors[spellType]
                      }

                      const label = String(
                        context.chart.data.labels?.[context.dataIndex] ?? "",
                      )

                      const colorIndex =
                        [...label].reduce(
                          (hash, character) => hash + character.charCodeAt(0),
                          0,
                        ) % Object.keys(spellTypeColors).length
                      return Object.values(spellTypeColors)[colorIndex]
                    },
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: { precision: 0 },
                  },
                },
                plugins: {
                  legend: { display: false },
                  tooltip: {
                    callbacks: {
                      title: (items) => String(items[0]?.label ?? ""),
                      label: (context) => {
                        const count = Number(context.parsed.y)
                        const percentage = (
                          (count / totalSpellsCount) *
                          100
                        ).toFixed(2)
                        return String(
                          percentage + `% of ${totalSpellsCount} spells cast`,
                        )
                      },
                    },
                  },
                },
              }}
            />
          </div>
        </div>
      ) : null}
    </div>
  )
}
