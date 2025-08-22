import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verify } from "jsonwebtoken";

// Mock orders data - in a real app, this would come from a database
const mockOrders = [
  {
    id: "1",
    userId: "1",
    items: [
      {
        productId: "1",
        name: "Women's Ethnic Dress",
        price: 2500,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop"
      },
      {
        productId: "3",
        name: "Kids Casual Wear",
        price: 800,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=500&fit=crop"
      }
    ],
    shippingAddress: {
      fullName: "John Doe",
      phone: "+91 9876543210",
      email: "john@example.com",
      address: "123 Main Street",
      city: "Mumbai",
      state: "Maharashtra",
      zipCode: "400001",
      country: "India"
    },
    paymentMethod: "razorpay",
    paymentStatus: "completed",
    orderStatus: "delivered",
    subtotal: 5800,
    shipping: 0,
    tax: 580,
    total: 6380,
    discountCode: "WELCOME10",
    discountAmount: 580,
    createdAt: "2024-01-01T00:00:00.000Z",
    updatedAt: "2024-01-01T00:00:00.000Z"
  },
  {
    id: "2",
    userId: "1",
    items: [
      {
        productId: "2",
        name: "Men's Formal Shirt",
        price: 1200,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop"
      }
    ],
    shippingAddress: {
      fullName: "John Doe",
      phone: "+91 9876543210",
      email: "john@example.com",
      address: "123 Main Street",
      city: "Mumbai",
      state: "Maharashtra",
      zipCode: "400001",
      country: "India"
    },
    paymentMethod: "cod",
    paymentStatus: "pending",
    orderStatus: "processing",
    subtotal: 1200,
    shipping: 100,
    tax: 120,
    total: 1420,
    createdAt: "2024-01-02T00:00:00.000Z",
    updatedAt: "2024-01-02T00:00:00.000Z"
  }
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

    const { searchParams } = new URL(req.url);
    const orderId = searchParams.get('id');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    if (orderId) {
      // Get specific order
      const order = mockOrders.find(o => o.id === orderId && o.userId === userId);
      
      if (!order) {
        return NextResponse.json(
          { ok: false, error: 'Order not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({
        ok: true,
        order
      });
    } else {
      // Get user's orders with pagination
      const userOrders = mockOrders.filter(o => o.userId === userId);
      
      // Sort by creation date (newest first)
      userOrders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      // Pagination
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedOrders = userOrders.slice(startIndex, endIndex);

      const totalOrders = userOrders.length;
      const totalPages = Math.ceil(totalOrders / limit);

      return NextResponse.json({
        ok: true,
        orders: paginatedOrders,
        pagination: {
          currentPage: page,
          totalPages,
          totalOrders,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1
        }
      });
    }
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to fetch orders' },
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
    const { items, shippingAddress, paymentMethod, discountCode } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { ok: false, error: 'Order items are required' },
        { status: 400 }
      );
    }

    if (!shippingAddress) {
      return NextResponse.json(
        { ok: false, error: 'Shipping address is required' },
        { status: 400 }
      );
    }

    if (!paymentMethod) {
      return NextResponse.json(
        { ok: false, error: 'Payment method is required' },
        { status: 400 }
      );
    }

    // Calculate order totals
    const subtotal = items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 1000 ? 0 : 100; // Free shipping over ₹1000
    const tax = Math.round(subtotal * 0.1); // 10% tax
    const discountAmount = discountCode === 'WELCOME10' ? Math.round(subtotal * 0.1) : 0;
    const total = subtotal + shipping + tax - discountAmount;

    // Create new order
    const newOrder = {
      id: (mockOrders.length + 1).toString(),
      userId,
      items: items.map((item: any) => ({
        productId: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        image: item.image
      })),
      shippingAddress,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'completed',
      orderStatus: 'pending',
      subtotal,
      shipping,
      tax,
      total,
      discountCode: discountCode || null,
      discountAmount,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // In a real app, you would save this to your database
    // mockOrders.push(newOrder);

    // Clear user's cart after successful order
    // This would typically be done by calling the cart API

    return NextResponse.json({
      ok: true,
      order: newOrder,
      message: 'Order placed successfully'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to create order' },
      { status: 500 }
    );
  }
}

// Additional endpoint for placing order from cart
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
    const { shippingAddress, paymentMethod } = body;

    if (!shippingAddress) {
      return NextResponse.json(
        { ok: false, error: 'Shipping address is required' },
        { status: 400 }
      );
    }

    if (!paymentMethod) {
      return NextResponse.json(
        { ok: false, error: 'Payment method is required' },
        { status: 400 }
      );
    }

    // In a real app, you would fetch the user's cart here
    // For now, we'll use mock cart data
    const mockCart = {
      items: [
        {
          productId: "1",
          name: "Women's Ethnic Dress",
          price: 2500,
          quantity: 2,
          image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop"
        }
      ],
      total: 5000
    };

    if (!mockCart.items || mockCart.items.length === 0) {
      return NextResponse.json(
        { ok: false, error: 'Cart is empty' },
        { status: 400 }
      );
    }

    // Calculate order totals
    const subtotal = mockCart.total;
    const shipping = subtotal > 1000 ? 0 : 100;
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + shipping + tax;

    // Create new order from cart
    const newOrder = {
      id: (mockOrders.length + 1).toString(),
      userId,
      items: mockCart.items,
      shippingAddress,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'completed',
      orderStatus: 'pending',
      subtotal,
      shipping,
      tax,
      total,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    // In a real app, you would save this to your database
    // mockOrders.push(newOrder);

    // Clear user's cart after successful order
    // This would typically be done by calling the cart API

    return NextResponse.json({
      ok: true,
      order: newOrder,
      message: 'Order placed successfully from cart'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating order from cart:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to create order from cart' },
      { status: 500 }
    );
  }
}
