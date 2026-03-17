import { useState, useCallback } from 'react'
import styles from './ResultCard.module.css'

interface ResultCardProps {
  readonly label: string
  readonly sublabel: string
  readonly value: number | null
  readonly variant: 'base' | 'mid' | 'high'
}

const FMT = new Intl.NumberFormat('ja-JP', { maximumFractionDigits: 2 })

export function ResultCard({ label, sublabel, value, variant }: ResultCardProps) {
  const [copied, setCopied] = useState(false)

  const handleClick = useCallback(() => {
    if (value === null) return
    const text = FMT.format(value) + ' 円'
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }, [value])

  const formatted = value !== null ? FMT.format(value) : null

  return (
    <div
      className={`${styles.card} ${styles[variant]} ${value !== null ? styles.clickable : ''}`}
      onClick={handleClick}
      role={value !== null ? 'button' : undefined}
      tabIndex={value !== null ? 0 : undefined}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') handleClick() }}
      aria-label={value !== null ? `${label}: ${formatted}円 — コピー` : label}
    >
      <div className={styles.left}>
        <span className={`${styles.badge} ${styles[`badge_${variant}`]}`}>{label}</span>
        <span className={styles.name}>{sublabel}</span>
      </div>
      <div className={`${styles.amount} ${value === null ? styles.zero : ''}`}>
        {copied ? (
          <span className={styles.copiedMsg}>コピー済み</span>
        ) : formatted !== null ? (
          <>
            <span className={styles.number}>{formatted}</span>
            <span className={styles.unit}>円</span>
          </>
        ) : (
          <span className={styles.dash}>—</span>
        )}
      </div>
    </div>
  )
}