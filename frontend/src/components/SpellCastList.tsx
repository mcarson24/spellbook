import { type Wizard } from "../../bindings/changeme"
import { SpellCard } from "./SpellCard"

type SpellCastListProps = {
  wizard: Wizard
}

export const SpellCastList = ({ wizard }: SpellCastListProps) => (
  <div>
    {wizard.casts?.length ? (
      <div>
        <h1 className="text-2xl">Spells Cast by {wizard.name}</h1>

        {wizard.casts?.map((cast) => (
          <SpellCard cast={cast} />
        ))}
      </div>
    ) : (
      <p>No spells cast by {wizard.name}</p>
    )}
  </div>
)
