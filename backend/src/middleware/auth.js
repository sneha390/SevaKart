import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ message: 'No token provided' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

export default authMiddleware;














// const jwt = require('jsonwebtoken');
// const User = require('../models/user.model');
// const ErrorHandler = require('../utils/errorHandler');

// // Check if user is authenticated
// exports.isAuthenticatedUser = async (req, res, next) => {
//     try {
//         const authHeader = req.headers.authorization;

//         if (!authHeader || !authHeader.startsWith('Bearer ')) {
//             return next(new ErrorHandler('Login first to access this resource', 401));
//         }

//         const token = authHeader.split(' ')[1];

//         if (!token) {
//             return next(new ErrorHandler('Login first to access this resource', 401));
//         }

//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         req.user = await User.findById(decoded.id);
//         next();
//     } catch (error) {
//         return next(new ErrorHandler('Invalid Token', 401));
//     }
// };

// // Handling users roles
// exports.authorizeRoles = (...roles) => {
//     return (req, res, next) => {
//         if (!roles.includes(req.user.role)) {
//             return next(new ErrorHandler(`Role (${req.user.role}) is not allowed to access this resource`, 403));
//         }
//         next();
//     };
// }; 