
import jwt from 'jsonwebtoken'

// Is function mein JWT access token generate hota hai.
const signAccessToken = (user, role = user.role) =>
  jwt.sign(
    {
      role,
      ...(user.workerId ? { workerId: user.workerId } : {}),
    },
    'its a secret3456',
    {
      algorithm: 'HS256',
      subject: String(user._id),
     expiresIn: '1d',
    }
  )

// Is function mein access token verify hota hai.
const verifyAccessToken = (token) =>
  jwt.verify(
    token,
    'its a secret3456',
    { algorithms: ['HS256'] }
  )

export {
  signAccessToken,
  verifyAccessToken,
}
