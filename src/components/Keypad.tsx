import styles from './Keypad.module.css'

interface KeypadProps {
  readonly onNum: (v: string) => void
  readonly onDot: () => void
  readonly onBack: () => void
  readonly onClear: () => void
}

interface KeyConfig {
  label: string
  action: () => void
  variant: 'num' | 'back' | 'clear' | 'dot'
  span?: number
  alignLeft?: boolean
}

export function Keypad({ onNum, onDot, onBack, onClear }: KeypadProps) {
  const rows: KeyConfig[][] = [
    [
      { label: '7', action: () => onNum('7'), variant: 'num' },
      { label: '8', action: () => onNum('8'), variant: 'num' },
      { label: '9', action: () => onNum('9'), variant: 'num' },
      { label: '⌫', action: onBack, variant: 'back' },
    ],
    [
      { label: '4', action: () => onNum('4'), variant: 'num' },
      { label: '5', action: () => onNum('5'), variant: 'num' },
      { label: '6', action: () => onNum('6'), variant: 'num' },
      { label: 'C', action: onClear, variant: 'clear' },
    ],
    [
      { label: '1', action: () => onNum('1'), variant: 'num' },
      { label: '2', action: () => onNum('2'), variant: 'num' },
      { label: '3', action: () => onNum('3'), variant: 'num' },
    ],
    [
      { label: '0', action: () => onNum('0'), variant: 'num', span: 2, alignLeft: true },
      { label: '.', action: onDot, variant: 'dot' },
    ],
  ]

  return (
    <div className={styles.keypad}>
      {rows.map((row, ri) =>
        row.map((key, ki) => (
          <button
            key={`${ri}-${ki}`}
            className={[
              styles.key,
              styles[key.variant],
              key.span === 2 ? styles.spanTwo : '',
              key.alignLeft ? styles.alignLeft : '',
            ].join(' ')}
            onClick={key.action}
            aria-label={key.label === '⌫' ? '1文字削除' : key.label === 'C' ? 'クリア' : key.label}
          >
            {key.label}
          </button>
        ))
      )}
    </div>
  )
}