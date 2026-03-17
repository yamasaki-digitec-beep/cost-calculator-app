import { useCalculator } from './hooks/useCalculator'
import { Display } from './components/Display'
import { ResultCard } from './components/ResultCard'
import { Keypad } from './components/Keypad'
import styles from './App.module.css'

export default function App() {
  const calc = useCalculator()

  return (
    <>
      {/* Ambient background blobs */}
      <div className={styles.blob1} aria-hidden="true" />
      <div className={styles.blob2} aria-hidden="true" />

      <main className={styles.app}>
        {/* Header */}
        <header className={styles.header}>
          <span className={styles.headerLabel}>COST CALCULATOR</span>
          <h1 className={styles.title}>原価計算電卓</h1>
        </header>

        {/* Display */}
        <Display
          value={calc.displayValue}
          hasValue={calc.base !== null}
        />

        {/* Result cards */}
        <section className={styles.results} aria-label="計算結果">
          <ResultCard
            label="原価"
            sublabel="入力金額"
            value={calc.base}
            variant="base"
          />
          <ResultCard
            label="+35%"
            sublabel="原価 × 1.35"
            value={calc.value35}
            variant="mid"
          />
          <ResultCard
            label="+40%"
            sublabel="原価 × 1.40"
            value={calc.value40}
            variant="high"
          />
        </section>

        <p className={styles.hint}>結果カードをタップでコピー</p>

        <div className={styles.separator} aria-hidden="true" />

        {/* Keypad */}
        <Keypad
          onNum={calc.pressNum}
          onDot={calc.pressDot}
          onBack={calc.pressBack}
          onClear={calc.pressClear}
        />
      </main>
    </>
  )
}