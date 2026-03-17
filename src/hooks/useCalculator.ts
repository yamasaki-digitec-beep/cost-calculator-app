import { useState, useCallback, useEffect } from 'react'

const MAX_DIGITS = 12

export interface CalculatorState {
  raw: string
  displayValue: string
  base: number | null
  value35: number | null
  value40: number | null
}

export interface CalculatorActions {
  pressNum: (v: string) => void
  pressDot: () => void
  pressBack: () => void
  pressClear: () => void
}

function formatDisplay(raw: string): string {
  if (!raw || raw === '.') return '0'
  const dotIdx = raw.indexOf('.')
  if (dotIdx === -1) {
    return Number(raw).toLocaleString('ja-JP')
  }
  const intPart = raw.slice(0, dotIdx) || '0'
  const decPart = raw.slice(dotIdx)
  return Number(intPart).toLocaleString('ja-JP') + decPart
}

export function useCalculator(): CalculatorState & CalculatorActions {
  const [raw, setRaw] = useState<string>('')

  const pressNum = useCallback((v: string) => {
    setRaw(prev => {
      if (prev === '0') return v === '0' ? '0' : v
      if (prev.replace('.', '').length >= MAX_DIGITS) return prev
      return prev + v
    })
  }, [])

  const pressDot = useCallback(() => {
    setRaw(prev => {
      if (prev.includes('.')) return prev
      return (prev || '0') + '.'
    })
  }, [])

  const pressBack = useCallback(() => {
    setRaw(prev => prev.slice(0, -1))
  }, [])

  const pressClear = useCallback(() => {
    setRaw('')
  }, [])

  // Keyboard support
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key >= '0' && e.key <= '9') { pressNum(e.key); return }
      if (e.key === '.' || e.key === ',') { pressDot(); return }
      if (e.key === 'Backspace') { pressBack(); return }
      if (e.key === 'Escape' || e.key === 'Delete') { pressClear(); return }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [pressNum, pressDot, pressBack, pressClear])

  const isEmpty = !raw || raw === '.'
  const base = isEmpty ? null : parseFloat(raw)

  return {
    raw,
    displayValue: formatDisplay(raw),
    base,
    value35: base !== null ? base * 1.35 : null,
    value40: base !== null ? base * 1.40 : null,
    pressNum,
    pressDot,
    pressBack,
    pressClear,
  }
}