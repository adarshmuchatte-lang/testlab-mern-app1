import jwt from 'jsonwebtoken';
export const makeToken = user => jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, { expiresIn: '7d' });
export const publicUser = user => ({ id: user._id, name: user.name, email: user.email, role: user.role });
