import { handleContact } from '../server/lib/handlers.js'

export default async function handler(req, res) {
  return handleContact(req, res)
}
