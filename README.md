# SS-20ECOM Next.js E-commerce Application

A modern, full-stack e-commerce application built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Tech Stack**: Next.js 15 with App Router, TypeScript, Tailwind CSS
- **Full E-commerce Functionality**: Product catalog, shopping cart, checkout process
- **Authentication**: JWT-based user authentication with secure HTTP-only cookies
- **Admin Dashboard**: Complete admin panel for managing products, orders, and users
- **Responsive Design**: Mobile-first responsive design with modern UI components
- **API Routes**: Internal API endpoints for all backend functionality
- **State Management**: Context-based state management for cart, auth, and orders

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS, Custom CSS Variables
- **UI Components**: Custom component library (45+ components)
- **Authentication**: JWT with HTTP-only cookies
- **State Management**: React Context API
- **Icons**: Lucide React
- **Development**: ESLint, TypeScript

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # Backend API routes
│   ├── (pages)/           # Application pages
│   ├── layout.tsx         # Root layout
│   └── providers.tsx      # Context providers
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   └── (features)/       # Feature-specific components
├── hooks/                # Custom React hooks
├── config/               # Configuration files
├── types/                # TypeScript type definitions
├── utils/                # Utility functions
└── lib/                  # Shared libraries
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ss-20ecom-next
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```
Edit `.env.local` and add your configuration values.

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔧 Environment Variables

Create a `.env.local` file in the root directory:

```env
JWT_SECRET=your-super-secret-jwt-key
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_RAZORPAY_KEY_ID=your-razorpay-key
```

## 📚 API Routes

- **Products**: `/api/products` - Product catalog management
- **Authentication**: `/api/auth` - User authentication
- **Cart**: `/api/cart` - Shopping cart operations
- **Orders**: `/api/orders` - Order management

## 🎨 Components

The project includes a comprehensive UI component library:

- **Form Components**: Button, Input, Select, Checkbox, etc.
- **Layout Components**: Card, Sheet, Dialog, Sidebar, etc.
- **Navigation**: Header, Footer, BottomNavigation, etc.
- **E-commerce**: ProductGrid, Cart, Checkout, etc.

## 🔐 Authentication

- JWT-based authentication with secure HTTP-only cookies
- User registration and login
- Admin role-based access control
- Protected API routes

## 🛒 E-commerce Features

- **Product Catalog**: Browse, search, and filter products
- **Shopping Cart**: Add, update, and remove items
- **Checkout Process**: Complete order placement
- **Order Management**: View and track orders
- **Admin Panel**: Manage products, users, and orders

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- Lucide for the beautiful icons
- shadcn/ui for component inspiration

---

Built with ❤️ using Next.js and TypeScript