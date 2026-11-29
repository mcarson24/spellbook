import { type Wizard } from "../../bindings/changeme"
import { SpellCard } from "./SpellCard"

type SpellCastListProps = {
  wizard: Wizard
}

export const SpellCastList = ({ wizard }: SpellCastListProps) => {
  const totalSpellsCount = (wizard.casts ?? []).reduce(
    (sum, cast) => sum + (cast.occurences?.length ?? 0),
    0,
  )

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
    </div>
  )
}
