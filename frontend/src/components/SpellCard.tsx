import { useEffect } from "react"
import { BookIcon } from "./BookIcon"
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
      className={`flex flex-col rounded-md p-2 shadow-md bg-${cast.spell.category?.name.toLowerCase() ?? "bg-yellow-100"}`}
    >
      <p className="font-bold text-xl mb-3">{cast.spell.name}</p>
      <div className="grid grid-cols-6 grid-rows-3 gap-4 text-3xl text-mist-700">
        {bookCasts.map(([key, { book, count }]) => (
          <div key={key} className="flex items-center gap-1">
            <BookIcon book={book} />
            <span className="text-sm">{count > 1 ? "x" + count : ""}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
