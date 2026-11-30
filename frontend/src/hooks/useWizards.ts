import { useEffect, useState } from "react"
import { type Wizard, SpellsService } from "../../bindings/changeme"

export const useWizards = () => {
  const [wizards, setWizards] = useState<Wizard[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    let active = true

    const fetchWizards = async () => {
      try {
        const result = await SpellsService.GetWizards()

        if (active) {
          setWizards(result ?? [])
        }
      } catch {
        if (active) {
          setLoadError(true)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    void fetchWizards()

    return () => {
      active = false
    }
  }, [])

  return { wizards, loading, loadError }
}
