const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  // Token is sent in the request header like:
  // Authorization: Bearer <token>
  const authHeader = req.headers['authorization'];

  // Check if header exists
  if (!authHeader) {
    return res.status(401).json({ message: '❌ Access denied. No token provided.' });
  }

  // Extract the token — it comes as "Bearer tokenvalue"
  // So we split by space and take the second part
  const token = authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: '❌ Access denied. Token missing.' });
  }

  try {
    // .verify() checks if the token is valid and not expired
    // It uses our JWT_SECRET to verify
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the decoded user info to the request
    // So the next route can use req.user
    req.user = decoded;

    // next() means "go ahead to the actual route"
    next();

  } catch (error) {
    res.status(403).json({ message: '❌ Invalid or expired token.' });
  }
};

module.exports = verifyToken;