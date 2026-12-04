import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react'
import { Icon } from './Icon'

type ToastTone = 'good' | 'bad' | 'neutral'
interface ToastMsg {
  id: number
  text: string
  tone: ToastTone
}

const Ctx = createContext<(text: string, tone?: ToastTone) => void>(() => {})

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastMsg[]>([])
  const n = useRef(0)
  const show = useCallback((text: string, tone: ToastTone = 'good') => {
    const id = ++n.current
    setItems((xs) => [...xs.slice(-2), { id, text, tone }])
    window.setTimeout(() => setItems((xs) => xs.filter((x) => x.id !== id)), 3800)
  }, [])
  return (
    <Ctx.Provider value={show}>
      {children}
      <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex flex-col items-center gap-2 px-4">
        {items.map((t) => (
          <div
            key={t.id}
            className="kk-fade-in pointer-events-auto flex max-w-md items-start gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm text-white shadow-lg"
          >
            <Icon
              name={t.tone === 'bad' ? 'alert' : t.tone === 'good' ? 'check' : 'info'}
              size={16}
              className={t.tone === 'bad' ? 'mt-0.5 text-[#f2b3a6]' : 'mt-0.5 text-[#9fd3bd]'}
            />
            <span>{t.text}</span>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  )
}

// oxlint-disable-next-line react/only-export-components
export const useToast = () => useContext(Ctx)
