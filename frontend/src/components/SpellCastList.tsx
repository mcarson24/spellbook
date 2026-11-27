import { type Wizard } from "../../bindings/changeme"
import { SpellCard } from "./Spell"

type SpellCastListProps = {
  wizard: Wizard
}

export const SpellCastList = ({ wizard }: SpellCastListProps) => (
  <div>
    {wizard.casts?.length ? (
      <div>
        <h1 className="text-2xl">Spells Cast by {wizard.name}</h1>

        {wizard.casts?.map((cast) => (
          <div>
            <SpellCard spell={cast.spell} />
            <ul className="italic">
              {cast.occurences?.map((occurence) => (
                <li>{occurence.book.title}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    ) : (
      <p>No spells cast by {wizard.name}</p>
    )}
  </div>
)
