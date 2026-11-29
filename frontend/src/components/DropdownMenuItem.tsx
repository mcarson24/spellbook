import { type DropdownMenuProps } from "./DropdownMenu"

export const DropdownMenuItem = ({
  children,
  orderBy,
  handleSetOrderBy,
}: DropdownMenuProps) => (
  <button
    onClick={() => handleSetOrderBy(String(children).toLowerCase())}
    className={`inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading hover:cursor-pointer rounded-base ${orderBy === String(children).toLowerCase() ? "text-white" : ""}`}
  >
    {children}
  </button>
)
