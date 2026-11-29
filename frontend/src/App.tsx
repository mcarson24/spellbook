import { useEffect, useState } from "react"
import { HousePill } from "./components/HousePill"
import { SpellCastList } from "./components/SpellCastList"
import { type Wizard, SpellsService } from "../bindings/changeme"

import "./styles.css"

export default () => {
  const [wizards, setWizards] = useState<Wizard[]>([])
  const [currentWizard, setCurrentWizard] = useState<Wizard | null>(null)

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
    <div className="mt-7.5 m-2.5">
      <h1 className="text-4xl text-red-700 font-bold">Spells</h1>
      <div className="grid grid-cols-4 grid-rows-4 gap-2 p-1">
        {wizards.map((wizard) => (
          <div
            onClick={() => setCurrentWizard(wizard)}
            key={wizard.id}
            className={`m-1.5 hover:cursor-pointer hover:text-lg ${currentWizard?.id == wizard.id ? "font-bold text-lg" : "font-normal text-md"}`}
          >
            {wizard.name} <HousePill house={wizard.house.name}></HousePill>
          </div>
        ))}
      </div>
      {currentWizard && (
        <div>
          <div>
            <SpellCastList wizard={currentWizard} />
          </div>
        </div>
      )}
    </div>
  )
}
