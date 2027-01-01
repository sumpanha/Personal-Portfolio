import { handleComments } from '../server/lib/handlers.js'

export default async function handler(req, res) {
  return handleComments(req, res)
}
