const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');

const app = express();
app.use(express.json());
app.use(cookieParser());

const JWT_SECRET = process.env.JWT_SECRET || 'replace-with-strong-secret-key';

// Mock database lookup (replace with your actual database query, e.g., MongoDB/PostgreSQL)
const mockUsers = [
  {
    id: 1,
    email: 'user@example.com',
    // Pre-hashed version of "Password123!" generated via bcrypt.hash()
    passwordHash: '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW' 
  }
];

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  // 1. Find user in database
  const user = mockUsers.find((u) => u.email === email);
  if (!user) {
    // Use a generic message so attackers cannot guess valid emails
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  // 2. Compare submitted password with stored hash
  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  // 3. Generate a signed JWT token
  const token = jwt.sign(
    { userId: user.id, email: user.email },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  // 4. Send token in an HttpOnly cookie (protects against XSS attacks)
  res.cookie('auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production', // True on HTTPS
    sameSite: 'strict',
    maxAge: 3600000 // 1 hour
  });

  res.status(200).json({ message: 'Login successful' });
});

app.listen(3000, () => console.log('Server running on port 3000'));
