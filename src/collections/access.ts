import type { Access, FieldAccess } from 'payload'

export const isStaff: Access = ({ req }) => Boolean(req.user)
export const isAdmin: Access = ({ req }) => req.user?.role === 'admin'
export const isAdminField: FieldAccess = ({ req }) => req.user?.role === 'admin'

/** Visitors see live entries only; signed-in staff see everything. */
export const liveOrStaff: Access = ({ req }) => (req.user ? true : { active: { equals: true } })
