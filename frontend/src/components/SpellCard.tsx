import { useEffect } from "react"
import { type Spell, type Wizard, type BookCast } from "../../bindings/changeme"

type Cast = {
  wizard: Wizard
  spell: Spell
  occurences: BookCast[] | null
}

type SpellProps = {
  cast: Cast
}

export const SpellCard = ({ cast }: SpellProps) => {
  useEffect(() => {
    const componentDidUpdate = () => {
      console.log(cast)
    }
    void componentDidUpdate()
  }, [cast])
  return (
    <div
      className={`rounded-md p-2 bg-${cast.spell.category?.name.toLowerCase() ?? "bg-yellow-100"}`}
    >
      <p className="font-bold text-xl">{cast.spell.name}</p>
      <ul className="italic">
        {cast.occurences?.map((occurence) => (
          <li>{occurence.book.title}</li>
        ))}
      </ul>
    </div>
  )
}
