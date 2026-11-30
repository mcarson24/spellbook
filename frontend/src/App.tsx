import { useState } from "react"
import { LuBookOpen, LuChevronRight } from "react-icons/lu"
import { SpellCastList } from "./components/SpellCastList"
import { type Wizard } from "../bindings/changeme"

import "./styles.css"
import { Sidebar } from "./components/Sidebar"

export default () => {
  // TODO: Add more sort by options (number of unique spells cast and total number of casts)
  const nullWizard: Wizard = {
    id: 999,
    name: "",
    house_id: 0,
    house: null!,
    casts: [],
  }
  const [currentWizard, setCurrentWizard] = useState<Wizard>(nullWizard)

  return (
    <div className="grid h-dvh grid-cols-[272px_minmax(0,1fr)] bg-canvas text-[13px] text-ink narrow-desktop:grid-cols-[232px_minmax(0,1fr)] max-[760px]:flex max-[760px]:h-auto max-[760px]:min-h-dvh max-[760px]:flex-col">
      <Sidebar
        onSetCurrentWizard={setCurrentWizard}
        currentWizard={currentWizard}
      />
      <main className="flex h-full min-h-0 min-w-0 flex-col max-[760px]:h-auto max-[760px]:min-h-[500px]">
        {currentWizard.name.length ? (
          <SpellCastList key={currentWizard.id} wizard={currentWizard} />
        ) : (
          <>
            <div className="flex h-12 shrink-0 items-center gap-2.5 border-b border-divider px-7 text-[11px] text-muted [-webkit-app-region:drag] [--wails-draggable:drag] short-window:h-10 max-[760px]:px-5">
              Library <LuChevronRight size={13} /> Overview
            </div>
            <div className="flex h-full min-h-0 flex-1 flex-col items-center justify-center p-6 text-center max-[760px]:min-h-[300px]">
              <span className="mb-[25px] inline-flex size-[72px] items-center justify-center rounded-[18px] border border-divider bg-surface text-accent">
                <LuBookOpen size={32} strokeWidth={1.25} />
              </span>
              <p className="text-[10px] font-semibold tracking-[0.13em] text-muted uppercase">
                Your spellbook
              </p>
              <h2 className="mt-[9px] mb-[11px] font-[Georgia,serif] text-[27px]">
                A little magic awaits
              </h2>
              <p className="text-xs leading-[1.8] text-muted">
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
