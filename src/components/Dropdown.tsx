'use client'
import * as Select from '@radix-ui/react-select'
import { Check, ChevronDown } from 'lucide-react'
import { useState, type ReactNode } from 'react'

export type Option = { value: string; label: string; group?: string }

type Props = {
  id: string
  options: Option[]
  /** Set to submit the choice with a form. */
  name?: string
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  icon?: ReactNode
  className?: string
  invalid?: boolean
  describedBy?: string
}

/** The site's own dropdown. Never use a native <select>: it looks different on every device. */
export function Dropdown({ id, options, name, value, onValueChange, placeholder, icon, className = 'field', invalid, describedBy }: Props) {
  // A menu opened inside the phone menu has to live in that dialog, or it would sit behind it.
  const [trigger, setTrigger] = useState<HTMLElement | null>(null)
  const groups = [...Map.groupBy(options, (o) => o.group ?? '')]

  return (
    <Select.Root name={name} value={value} onValueChange={onValueChange}>
      <Select.Trigger id={id} ref={setTrigger} aria-invalid={invalid || undefined} aria-describedby={describedBy}
        className={`group flex cursor-pointer items-center gap-2 text-left data-placeholder:text-muted ${className}`}>
        {icon}
        <span className="min-w-0 flex-1 truncate"><Select.Value placeholder={placeholder} /></span>
        <Select.Icon asChild><ChevronDown aria-hidden className="size-4 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180" /></Select.Icon>
      </Select.Trigger>
      <Select.Portal container={trigger?.closest('dialog')}>
        <Select.Content position="popper" sideOffset={6} collisionPadding={12}
          className="dropdown z-[60] max-h-[min(24rem,var(--radix-select-content-available-height))] min-w-[max(12rem,var(--radix-select-trigger-width))] max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-xl border border-line bg-white text-ink shadow-[0_20px_44px_-16px_rgb(16_35_28/0.4)]">
          <Select.Viewport className="p-1.5">
            {groups.map(([group, items]) => (
              <Select.Group key={group}>
                {group && <Select.Label className="px-3 pt-3 pb-1 text-[0.9rem] text-muted">{group}</Select.Label>}
                {items.map((o) => (
                  <Select.Item key={o.value} value={o.value}
                    className="flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2 outline-none select-none data-highlighted:bg-sky data-[state=checked]:font-semibold data-[state=checked]:text-main">
                    <Select.ItemText>{o.label}</Select.ItemText>
                    <Select.ItemIndicator><Check aria-hidden className="size-4" /></Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Group>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  )
}
