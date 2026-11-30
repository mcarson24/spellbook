import { useState } from "react"
import { HousePill } from "./components/HousePill"
import { LuBookOpen, LuChevronRight, LuSparkles } from "react-icons/lu"
import { SpellCastList } from "./components/SpellCastList"
import { type Wizard } from "../bindings/changeme"
import { useWizards } from "./hooks/useWizards"

import "./styles.css"

export default () => {
  // TODO: Add more sort by options (number of unique spells cast and total number of casts)
  const { wizards, loading, loadError } = useWizards()
  const [currentWizard, setCurrentWizard] = useState<Wizard | null>(null)
  const [orderBy, setOrderBy] = useState<"wizard" | "house">("wizard")
  const orderByCallbacks: {
    house: (a: Wizard, b: Wizard) => number
    wizard: (a: Wizard, b: Wizard) => number
  } = {
    house: (a, b) =>
      a.house.name.localeCompare(b.house.name) || a.name.localeCompare(b.name),
    wizard: (a, b) => a.name.localeCompare(b.name),
  }

  return (
    <div className="app-shell">
      <aside className="wizard-sidebar" aria-label="Wizard library">
        <header className="sidebar-brand">
          <span className="brand-icon">
            <LuBookOpen size={19} />
          </span>
          <div>
            <h1>
              Spell Book<span>.</span>
            </h1>
            <p>The wizarding archive</p>
          </div>
        </header>
        <div className="sidebar-toolbar">
          <h2>
            Wizards <span>{wizards.length}</span>
          </h2>
          <select
            aria-label="Sort wizards"
            value={orderBy}
            onChange={(event) =>
              setOrderBy(event.target.value as "wizard" | "house")
            }
          >
            <option value="wizard">Name</option>
            <option value="house">House</option>
          </select>
        </div>
        <div className="wizard-list">
          {[...wizards].sort(orderByCallbacks[orderBy]).map((wizard) => (
            <button
              type="button"
              onClick={() => setCurrentWizard(wizard)}
              key={wizard.id}
              aria-pressed={currentWizard?.id === wizard.id}
              className="wizard-item"
            >
              <span className="wizard-initials" aria-hidden="true">
                {wizard.name
                  .split(" ")
                  .map((name) => name[0])
                  .slice(0, 2)
                  .join("")}
              </span>
              <span className="wizard-details">
                <span className="wizard-name">{wizard.name}</span>
                <HousePill house={wizard.house.name} />
              </span>
              <LuChevronRight
                className="wizard-chevron"
                size={14}
                aria-hidden="true"
              />
            </button>
          ))}
          {loading && (
            <p className="sidebar-message" role="status">
              Loading wizards…
            </p>
          )}
          {loadError && (
            <p className="sidebar-message" role="alert">
              Could not load the archive. Please reopen the app to try again.
            </p>
          )}
          {!loading && !loadError && !wizards.length && (
            <p className="sidebar-message">No wizards in the archive yet.</p>
          )}
        </div>
        <footer className="sidebar-footer">
          <LuSparkles size={13} /> The Standard Book of Spells
        </footer>
      </aside>
      <main className="workspace">
        {currentWizard ? (
          <SpellCastList key={currentWizard.id} wizard={currentWizard} />
        ) : (
          <>
            <div className="workspace-titlebar">
              Library <LuChevronRight size={13} /> Overview
            </div>
            <div className="workspace-empty">
              <span className="empty-icon">
                <LuBookOpen size={32} strokeWidth={1.25} />
              </span>
              <p className="eyebrow">Your spellbook</p>
              <h2>A little magic awaits</h2>
              <p>
                Select a wizard from the library to explore
                <br />
                their spells and casting history.
              </p>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
