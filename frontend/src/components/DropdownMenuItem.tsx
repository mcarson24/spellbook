import { type DropdownMenuProps } from "./DropdownMenu"

export const DropdownMenuItem = ({
  children,
  orderBy,
  handleSetOrderBy,
}: DropdownMenuProps) => (
  <button
    type="button"
    onClick={() => handleSetOrderBy(String(children).toLowerCase())}
    aria-pressed={orderBy === String(children).toLowerCase()}
    className="inline-flex w-full items-center rounded-md p-2 text-left text-ink transition-colors hover:bg-selected aria-pressed:bg-selected aria-pressed:font-semibold aria-pressed:text-accent"
  >
    {children}
  </button>
)
