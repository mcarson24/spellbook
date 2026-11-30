import { useState } from "react"
import { HousePill } from "./HousePill"
import { Wizard } from "../../bindings/changeme"
import { LuChevronRight } from "react-icons/lu"

export const WizardCard = ({
  currentWizard,
  onSetCurrentWizard,
  wizard,
}: {
  currentWizard: Wizard
  onSetCurrentWizard: Function
  wizard: Wizard
}) => {
  const nullWizard: Wizard = {
    id: 999,
    name: "",
    house_id: 0,
    house: null!,
    casts: [],
  }
  const [hoveredWizard, setHoveredWizard] = useState<Wizard>(nullWizard)

  return (
    <button
      type="button"
      onClick={() => onSetCurrentWizard(wizard)}
      key={wizard.id}
      aria-pressed={currentWizard?.id === wizard.id}
      className="group mb-1 flex min-h-19 w-full items-center gap-2.75 rounded-[7px] border border-transparent px-2.5 py-3 text-left transition-colors duration-120 hover:bg-selected aria-pressed:border-divider aria-pressed:bg-surface aria-pressed:shadow-[0_1px_3px_#00000005]"
      onMouseEnter={() => setHoveredWizard(wizard)}
      onMouseLeave={() => setHoveredWizard(nullWizard)}
    >
      <span
        className={`grid h-9 w-8 shrink-0 place-items-center rounded-md ${hoveredWizard.id == wizard.id && currentWizard.id !== wizard.id ? "bg-sidebar" : "bg-selected"} font-[Georgia,serif] text-[13px] text-muted`}
        aria-hidden="true"
      >
        {wizard.name
          .split(" ")
          .map((name) => name[0])
          .slice(0, 2)
          .join("")}
      </span>
      <span className="min-w-0 flex-1">
        <span className="mb-1.25 block text-xs font-semibold wrap-anywhere">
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
  )
}
