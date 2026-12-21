type Option = { label: string; value: string } | string

/** Coloured status label, shared by the admin lists and the dashboard. */
export function Status({ value, label }: { value: string; label: string }) {
  return <span className={`rm-status rm-status--${value}`}>{label}</span>
}

export function StatusCell({ cellData, field }: { cellData?: string; field: { options?: Option[] } }) {
  if (!cellData) return null
  const option = field.options?.find((o) => typeof o === 'object' && o.value === cellData)
  return <Status value={cellData} label={typeof option === 'object' ? String(option.label) : cellData} />
}
