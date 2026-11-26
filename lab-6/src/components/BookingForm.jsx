import { zodResolver } from '@hookform/resolvers/zod'
import { startTransition, useActionState } from 'react'
import { Controller, useForm, useWatch } from 'react-hook-form'
import { sendBooking } from '../api.js'
import { bookingSchema } from '../bookingSchema.js'
import GuestsStepper from './GuestsStepper.jsx'

const defaultValues = {
  name: '',
  phone: '',
  date: '',
  time: '',
  guests: 2,
  comment: '',
}

function fieldErrorProps(name, error) {
  return {
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${name}-error` : undefined,
  }
}

export default function BookingForm() {
  const {
    register,
    control,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors },
  } = useForm({
    defaultValues,
    resolver: zodResolver(bookingSchema),
    mode: 'onTouched',
  })
  const comment = useWatch({ control, name: 'comment' })
  const [result, dispatch, isPending] = useActionState(bookTable, null)

  async function bookTable(previousResult, booking) {
    if (booking === null) return null

    const response = await sendBooking(booking)
    if (response.ok) startTransition(() => reset())
    return response
  }

  function onValid(data) {
    if (!isPending) startTransition(() => dispatch(data))
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
      event.preventDefault()
      if (!isPending) event.currentTarget.requestSubmit()
    }
  }

  function handleReset(event) {
    event.preventDefault()
    if (isPending) return

    reset()
    startTransition(() => dispatch(null))
    requestAnimationFrame(() => setFocus('name'))
  }

  return (
    <form
      className="booking-form"
      noValidate
      aria-busy={isPending}
      onSubmit={handleSubmit(onValid)}
      onKeyDown={handleKeyDown}
      onReset={handleReset}
    >
      <div className="field">
        <label>
          Ім'я
          <input
            autoComplete="name"
            {...register('name')}
            {...fieldErrorProps('name', errors.name)}
          />
        </label>
        <p id="name-error" className="field-error">
          {errors.name?.message}
        </p>
      </div>
      <div className="field">
        <label>
          Телефон
          <input
            type="tel"
            autoComplete="tel"
            placeholder="+380671234567"
            {...register('phone')}
            {...fieldErrorProps('phone', errors.phone)}
          />
        </label>
        <p id="phone-error" className="field-error">
          {errors.phone?.message}
        </p>
      </div>
      <div className="row">
        <div className="field">
          <label>
            Дата
            <input
              type="date"
              {...register('date', { deps: 'time' })}
              {...fieldErrorProps('date', errors.date)}
            />
          </label>
          <p id="date-error" className="field-error">
            {errors.date?.message}
          </p>
        </div>
        <div className="field">
          <label>
            Час
            <input
              type="time"
              {...register('time')}
              {...fieldErrorProps('time', errors.time)}
            />
          </label>
          <p id="time-error" className="field-error">
            {errors.time?.message}
          </p>
        </div>
      </div>
      <div className="field">
        <Controller
          control={control}
          name="guests"
          render={({ field }) => (
            <GuestsStepper
              value={field.value}
              onChange={field.onChange}
              {...fieldErrorProps('guests', errors.guests)}
            />
          )}
        />
        <p id="guests-error" className="field-error">
          {errors.guests?.message}
        </p>
      </div>
      <div className="field">
        <label>
          Коментар
          <textarea
            maxLength={200}
            {...register('comment')}
            aria-invalid={Boolean(errors.comment)}
            aria-describedby={
              errors.comment
                ? 'comment-counter comment-error'
                : 'comment-counter'
            }
          />
        </label>
        <p id="comment-counter" className="counter">
          {comment.length} / 200
        </p>
        <p id="comment-error" className="field-error">
          {errors.comment?.message}
        </p>
      </div>
      <div className="actions">
        <button type="submit" aria-disabled={isPending}>
          {isPending ? 'Надсилаємо…' : 'Забронювати'}
        </button>
        <button type="reset" aria-disabled={isPending}>
          Очистити
        </button>
      </div>
      <p
        role="status"
        className={result?.ok === false ? 'status error' : 'status'}
      >
        {result?.message}
      </p>
    </form>
  )
}
