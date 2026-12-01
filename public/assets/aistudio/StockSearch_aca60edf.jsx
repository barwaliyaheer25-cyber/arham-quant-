import { useId, useRef, useState } from 'react'
import { searchStocks } from '../stocks.js'
import Icon from './Icon.jsx'

/* Search box with a keyboard-friendly suggestion list (combobox pattern).
   Calls onPick(symbol) when a stock is chosen, or onMiss(query) when nothing matches. */
export default function StockSearch({ onPick, onMiss, placeholder = 'Search a stock, e.g. Infosys or TCS', size = 'lg' }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [hi, setHi] = useState(0)
  const listId = useId()
  const inputRef = useRef(null)
  const results = searchStocks(q)

  const pick = (s) => {
    onPick(s.symbol)
    setQ('')
    setOpen(false)
    inputRef.current?.blur()
  }

  const onKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setOpen(true)
      setHi((h) => Math.min(h + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHi((h) => Math.max(h - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (results[hi]) pick(results[hi])
      else if (q.trim()) onMiss?.(q.trim())
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  const showList = open && q.trim().length > 0

  return (
    <div className={`ss ss-${size}`}>
      <div className="ss-box">
        <Icon name="search" size={size === 'lg' ? 22 : 18} />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={showList}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-label="Search a stock by name or NSE symbol"
          placeholder={placeholder}
          value={q}
          onChange={(e) => {
            setQ(e.target.value)
            setHi(0)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={onKey}
        />
        <button
          type="button"
          className="ss-go"
          onClick={() => (results[hi] ? pick(results[hi]) : q.trim() && onMiss?.(q.trim()))}
        >
          Get score
        </button>
      </div>
      {showList && (
        <ul id={listId} className="ss-list" role="listbox">
          {results.length ? (
            results.map((s, i) => (
              <li
                key={s.symbol}
                role="option"
                aria-selected={i === hi}
                className={i === hi ? 'is-hi' : ''}
                onMouseEnter={() => setHi(i)}
                onMouseDown={(e) => {
                  e.preventDefault()
                  pick(s)
                }}
              >
                <b>{s.symbol}</b>
                <span>{s.name}</span>
                <em>{s.sector}</em>
              </li>
            ))
          ) : (
            <li className="ss-empty" aria-disabled="true">
              No covered stock matches “{q.trim()}”. Press Enter to request coverage.
            </li>
          )}
        </ul>
      )}
    </div>
  )
}
