const MIN = 1
const MAX = 8

export default function GuestsStepper({ value, onChange }) {
  return (
    <fieldset className="stepper">
      <legend>Гості</legend>
      <div className="stepper-controls">
        <button
          type="button"
          aria-label="Менше гостей"
          aria-disabled={value === MIN}
          onClick={() => onChange(Math.max(MIN, value - 1))}
        >
          −
        </button>
        <output>{value}</output>
        <button
          type="button"
          aria-label="Більше гостей"
          aria-disabled={value === MAX}
          onClick={() => onChange(Math.min(MAX, value + 1))}
        >
          +
        </button>
      </div>
      <input type="hidden" name="guests" value={value} />
    </fieldset>
  )
}
