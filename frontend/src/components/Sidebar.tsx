import { useState } from "react"
import { useWizards } from "../hooks/useWizards"
import { LuSparkles } from "react-icons/lu"
import { type Wizard } from "../../bindings/changeme"
import { WizardCard } from "./WizardCard"
import { SpellBook } from "./SpellBook"

export const Sidebar = ({
  onSetCurrentWizard,
  currentWizard,
}: {
  onSetCurrentWizard: Function
  currentWizard: Wizard
}) => {
  const [orderBy, setOrderBy] = useState<"wizard" | "house">("wizard")
  const { wizards, loading, loadError } = useWizards()

  // TODO: Add more sort by options (number of unique spells cast and total number of casts)
  const orderByCallbacks: {
    house: (a: Wizard, b: Wizard) => number
    wizard: (a: Wizard, b: Wizard) => number
  } = {
    house: (a, b) =>
      a.house.name.localeCompare(b.house.name) || a.name.localeCompare(b.name),
    wizard: (a, b) => a.name.localeCompare(b.name),
  }

  return (
    <aside
      className="flex min-h-0 flex-col border-r border-divider bg-sidebar pt-11.5 max-[760px]:border-r-0 max-[760px]:border-b"
      aria-label="Wizard library"
    >
      <header className="flex items-center gap-2.75 px-5 pt-3 pb-6.5 max-[760px]:pb-4">
        <span className="inline-flex size-8.75 items-center justify-center text-accent">
          <SpellBook />
        </span>
        <div>
          <h1 className="text-[17px] font-[650] tracking-[-0.6px]">
            Spell Book<span className="text-accent">.</span>
          </h1>
          <p className="mt-0.5 text-[11px] text-muted">The wizarding archive</p>
        </div>
      </header>
      <div className="flex items-center justify-between gap-2 px-4.75 pb-2.5">
        <h2 className="text-[11px] font-semibold tracking-[0.08em] text-muted uppercase">
          Wizards{" "}
          <span className="ml-1.25 text-[10px] tabular-nums">
            {wizards.length}
          </span>
        </h2>
        <select
          className="max-w-22.5 rounded p-0.75 text-[11px] text-muted"
          aria-label="Sort wizards"
          value={orderBy}
          onChange={(event) =>
            setOrderBy(event.target.value as "wizard" | "house")
          }
        >
          <option className="bg-surface text-ink" value="wizard">
            Name
          </option>
          <option className="bg-surface text-ink" value="house">
            House
          </option>
        </select>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 pt-0.5 pb-3 [scrollbar-color:var(--border)_transparent] scrollbar-thin max-[760px]:max-h-57.5 max-[760px]:flex-none">
        {[...wizards].sort(orderByCallbacks[orderBy]).map((wizard) => (
          <WizardCard
            currentWizard={currentWizard}
            wizard={wizard}
            onSetCurrentWizard={onSetCurrentWizard}
          />
        ))}
        {loading && (
          <p className="px-2.5 py-4 text-xs text-muted" role="status">
            Loading wizards…
          </p>
        )}
        {loadError && (
          <p className="px-2.5 py-4 text-xs text-muted" role="alert">
            Could not load the archive. Please reopen the app to try again.
          </p>
        )}
        {!loading && !loadError && !wizards.length && (
          <p className="px-2.5 py-4 text-xs text-muted">
            No wizards in the archive yet.
          </p>
        )}
      </div>
      <footer className="flex items-center gap-1.75 border-t border-divider px-5 py-3.5 text-[10px] text-muted max-[760px]:hidden">
        <LuSparkles size={13} /> The Standard Book of Spells
      </footer>
    </aside>
  )
}
