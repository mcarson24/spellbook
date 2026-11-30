import { useEffect, useRef, useState } from "react"
import { ChevronDown } from "./ChevronDown"
import { DropdownMenu } from "./DropdownMenu"

export const OrderByDropdown = ({
  orderBy,
  handleSetOrderBy,
}: {
  orderBy: string
  handleSetOrderBy: (value: string) => void
}) => {
  const [showOrderByMenu, setShowOrderByMenu] = useState<boolean>(false)
  const orderByMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutsideMenu = (e: MouseEvent) => {
      if (
        orderByMenuRef.current &&
        !orderByMenuRef.current.contains(e.target as Node)
      ) {
        setShowOrderByMenu(false)
      }
    }

    document.addEventListener("click", handleClickOutsideMenu)
    return () => document.removeEventListener("click", handleClickOutsideMenu)
  }, [])

  return (
    <div
      ref={orderByMenuRef}
      className="relative mb-2 flex items-center justify-between text-xs font-semibold tracking-widest text-muted uppercase"
    >
      <p className="inline-flex items-center">Choose a wizard</p>
      <button
        aria-expanded={showOrderByMenu}
        className="inline-flex items-center justify-center rounded-md px-4 py-2.5 uppercase transition-colors hover:bg-selected hover:text-ink"
        type="button"
        onClick={() => setShowOrderByMenu(!showOrderByMenu)}
      >
        Order By
        <ChevronDown />
      </button>
      {showOrderByMenu && (
        <DropdownMenu orderBy={orderBy} handleSetOrderBy={handleSetOrderBy} />
      )}
    </div>
  )
}
