import styles from './Display.module.css'

interface DisplayProps {
  readonly value: string
  readonly hasValue: boolean
}

export function Display({ value, hasValue }: DisplayProps) {
  return (
    <div className={`${styles.display} ${hasValue ? styles.hasValue : ''}`}>
      <span className={styles.label}>原価（円）</span>
      <span className={`${styles.value} ${!hasValue ? styles.empty : ''}`}>
        {value}
      </span>
    </div>
  )
}