import jwt from 'jsonwebtoken'

// Is function mein JWT access token generate hota hai.
const signAccessToken = (user, role = user.role) =>
  jwt.sign(
    {
      role,
      ...(user.workerId ? { workerId: user.workerId } : {}),
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
      algorithm: 'HS256',
      subject: String(user._id),
      expiresIn: '15m',
    }
  )

// Is function mein access token verify hota hai.
const verifyAccessToken = (token) =>
  jwt.verify(
    token,
    process.env.ACCESS_TOKEN_SECRET,
    { algorithms: ['HS256'] }
  )

export {
  signAccessToken,
  verifyAccessToken,
}
