import { useEffect, useState } from "react"
import { HousePill } from "./components/HousePill"
import { SpellCastList } from "./components/SpellCastList"
import { type Wizard, SpellsService } from "../bindings/changeme"

import "./styles.css"

export default () => {
  const [wizards, setWizards] = useState<Wizard[]>([])
  const [currentWizard, setCurrentWizard] = useState<Wizard | null>(null)
  const [showOrderByMenu, setShowOrderByMenu] = useState<boolean>(false)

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

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
      <header className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-amber-700 dark:text-amber-400">
          The Standard Book of Spells
        </p>
        <h1 className="font-serif text-4xl font-semibold tracking-tight text-slate-950 dark:text-slate-50 sm:text-5xl">
          Magic<span className="text-amber-600 dark:text-amber-400">.</span>
        </h1>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          Explore the magic, one wizard at a time.
        </p>
      </header>
      <div className="relative flex justify-between items-center mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
        <p className="inline-flex items-center">Choose a wizard</p>
        <button
          id="dropdownDelayButton"
          data-dropdown-toggle="dropdownDelay"
          data-dropdown-delay="500"
          data-dropdown-trigger="hover"
          className="inline-flex items-center justify-center rounded-base px-4 py-2.5 uppercase hover:cursor-pointer"
          type="button"
          onClick={() => setShowOrderByMenu(!showOrderByMenu)}
        >
          Order By
          <svg
            className="w-4 h-4 ms-1.5 -me-0.5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="m19 9-7 7-7-7"
            />
          </svg>
        </button>
        {showOrderByMenu && (
          <div className="absolute right-0 top-full z-10 mt-1 w-44 rounded-xl dark:bg-slate-950 border dark:border-slate-800 shadow-lg">
            <ul className="p-2 text-sm text-body font-medium">
              <li>
                <a
                  href="#"
                  className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded-base"
                >
                  House
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>

      <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {wizards.map((wizard) => (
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
