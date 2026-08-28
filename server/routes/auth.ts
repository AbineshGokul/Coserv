import { Router, Request, Response } from 'express';
import { db } from '../db/database.js';
import { User } from '../db/types.js';

export const authRouter = Router();

// Login
authRouter.post('/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  const user = db.findUserByEmail(email);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials or user not found' });
  }

  // Demo check: accept Demo@123 or whatever is in user.passwordHash
  if (password && password !== 'Demo@123' && user.passwordHash !== password) {
    return res.status(401).json({ error: 'Invalid password' });
  }

  // Find linked customer or worker profile
  const customer = db.getCustomerByUserId(user.id);
  const worker = db.getWorkerById(user.id);

  // Return session payload
  res.json({
    token: `jwt-token-${user.id}-${Date.now()}`,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      preferredLanguage: user.preferredLanguage,
      avatarUrl: user.avatarUrl,
      customerId: customer?.id,
      workerId: worker?.id
    }
  });
});

// Register
authRouter.post('/register', (req: Request, res: Response) => {
  const { name, email, phone, password, role = 'customer', preferredLanguage = 'en' } = req.body;
  if (!name || !email || !phone) {
    return res.status(400).json({ error: 'Name, email, and phone are required' });
  }

  const existing = db.findUserByEmail(email);
  if (existing) {
    return res.status(409).json({ error: 'Account with this email already exists' });
  }

  const newUser: User = {
    id: `usr-${Date.now()}`,
    name,
    email,
    phone,
    passwordHash: password || 'Demo@123',
    role: role as any,
    preferredLanguage,
    isActive: true,
    createdAt: new Date().toISOString()
  };

  db.createUser(newUser);

  res.status(201).json({
    token: `jwt-token-${newUser.id}-${Date.now()}`,
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      role: newUser.role,
      preferredLanguage: newUser.preferredLanguage
    }
  });
});

// Switch role dynamically for hackathon evaluation
authRouter.post('/switch-demo-role', (req: Request, res: Response) => {
  const { role } = req.body;
  let targetEmail = 'customer@coserve.demo';

  if (role === 'worker') targetEmail = 'worker@coserve.demo';
  else if (role === 'cooperative_admin') targetEmail = 'cooperative@coserve.demo';
  else if (role === 'apartment_admin') targetEmail = 'apartment@coserve.demo';
  else if (role === 'platform_admin') targetEmail = 'admin@coserve.demo';

  const user = db.findUserByEmail(targetEmail);
  if (!user) {
    return res.status(404).json({ error: 'Demo user not found' });
  }

  const customer = db.getCustomerByUserId(user.id);
  const worker = db.getWorkerById(user.id);

  res.json({
    token: `jwt-token-${user.id}-${Date.now()}`,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      preferredLanguage: user.preferredLanguage,
      customerId: customer?.id,
      workerId: worker?.id
    }
  });
});
