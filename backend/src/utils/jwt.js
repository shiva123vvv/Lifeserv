const jwt = require('jsonwebtoken');

const createSendToken = (user, statusCode, res) => {
  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRE || '7d'
    }
  );
  
  if (process.env.NODE_ENV === 'production') {
    res.cookie('jwt', token, {
      expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      httpOnly: true,
      secure: true,
      sameSite: 'strict'
    });
  } else {
    res.cookie('jwt', token, {
      expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      httpOnly: true,
      secure: false,
      sameSite: 'lax'
    });
  }
  
  res.status(statusCode).json({
    success: true,
    token
  });
};

module.exports = createSendToken;