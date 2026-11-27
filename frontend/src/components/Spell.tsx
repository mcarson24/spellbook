import { type Spell } from "../../bindings/changeme"

type SpellProps = {
  spell: Spell
}

export const SpellCard = ({ spell }: SpellProps) => (
  <p className="font-bold">{spell.name} in: </p>
)
