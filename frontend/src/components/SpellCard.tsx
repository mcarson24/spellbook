import { useEffect } from "react"
import { type Spell, type Wizard, type BookCast } from "../../bindings/changeme"
import { FaHatWizard, FaWandSparkles, FaPhoenixSquadron } from "react-icons/fa6"
import { GiSnake, GiSittingDog, GiCauldron } from "react-icons/gi"
import { RiGobletBrokenFill } from "react-icons/ri"

type Cast = {
  wizard: Wizard
  spell: Spell
  occurences: BookCast[] | null
}

type SpellProps = {
  cast: Cast
}

const book_icons: Record<number, JSX.Element> = {
  1: <FaHatWizard />,
  2: <GiSnake />,
  3: <GiSittingDog />,
  4: <RiGobletBrokenFill />,
  5: <FaPhoenixSquadron />,
  6: <GiCauldron />,
  7: <FaWandSparkles />,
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
      className={`flex flex-col justify-between rounded-md p-2 bg-${cast.spell.category?.name.toLowerCase() ?? "bg-yellow-100"}`}
    >
      <p className="font-bold text-xl mb-3">{cast.spell.name}</p>
      <div className="grid grid-cols-6 grid-rows-3 gap-4 text-3xl text-mist-700">
        {cast.occurences?.map((occurence) => (
          <>{book_icons[occurence.book.id]}</>
        ))}
      </div>
    </div>
  )
}
