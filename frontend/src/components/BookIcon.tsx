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
  onSetCurrentBook: (book: Book | null) => void
  compact?: boolean
}

export const BookIcon = ({ book, onSetCurrentBook, compact = false }: BookIconProps) => (
  <button
    type="button"
    title={book.title}
    aria-label={book.title}
    className={`inline-flex cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
      compact ? "rounded p-1 [&_svg]:size-4" : "rounded-lg p-2"
    }`}
    onMouseEnter={() => onSetCurrentBook(book)}
    onMouseLeave={() => onSetCurrentBook(null)}
    onFocus={() => onSetCurrentBook(book)}
    onBlur={() => onSetCurrentBook(null)}
    onClick={() => onSetCurrentBook(book)}
  >
    {book_icons[book.id]}
  </button>
)
