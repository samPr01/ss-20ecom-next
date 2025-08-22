import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verify } from "jsonwebtoken";

// Mock cart data - in a real app, this would come from a database
const mockCarts: Record<string, any> = {
  "1": {
    userId: "1",
    items: [
      {
        productId: "1",
        quantity: 2,
        price: 2500
      },
      {
        productId: "3",
        quantity: 1,
        price: 800
      }
    ],
    total: 5800,
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2024-01-01T00:00:00.000Z"
  }
};

// Mock products for cart operations
const mockProducts = [
  { id: "1", name: "Women's Ethnic Dress", price: 2500, image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop" },
  { id: "2", name: "Men's Formal Shirt", price: 1200, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop" },
  { id: "3", name: "Kids Casual Wear", price: 800, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=500&fit=crop" }
];

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Helper function to get user ID from JWT token
async function getUserIdFromToken() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('jwt_token')?.value;

    if (!token) {
      return null;
    }

    const decoded = verify(token, JWT_SECRET) as { userId: string; role: string };
    return decoded.userId;
  } catch (error) {
    return null;
  }
}

export async function GET(req: Request) {
  try {
    const userId = await getUserIdFromToken();
    
    if (!userId) {
      return NextResponse.json(
        { ok: false, error: 'Authentication required' },
        { status: 401 }
      );
    }

    const cart = mockCarts[userId] || {
      userId,
      items: [],
      total: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // Enrich cart items with product details
    const enrichedItems = cart.items.map((item: any) => {
      const product = mockProducts.find(p => p.id === item.productId);
      return {
        ...item,
        product: product || { id: item.productId, name: 'Product not found', price: 0, image: '' }
      };
    });

    return NextResponse.json({
      ok: true,
      cart: {
        ...cart,
        items: enrichedItems
      }
    });
  } catch (error) {
    console.error('Error fetching cart:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to fetch cart' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const userId = await getUserIdFromToken();
    
    if (!userId) {
      return NextResponse.json(
        { ok: false, error: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { productId, quantity = 1 } = body;

    if (!productId) {
      return NextResponse.json(
        { ok: false, error: 'Product ID is required' },
        { status: 400 }
      );
    }

    // Find product
    const product = mockProducts.find(p => p.id === productId);
    if (!product) {
      return NextResponse.json(
        { ok: false, error: 'Product not found' },
        { status: 404 }
      );
    }

    // Get or create cart
    let cart = mockCarts[userId];
    if (!cart) {
      cart = {
        userId,
        items: [],
        total: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
    }

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex((item: any) => item.productId === productId);
    
    if (existingItemIndex >= 0) {
      // Update quantity
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.items.push({
        productId,
        quantity,
        price: product.price
      });
    }

    // Recalculate total
    cart.total = cart.items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
    cart.updatedAt = new Date().toISOString();

    // Save cart (in a real app, this would save to database)
    mockCarts[userId] = cart;

    return NextResponse.json({
      ok: true,
      cart: {
        ...cart,
        items: cart.items.map((item: any) => ({
          ...item,
          product: mockProducts.find(p => p.id === item.productId)
        }))
      },
      message: 'Item added to cart successfully'
    });
  } catch (error) {
    console.error('Error adding to cart:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to add item to cart' },
      { status: 500 }
    );
  }
}

export async function PUT(req: Request) {
  try {
    const userId = await getUserIdFromToken();
    
    if (!userId) {
      return NextResponse.json(
        { ok: false, error: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { productId, quantity } = body;

    if (!productId || quantity === undefined) {
      return NextResponse.json(
        { ok: false, error: 'Product ID and quantity are required' },
        { status: 400 }
      );
    }

    const cart = mockCarts[userId];
    if (!cart) {
      return NextResponse.json(
        { ok: false, error: 'Cart not found' },
        { status: 404 }
      );
    }

    const itemIndex = cart.items.findIndex((item: any) => item.productId === productId);
    if (itemIndex === -1) {
      return NextResponse.json(
        { ok: false, error: 'Item not found in cart' },
        { status: 404 }
      );
    }

    if (quantity <= 0) {
      // Remove item if quantity is 0 or negative
      cart.items.splice(itemIndex, 1);
    } else {
      // Update quantity
      cart.items[itemIndex].quantity = quantity;
    }

    // Recalculate total
    cart.total = cart.items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
    cart.updatedAt = new Date().toISOString();

    // Save cart (in a real app, this would save to database)
    mockCarts[userId] = cart;

    return NextResponse.json({
      ok: true,
      cart: {
        ...cart,
        items: cart.items.map((item: any) => ({
          ...item,
          product: mockProducts.find(p => p.id === item.productId)
        }))
      },
      message: 'Cart updated successfully'
    });
  } catch (error) {
    console.error('Error updating cart:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to update cart' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const userId = await getUserIdFromToken();
    
    if (!userId) {
      return NextResponse.json(
        { ok: false, error: 'Authentication required' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const productId = searchParams.get('productId');

    if (productId) {
      // Remove specific item
      const cart = mockCarts[userId];
      if (!cart) {
        return NextResponse.json(
          { ok: false, error: 'Cart not found' },
          { status: 404 }
        );
      }

      const itemIndex = cart.items.findIndex((item: any) => item.productId === productId);
      if (itemIndex === -1) {
        return NextResponse.json(
          { ok: false, error: 'Item not found in cart' },
          { status: 404 }
        );
      }

      cart.items.splice(itemIndex, 1);
      cart.total = cart.items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
      cart.updatedAt = new Date().toISOString();

      mockCarts[userId] = cart;

      return NextResponse.json({
        ok: true,
        cart: {
          ...cart,
          items: cart.items.map((item: any) => ({
            ...item,
            product: mockProducts.find(p => p.id === item.productId)
          }))
        },
        message: 'Item removed from cart successfully'
      });
    } else {
      // Clear entire cart
      delete mockCarts[userId];

      return NextResponse.json({
        ok: true,
        cart: {
          userId,
          items: [],
          total: 0,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        message: 'Cart cleared successfully'
      });
    }
  } catch (error) {
    console.error('Error removing from cart:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to remove item from cart' },
      { status: 500 }
    );
  }
}
