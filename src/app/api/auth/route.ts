import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { sign, verify } from "jsonwebtoken";

// Mock users data - in a real app, this would come from a database
const mockUsers = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    password: "$2b$10$example_hash", // In real app, this would be bcrypt hash
    role: "user",
    createdAt: "2024-01-01T00:00:00.000Z"
  },
  {
    id: "2",
    name: "Admin User",
    email: "admin@example.com",
    password: "$2b$10$example_hash",
    role: "admin",
    createdAt: "2024-01-01T00:00:00.000Z"
  }
];

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Helper function to generate JWT token
function generateToken(userId: string, role: string) {
  return sign(
    { userId, role },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// Helper function to verify JWT token
function verifyToken(token: string) {
  try {
    return verify(token, JWT_SECRET) as { userId: string; role: string };
  } catch (error) {
    return null;
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { action, ...data } = body;

    switch (action) {
      case 'login':
        return await handleLogin(data);
      case 'register':
        return await handleRegister(data);
      case 'logout':
        return await handleLogout();
      default:
        return NextResponse.json(
          { ok: false, error: 'Invalid action' },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json(
      { ok: false, error: 'Authentication failed' },
      { status: 500 }
    );
  }
}

async function handleLogin(data: { email: string; password: string }) {
  const { email, password } = data;

  if (!email || !password) {
    return NextResponse.json(
      { ok: false, error: 'Email and password are required' },
      { status: 400 }
    );
  }

  // Find user by email
  const user = mockUsers.find(u => u.email === email);
  
  if (!user) {
    return NextResponse.json(
      { ok: false, error: 'Invalid credentials' },
      { status: 401 }
    );
  }

  // In a real app, you would verify the password hash
  // For demo purposes, we'll accept any password
  if (password !== 'password') {
    return NextResponse.json(
      { ok: false, error: 'Invalid credentials' },
      { status: 401 }
    );
  }

  // Generate JWT token
  const token = generateToken(user.id, user.role);

  // Set HTTP-only cookie
  const cookieStore = await cookies();
  cookieStore.set('jwt_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 // 7 days
  });

  // Return user data (without password)
  const { password: _, ...userWithoutPassword } = user;

  return NextResponse.json({
    ok: true,
    user: userWithoutPassword,
    token
  });
}

async function handleRegister(data: { name: string; email: string; password: string }) {
  const { name, email, password } = data;

  if (!name || !email || !password) {
    return NextResponse.json(
      { ok: false, error: 'Name, email and password are required' },
      { status: 400 }
    );
  }

  // Check if user already exists
  const existingUser = mockUsers.find(u => u.email === email);
  if (existingUser) {
    return NextResponse.json(
      { ok: false, error: 'User already exists' },
      { status: 409 }
    );
  }

  // Create new user (in a real app, this would save to database)
  const newUser = {
    id: (mockUsers.length + 1).toString(),
    name,
    email,
    password: '$2b$10$example_hash', // In real app, this would be bcrypt hash
    role: 'user',
    createdAt: new Date().toISOString()
  };

  // In a real app, you would save this to your database
  // mockUsers.push(newUser);

  // Generate JWT token
  const token = generateToken(newUser.id, newUser.role);

  // Set HTTP-only cookie
  const cookieStore = await cookies();
  cookieStore.set('jwt_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 // 7 days
  });

  // Return user data (without password)
  const { password: _, ...userWithoutPassword } = newUser;

  return NextResponse.json({
    ok: true,
    user: userWithoutPassword,
    token
  }, { status: 201 });
}

async function handleLogout() {
  // Clear the JWT cookie
  const cookieStore = await cookies();
  cookieStore.delete('jwt_token');

  return NextResponse.json({
    ok: true,
    message: 'Logged out successfully'
  });
}

export async function GET(req: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('jwt_token')?.value;

    if (!token) {
      return NextResponse.json(
        { ok: false, error: 'No token provided' },
        { status: 401 }
      );
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json(
        { ok: false, error: 'Invalid token' },
        { status: 401 }
      );
    }

    // Find user by ID
    const user = mockUsers.find(u => u.id === decoded.userId);
    if (!user) {
      return NextResponse.json(
        { ok: false, error: 'User not found' },
        { status: 404 }
      );
    }

    // Return user data (without password)
    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json({
      ok: true,
      user: userWithoutPassword
    });
  } catch (error) {
    console.error('Error verifying token:', error);
    return NextResponse.json(
      { ok: false, error: 'Token verification failed' },
      { status: 500 }
    );
  }
}
