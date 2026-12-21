import { ValidationError, type Payload, type RequiredDataFromCollectionSlug } from 'payload'

/**
 * Saves a booking. When two people claim the same place at the same moment the database lets one
 * through; the other tries the next place until the window really is full (an error on `window`).
 */
export async function createBooking(payload: Payload, data: RequiredDataFromCollectionSlug<'bookings'>) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await payload.create({ collection: 'bookings', data })
    } catch (err) {
      const collided = err instanceof ValidationError && err.data.errors.some((e) => e.path === 'slotKey')
      if (!collided || attempt === 20) throw err
    }
  }
}
