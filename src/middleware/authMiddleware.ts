import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User';

// 1. Tell TypeScript to add 'user' to the Express Request interface
declare global {
  namespace Express {
    interface Request {
      user?: IUser | null;
    }
  }
}

// 2. Extend the built-in JwtPayload to include your custom 'id' property
interface DecodedToken extends jwt.JwtPayload {
  id: string;
}

export const protect = async (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer')) {
    try {
      // 3. Declare token as a const here so TypeScript guarantees it is a string
      const token = authHeader.split(' ')[1];

      if (!token) {
        res.status(401);
        return next(new Error('Not authorized, no token'));
      }
      
      // 4. Use double casting (as unknown as DecodedToken) to bypass the overlap error
      const decoded = jwt.verify(
        token, 
        process.env.JWT_SECRET || '' // Added fallback to ensure secret is a string
      ) as unknown as DecodedToken;

      req.user = await User.findById(decoded.id).select('-password');
      
      if (!req.user) {
        res.status(401);
        throw new Error('User not found');
      }
      
      return next();
    } catch (error) {
      res.status(401);
      return next(new Error('Not authorized, token failed'));
    }
  } else {
    res.status(401);
    return next(new Error('Not authorized, no token'));
  }
};

export const adminOnly = (req: Request, res: Response, next: NextFunction) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  } else {
    res.status(403);
    return next(new Error('Not authorized as an admin'));
  }
};