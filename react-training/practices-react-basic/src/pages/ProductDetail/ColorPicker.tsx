import { useId } from 'react'
import { PRODUCT_DETAIL_TEXT } from '@/constants/product/productDetail'
import { cn } from '@/utils/app/cn'
import {
  PICKER_FIELDSET,
  PICKER_LEGEND,
  PICKER_OPTION_FOCUS,
  PICKER_OPTION_HOVER,
  SWATCH_COLOR_CLASSES,
} from './pickerClasses'

interface ColorPickerProps {
  colors: string[]
  value: string | null
  onChange: (color: string) => void
  errorId?: string
}

interface SwatchProps {
  color: string
  isSelected: boolean
}

const SWATCH_SHAPE = 'flex size-4 shrink-0 items-center justify-center rounded-full'
const RING_SHAPE = 'border-thin border-medium'

function KnownSwatch({ color, isSelected }: SwatchProps): JSX.Element {
  const colorClass = SWATCH_COLOR_CLASSES[color]
  if (isSelected) {
    return (
      <span className={cn(SWATCH_SHAPE, RING_SHAPE, 'bg-white')}>
        <span className={cn('size-2 rounded-full', colorClass)} />
      </span>
    )
  }
  return <span className={cn(SWATCH_SHAPE, colorClass)} />
}

function UnknownSwatch({ color, isSelected }: SwatchProps): JSX.Element {
  return (
    <span className="flex items-center gap-2">
      <span className={cn(SWATCH_SHAPE, RING_SHAPE, isSelected ? 'bg-white' : 'bg-light')}>
        {isSelected && <span className="size-2 rounded-full bg-medium-dark" />}
      </span>
      <span
        aria-hidden="true"
        className={cn('font-body text-sm leading-normal text-dark', isSelected && 'font-bold')}
      >
        {color}
      </span>
    </span>
  )
}

function isKnownColor(color: string): boolean {
  return Object.prototype.hasOwnProperty.call(SWATCH_COLOR_CLASSES, color)
}

export function ColorPicker({
  colors,
  value,
  onChange,
  errorId,
}: ColorPickerProps): JSX.Element | null {
  const name = useId()
  if (colors.length === 0) return null

  return (
    <fieldset className={PICKER_FIELDSET} aria-describedby={errorId}>
      <legend className={PICKER_LEGEND}>{PRODUCT_DETAIL_TEXT.color}</legend>
      <div
        className={cn(
          'flex flex-wrap items-center gap-2.5',
          errorId !== undefined && '-m-1 w-fit p-1 ring-1 ring-error'
        )}
      >
        {colors.map((color) => {
          const isSelected = color === value
          const Swatch = isKnownColor(color) ? KnownSwatch : UnknownSwatch
          return (
            <label key={color} className="flex cursor-pointer">
              <input
                type="radio"
                name={name}
                value={color}
                checked={isSelected}
                onChange={() => onChange(color)}
                aria-label={color}
                className="peer sr-only"
              />
              <span className={cn('rounded-full', PICKER_OPTION_FOCUS, PICKER_OPTION_HOVER)}>
                <Swatch color={color} isSelected={isSelected} />
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
