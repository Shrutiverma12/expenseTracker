import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    console.log('<<<<<<<<<<<<<<<<<<<', authHeader);

    const token = authHeader?.split(' ')[1];
    if (!token) {
      return res.status(401).json({
        message: 'Token required',
      });
    }

    const decoded = jwt.verify(token, 'Expense');
    req.user = decoded;
    console.log('Middleware user ID:', req.user.id);

    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token',
    });
  }
};
