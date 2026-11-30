import { HousePill } from "./HousePill"
import { useState } from "react"
import { useWizards } from "../hooks/useWizards"
import { LuBookOpen, LuChevronRight, LuSparkles } from "react-icons/lu"
import { type Wizard } from "../../bindings/changeme"

export const Sidebar = ({
  onSetCurrentWizard,
  currentWizard,
}: {
  onSetCurrentWizard: Function
  currentWizard: Wizard
}) => {
  const [orderBy, setOrderBy] = useState<"wizard" | "house">("wizard")
  const { wizards, loading, loadError } = useWizards()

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
      className="flex min-h-0 flex-col border-r border-divider bg-sidebar pt-[46px] max-[760px]:border-r-0 max-[760px]:border-b"
      aria-label="Wizard library"
    >
      <header className="flex items-center gap-[11px] px-5 pt-3 pb-[26px] max-[760px]:pb-4">
        <span className="inline-flex size-[35px] shrink-0 items-center justify-center rounded-[9px] border border-divider bg-surface text-accent">
          <LuBookOpen size={19} />
        </span>
        <div>
          <h1 className="text-[17px] font-[650] tracking-[-0.6px]">
            The Standard Book of Spells<span className="text-accent">.</span>
          </h1>
          <p className="mt-0.5 text-[11px] text-muted">The wizarding archive</p>
        </div>
      </header>
      <div className="flex items-center justify-between gap-2 px-[19px] pb-2.5">
        <h2 className="text-[11px] font-semibold tracking-[0.08em] text-muted uppercase">
          Wizards{" "}
          <span className="ml-[5px] text-[10px] tabular-nums">
            {wizards.length}
          </span>
        </h2>
        <select
          className="max-w-[90px] rounded p-[3px] text-[11px] text-muted"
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
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 pt-0.5 pb-3 [scrollbar-color:var(--border)_transparent] [scrollbar-width:thin] max-[760px]:max-h-[230px] max-[760px]:flex-none">
        {[...wizards].sort(orderByCallbacks[orderBy]).map((wizard) => (
          <button
            type="button"
            onClick={() => onSetCurrentWizard(wizard)}
            key={wizard.id}
            aria-pressed={currentWizard?.id === wizard.id}
            className="group mb-1 flex min-h-[76px] w-full items-center gap-[11px] rounded-[7px] border border-transparent px-2.5 py-3 text-left transition-colors duration-[120ms] hover:bg-selected aria-pressed:border-divider aria-pressed:bg-surface aria-pressed:shadow-[0_1px_3px_#00000005]"
          >
            <span
              className="grid h-9 w-8 shrink-0 place-items-center rounded-md bg-selected font-[Georgia,serif] text-[13px] text-muted"
              aria-hidden="true"
            >
              {wizard.name
                .split(" ")
                .map((name) => name[0])
                .slice(0, 2)
                .join("")}
            </span>
            <span className="min-w-0 flex-1">
              <span className="mb-[5px] block text-xs font-semibold [overflow-wrap:anywhere]">
                {wizard.name}
              </span>
              <HousePill
                house={wizard.house.name}
                className="rounded px-1.5 py-0.5 text-[9px]"
              />
            </span>
            <LuChevronRight
              className="shrink-0 text-muted opacity-0 group-aria-pressed:opacity-100"
              size={14}
              aria-hidden="true"
            />
          </button>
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
      <footer className="flex items-center gap-[7px] border-t border-divider px-5 py-3.5 text-[10px] text-muted max-[760px]:hidden">
        <LuSparkles size={13} /> The Standard Book of Spells
      </footer>
    </aside>
  )
}
