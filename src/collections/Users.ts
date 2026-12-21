import type { CollectionConfig } from 'payload'
import { isAdmin, isAdminField, isStaff } from './access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Team member', plural: 'Team members' },
  // Sessions are stored in the database, which Vercel's servers don't share, so they're off there.
  auth: { maxLoginAttempts: 6, lockTime: 10 * 60 * 1000, useSessions: !process.env.VERCEL },
  admin: { group: 'Access', useAsTitle: 'name', defaultColumns: ['name', 'email', 'role'] },
  access: {
    read: isStaff,
    create: isAdmin,
    delete: isAdmin,
    update: ({ req, id }) => req.user?.role === 'admin' || (Boolean(req.user) && req.user?.id === id),
  },
  hooks: {
    beforeChange: [
      async ({ req, operation, data }) => {
        // The very first account has to be able to manage the others.
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', req })
          if (totalDocs === 0) data.role = 'admin'
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'role', type: 'select', required: true, defaultValue: 'staff', saveToJWT: true,
      options: [
        { label: 'Admin: everything, including settings and team', value: 'admin' },
        { label: 'Staff: bookings, quotes, messages and content', value: 'staff' },
      ],
      access: { create: isAdminField, update: isAdminField },
    },
  ],
}
