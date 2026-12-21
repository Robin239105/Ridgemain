import { revalidatePath } from 'next/cache'
import type { CollectionConfig, GlobalConfig } from 'payload'

/** Public pages are static, so any content edit refreshes them. Seeding runs outside Next and skips this. */
function refresh(context: Record<string, unknown>) {
  if (!context.skipRevalidate) revalidatePath('/', 'layout')
}

export const refreshSite: CollectionConfig['hooks'] = {
  afterChange: [({ context }) => refresh(context)],
  afterDelete: [({ context }) => refresh(context)],
}
export const refreshSiteGlobal: GlobalConfig['hooks'] = {
  afterChange: [({ context }) => refresh(context)],
}
