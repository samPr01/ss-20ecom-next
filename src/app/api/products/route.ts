import { NextResponse } from "next/server";

// Mock products data - in a real app, this would come from a database
const mockProducts = [
  {
    id: 1,
    name: "Women's Ethnic Dress",
    description: "Beautiful traditional ethnic dress for women",
    price: 2500,
    image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop",
    category: "Women Ethnic",
    rating: 4.5,
    discount: 10,
    originalPrice: 2800,
    reviews: 128,
    stock: 50
  },
  {
    id: 2,
    name: "Men's Formal Shirt",
    description: "Elegant formal shirt for professional men",
    price: 1200,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
    category: "Men",
    rating: 4.3,
    discount: 0,
    originalPrice: 1200,
    reviews: 89,
    stock: 75
  },
  {
    id: 3,
    name: "Kids Casual Wear",
    description: "Comfortable and stylish clothing for kids",
    price: 800,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=500&fit=crop",
    category: "Kids",
    rating: 4.7,
    discount: 15,
    originalPrice: 950,
    reviews: 156,
    stock: 30
  },
  {
    id: 4,
    name: "Home Kitchen Utensils",
    description: "Essential kitchen tools for your home",
    price: 1500,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=500&fit=crop",
    category: "Home & Kitchen",
    rating: 4.2,
    discount: 5,
    originalPrice: 1580,
    reviews: 67,
    stock: 45
  },
  {
    id: 5,
    name: "Beauty Skincare Set",
    description: "Complete skincare routine for healthy skin",
    price: 1800,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=500&fit=crop",
    category: "Beauty & Health",
    rating: 4.6,
    discount: 20,
    originalPrice: 2250,
    reviews: 234,
    stock: 25
  },
  {
    id: 6,
    name: "Electronics Smartphone",
    description: "Latest smartphone with advanced features",
    price: 25000,
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=500&fit=crop",
    category: "Electronics",
    rating: 4.4,
    discount: 8,
    originalPrice: 27200,
    reviews: 445,
    stock: 15
  },
  {
    id: 7,
    name: "Jewellery Necklace",
    description: "Elegant necklace for special occasions",
    price: 3500,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop",
    category: "Jewellery & Accessories",
    rating: 4.8,
    discount: 0,
    originalPrice: 3500,
    reviews: 189,
    stock: 20
  },
  {
    id: 8,
    name: "Bags & Footwear Set",
    description: "Stylish bag and matching footwear",
    price: 2200,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=500&fit=crop",
    category: "Bags & Footwear",
    rating: 4.1,
    discount: 12,
    originalPrice: 2500,
    reviews: 78,
    stock: 35
  }
];

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const sortBy = searchParams.get('sortBy') || 'name';
    const sortOrder = searchParams.get('sortOrder') || 'asc';

    let filteredProducts = [...mockProducts];

    // Filter by category
    if (category && category !== 'all') {
      filteredProducts = filteredProducts.filter(product => 
        product.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Filter by search term
    if (search) {
      filteredProducts = filteredProducts.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Sort products
    filteredProducts.sort((a, b) => {
      let aValue = a[sortBy as keyof typeof a];
      let bValue = b[sortBy as keyof typeof b];
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (sortOrder === 'desc') {
        return aValue < bValue ? 1 : -1;
      }
      return aValue > bValue ? 1 : -1;
    });

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    const totalProducts = filteredProducts.length;
    const totalPages = Math.ceil(totalProducts / limit);

    return NextResponse.json({
      ok: true,
      products: paginatedProducts,
      pagination: {
        currentPage: page,
        totalPages,
        totalProducts,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Validate required fields
    if (!body.name || !body.price || !body.category) {
      return NextResponse.json(
        { ok: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create new product (in a real app, this would save to database)
    const newProduct = {
      id: mockProducts.length + 1,
      name: body.name,
      description: body.description || '',
      price: parseFloat(body.price),
      image: body.image || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=500&fit=crop',
      category: body.category,
      rating: 0,
      discount: body.discount || 0,
      originalPrice: parseFloat(body.price),
      reviews: 0,
      stock: body.stock || 0,
      createdAt: new Date().toISOString()
    };

    // In a real app, you would save this to your database
    // mockProducts.push(newProduct);

    return NextResponse.json({
      ok: true,
      product: newProduct,
      message: 'Product created successfully'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { ok: false, error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
