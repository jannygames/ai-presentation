import './Calculator.css'
import { useState } from 'react'
import { evaluateExpression } from '../utils/evaluateExpression'

const DIGIT_BUTTONS = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.']
const OPERATOR_BUTTONS = ['/', '*', '-', '+']

export function Calculator() {
  const [expression, setExpression] = useState('')
  const [result, setResult] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const appendValue = (value: string) => {
    setError(null)
    setResult(null)

    if (OPERATOR_BUTTONS.includes(value)) {
      if (!expression && value !== '-') {
        return
      }
      const lastChar = expression.slice(-1)
      if (OPERATOR_BUTTONS.includes(lastChar)) {
        setExpression(expression.slice(0, -1) + value)
        return
      }
    }

    if (value === '.') {
      const parts = expression.split(/[-+*/]/)
      const lastPart = parts[parts.length - 1]
      if (lastPart.includes('.')) {
        return
      }
    }

    setExpression(expression + value)
  }

  const handleClear = () => {
    setExpression('')
    setResult(null)
    setError(null)
  }

  const handleEquals = () => {
    if (!expression.trim()) {
      setError('Please enter a valid expression')
      setResult(null)
      return
    }

    const evaluation = evaluateExpression(expression)

    if (evaluation.ok) {
      setResult(String(evaluation.value))
      setError(null)
    } else {
      setError(evaluation.error)
      setResult(null)
    }
  }

  return (
    <div className="calculator">
      <div className="calculator-display">
        <div className="calculator-expression">
          {expression || '0'}
        </div>
        <div className="calculator-result">
          {error ? <span className="calculator-error">{error}</span> : result !== null ? `= ${result}` : '\u00A0'}
        </div>
      </div>

      <div className="calculator-grid">
        {DIGIT_BUTTONS.filter((d) => d !== '0' && d !== '.').map((digit) => (
          <button
            key={digit}
            type="button"
            className="calculator-button"
            onClick={() => appendValue(digit)}
          >
            {digit}
          </button>
        ))}
        <button
          type="button"
          className="calculator-button calculator-operator"
          onClick={() => appendValue('/')}
        >
          /
        </button>
        <button
          type="button"
          className="calculator-button"
          onClick={() => appendValue('0')}
        >
          0
        </button>
        <button
          type="button"
          className="calculator-button"
          onClick={() => appendValue('.')}
        >
          .
        </button>
        <button
          type="button"
          className="calculator-button calculator-operator"
          onClick={() => appendValue('*')}
        >
          *
        </button>
        <button
          type="button"
          className="calculator-button calculator-operator"
          onClick={() => appendValue('-')}
        >
          -
        </button>
        <button
          type="button"
          className="calculator-button calculator-operator"
          onClick={() => appendValue('+')}
        >
          +
        </button>
        <button
          type="button"
          className="calculator-button calculator-clear"
          onClick={handleClear}
        >
          C
        </button>
        <button
          type="button"
          className="calculator-button calculator-equals"
          onClick={handleEquals}
        >
          =
        </button>
      </div>
    </div>
  )
}

