import { useEffect, useState } from "react"
import { OrderByDropdown } from "./components/OrderByDropdown"
import { HousePill } from "./components/HousePill"
// import { LightningBoltIcon } from "./components/LightningBoltIcon"
import { SpellCastList } from "./components/SpellCastList"
import { type Wizard, SpellsService } from "../bindings/changeme"

import "./styles.css"

export default () => {
  // TODO: Add more sort by options (number of unique spells cast and total number of casts)
  const [wizards, setWizards] = useState<Wizard[]>([])
  const [currentWizard, setCurrentWizard] = useState<Wizard | null>(null)
  const [orderBy, setOrderBy] = useState<string>("wizard")

  useEffect(() => {
    const componentDidMount = async () => {
      const fetchWizards: Wizard[] | null = await SpellsService.GetWizards()
      console.log(fetchWizards)
      if (fetchWizards !== null) {
        setWizards(fetchWizards)
      }
    }

    void componentDidMount()
  }, [])

  const orderByCallbacks: {
    house: (a: Wizard, b: Wizard) => number
    wizard: (a: Wizard, b: Wizard) => number
  } = {
    house: (a, b) => a.house.name.localeCompare(b.house.name),
    wizard: (a, b) => a.name.localeCompare(b.name),
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
      <header className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-amber-700 dark:text-amber-400">
          The Standard Book of Spells
        </p>
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-slate-950 dark:text-slate-50 sm:text-5xl">
          Magic
          {/* <LightningBoltIcon /> */}
          <span className="text-amber-600 dark:text-amber-400">.</span>
        </h1>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          Explore the magic, one wizard at a time.
        </p>
      </header>
      <OrderByDropdown orderBy={orderBy} handleSetOrderBy={setOrderBy} />

      <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {wizards.sort(orderByCallbacks[orderBy]).map((wizard) => (
          <button
            type="button"
            onClick={() => setCurrentWizard(wizard)}
            key={wizard.id}
            aria-pressed={currentWizard?.id === wizard.id}
            className={`flex min-h-24 cursor-pointer flex-col items-start justify-between gap-3 rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 ${
              currentWizard?.id === wizard.id
                ? "border-amber-500 bg-amber-50 ring-1 ring-amber-500/20 dark:border-amber-400/60 dark:bg-amber-400/10 dark:ring-amber-400/10"
                : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-600 dark:hover:bg-slate-800"
            }`}
          >
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {wizard.name}
            </span>
            <HousePill house={wizard.house.name} />
          </button>
        ))}
      </div>
      {currentWizard && (
        <div>
          <div>
            <SpellCastList wizard={currentWizard} />
          </div>
        </div>
      )}
      {!currentWizard && (
        <div className="rounded-xl border border-dashed border-slate-300 px-6 py-12 text-center dark:border-slate-700">
          <p className="font-serif text-xl text-slate-700 dark:text-slate-300">
            A little magic awaits
          </p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Select a wizard above to explore their spells.
          </p>
        </div>
      )}
    </div>
  )
}
