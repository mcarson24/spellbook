import { useEffect, useState } from "react"
import { BookIcon } from "./BookIcon"
import {
  type Book,
  type Spell,
  type Wizard,
  type BookCast,
} from "../../bindings/changeme"

type Cast = {
  wizard: Wizard
  spell: Spell
  occurences: BookCast[] | null
}

type SpellProps = {
  cast: Cast
}

export const SpellCard = ({ cast }: SpellProps) => {
  const [currentBook, setCurrentBook] = useState<Book | null>(null)

  useEffect(() => {
    const componentDidUpdate = () => {
      // console.log(cast)
    }
    void componentDidUpdate()
  }, [cast])

  const groupCasts = new Map<
    string,
    { book: BookCast["book"]; count: number }
  >()

  for (const occurence of cast.occurences ?? []) {
    const key = `${occurence.cast_id}-${occurence.book_id}`
    const existing = groupCasts.get(key)

    if (existing) {
      existing.count += 1
    } else {
      groupCasts.set(key, {
        book: occurence.book,
        count: 1,
      })
    }
  }

  const bookCasts = Array.from(groupCasts.entries()).sort(
    ([, a], [, b]) => a.book.id - b.book.id,
  )

  return (
    <div
      className={`h-48 flex flex-col rounded-md p-2.5 shadow-md bg-${cast.spell.category?.name.toLowerCase() ?? "bg-yellow-100"}`}
    >
      <p className="font-bold text-xl mb-3">{cast.spell.name}</p>
      <div className="grid grid-cols-6 grid-rows-3 gap-4 text-3xl text-mist-700">
        {bookCasts.map(([key, { book, count }]) => (
          <div
            key={key}
            className="flex items-center gap-1  hover:text-yellow-800"
          >
            <BookIcon onSetCurrentBook={setCurrentBook} book={book} />
            <span className="text-sm">{count > 1 ? "x" + count : ""}</span>
          </div>
        ))}
      </div>
      <div className="text-md">
        {currentBook && <p>{currentBook?.title ?? ""}</p>}
      </div>
    </div>
  )
}
