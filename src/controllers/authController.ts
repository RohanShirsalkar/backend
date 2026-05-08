import { Request, Response, NextFunction } from 'express';
import jwt, { SignOptions } from 'jsonwebtoken';
import User from '../models/User';

const generateToken = (id: string) => {
  const options: SignOptions = {
    // Cast to 'any' to bypass the exactOptionalPropertyTypes strictness
    expiresIn: (process.env.JWT_EXPIRES_IN || '7d') as any,
  };

  return jwt.sign({ id }, process.env.JWT_SECRET as string, options);
};

export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { loginId, password } = req.body;

    const user = await User.findOne({ loginId }).select('+password');

    if (user && (await user.matchPassword(password))) {
      res.json({
        success: true,
        data: {
          token: generateToken(user.id),
          user: {
            id: user._id,
            name: user.name,
            loginId: user.loginId,
            role: user.role
          }
        }
      });
    } else {
      res.status(401);
      throw new Error('Invalid Login ID or Password');
    }
  } catch (error) {
    next(error);
  }
};  