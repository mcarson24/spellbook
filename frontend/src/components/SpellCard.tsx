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

const categoryStyles: Record<string, string> = {
  charm:
    "bg-orange-50 text-orange-700 dark:bg-orange-400/10 dark:text-orange-300",
  curse:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300",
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
    const existingOccurences = groupCasts.get(key)

    if (existingOccurences) {
      existingOccurences.count += 1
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
      className="flex min-h-52 flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none dark:hover:border-slate-700"
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <p className="font-serif text-xl leading-snug text-slate-900 dark:text-slate-100">
          {cast.spell.name}
        </p>
        {cast.spell.category && (
          <span
            className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-semibold uppercase tracking-wider ${
              categoryStyles[cast.spell.category.name.toLowerCase()] ??
              "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
            }`}
          >
            {cast.spell.category.name}
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-2 text-slate-500 dark:text-slate-400">
        {bookCasts.map(([key, { book, count }]) => (
          <div
            key={key}
            className="flex items-center gap-1 rounded-lg bg-slate-50 pr-2 transition-colors hover:text-amber-700 focus-within:text-amber-700 dark:bg-slate-800/60 dark:hover:text-amber-300 dark:focus-within:text-amber-300"
          >
            <BookIcon onSetCurrentBook={setCurrentBook} book={book} />
            {count > 1 && (
              <span className="text-xs font-medium tabular-nums">×{count}</span>
            )}
          </div>
        ))}
      </div>
      <div className="mt-auto border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <p className="mt-3 min-h-8">
          {currentBook?.title ?? "Explore the books where this spell appears."}
        </p>
      </div>
    </div>
  )
}
