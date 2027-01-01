import { useEffect, useState } from 'react'
export function useLocalState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(key)
      if (stored) setValue(JSON.parse(stored) as T)
    } catch {
      setFailed(true)
    }
    setReady(true)
  }, [key])
  useEffect(() => {
    if (!ready) return
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      setFailed(true)
    }
  }, [key, value, ready])
  return { value, setValue, ready, failed }
}
