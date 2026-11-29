import { type Book } from "../../bindings/changeme"
import { FaHatWizard, FaWandSparkles, FaPhoenixSquadron } from "react-icons/fa6"
import { GiSnake, GiSittingDog, GiCauldron } from "react-icons/gi"
import { RiGobletBrokenFill } from "react-icons/ri"

const book_icons: Record<number, JSX.Element> = {
  1: <FaHatWizard className="text-xl" />,
  2: <GiSnake className="text-xl" />,
  3: <GiSittingDog className="text-xl" />,
  4: <RiGobletBrokenFill className="text-xl" />,
  5: <FaPhoenixSquadron className="text-xl" />,
  6: <GiCauldron className="text-xl" />,
  7: <FaWandSparkles className="text-xl" />,
}

type BookIconProps = {
  book: Book
  onSetCurrentBook: Function
}

export const BookIcon = ({ book, onSetCurrentBook }: BookIconProps) => (
  <span
    title={book.title}
    className="inline-flex"
    onMouseOver={() => onSetCurrentBook(book)}
    onMouseLeave={() => onSetCurrentBook(null)}
  >
    {book_icons[book.id]}
  </span>
)
