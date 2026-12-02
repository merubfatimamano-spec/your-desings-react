
import { verifyAccessToken } from '../utils/tokens.js'

// Ye middleware protected route ke Bearer token ko verify karta hai.
function auth(req, res, next) {
  // Request se Bearer token read ho raha hai.
  const [scheme, token] = (req.headers.authorization || '').split(' ')

  if (scheme !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Unauthorized.' })
  }

  try {
    // Token verify karke user ki identity check hoti hai.
    const payload = verifyAccessToken(token)

    // Verified user ki information req.user mein save hoti hai.
    req.user = {
      id: payload.sub,
      role: payload.role,
      ...(payload.workerId ? { workerId: payload.workerId } : {}),
    }
    return next()
  } catch {
    return res.status(401).json({ message: 'Unauthorized.' })
  }
}

export default auth
