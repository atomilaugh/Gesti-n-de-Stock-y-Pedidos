const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'secret';

const generate = (payload, expiresIn = '8h') => {
  return jwt.sign(payload, SECRET, { expiresIn });
};

const verify = (token) => {
  return jwt.verify(token, SECRET);
};

module.exports = { generate, verify };
