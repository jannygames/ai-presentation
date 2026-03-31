type SuccessResult = {
  ok: true
  value: number
}

type ErrorResult = {
  ok: false
  error: string
}

export type EvaluationResult = SuccessResult | ErrorResult

const operators = ['+', '-', '*', '/'] as const
type Operator = (typeof operators)[number]

function isOperator(char: string): char is Operator {
  return operators.includes(char as Operator)
}

export function evaluateExpression(input: string): EvaluationResult {
  const raw = input.replace(/\s+/g, '')

  if (!raw) {
    return { ok: false, error: 'Please enter a valid expression' }
  }

  if (!/^[0-9.+\-*/]+$/.test(raw)) {
    return { ok: false, error: 'Invalid characters in expression' }
  }

  if (isOperator(raw[raw.length - 1])) {
    return { ok: false, error: 'Expression cannot end with an operator' }
  }

  const tokens: (number | Operator)[] = []
  let currentNumber = ''

  for (let i = 0; i < raw.length; i++) {
    const char = raw[i]

    if (isOperator(char)) {
      if (char === '-' && (i === 0 || isOperator(raw[i - 1]))) {
        currentNumber += char
        continue
      }

      if (!currentNumber) {
        return { ok: false, error: 'Invalid operator placement' }
      }

      const parsed = Number(currentNumber)
      if (!Number.isFinite(parsed)) {
        return { ok: false, error: 'Invalid number' }
      }

      tokens.push(parsed, char)
      currentNumber = ''
    } else {
      if (char === '.') {
        const lastDotIndex = currentNumber.lastIndexOf('.')
        if (lastDotIndex !== -1) {
          return { ok: false, error: 'Invalid decimal number' }
        }
      }
      currentNumber += char
    }
  }

  if (currentNumber) {
    const parsed = Number(currentNumber)
    if (!Number.isFinite(parsed)) {
      return { ok: false, error: 'Invalid number' }
    }
    tokens.push(parsed)
  }

  try {
    const afterMulDiv: (number | Operator)[] = []

    let i = 0
    while (i < tokens.length) {
      const token = tokens[i]
      if (typeof token === 'number') {
        afterMulDiv.push(token)
        i++
      } else if (token === '*' || token === '/') {
        const left = afterMulDiv.pop()
        const right = tokens[i + 1]

        if (typeof left !== 'number' || typeof right !== 'number') {
          return { ok: false, error: 'Invalid expression' }
        }

        if (token === '/' && right === 0) {
          return { ok: false, error: 'Cannot divide by zero' }
        }

        const intermediate = token === '*' ? left * right : left / right
        afterMulDiv.push(intermediate)
        i += 2
      } else {
        afterMulDiv.push(token)
        i++
      }
    }

    let result = 0
    let currentOp: Operator = '+'

    for (const token of afterMulDiv) {
      if (typeof token === 'number') {
        if (currentOp === '+') {
          result += token
        } else if (currentOp === '-') {
          result -= token
        }
      } else {
        currentOp = token
      }
    }

    if (!Number.isFinite(result)) {
      return { ok: false, error: 'Result is not a finite number' }
    }

    const rounded = Number(result.toFixed(6))
    return { ok: true, value: rounded }
  } catch {
    return { ok: false, error: 'Could not evaluate expression' }
  }
}

