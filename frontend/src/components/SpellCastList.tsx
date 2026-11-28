import { type Wizard } from "../../bindings/changeme"
import { SpellCard } from "./SpellCard"

type SpellCastListProps = {
  wizard: Wizard
}

export const SpellCastList = ({ wizard }: SpellCastListProps) => (
  <div className="px-2">
    {wizard.casts?.length ? (
      <div className="flex flex-col">
        <h1 className="text-2xl">Spells Cast by {wizard.name}</h1>
        <div className="grid grid-cols-3 grid-rows-3 gap-5">
          {wizard.casts?.map((cast) => (
            <SpellCard cast={cast} />
          ))}
        </div>
      </div>
    ) : (
      <p>No spells cast by {wizard.name}</p>
    )}
  </div>
)
