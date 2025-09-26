import { createBrowserRouter, RouterProvider, Outlet, Navigate } from "react-router";
import Navbar from "./Components/Pages/Navbar";
import HomePage from "./Components/Pages/BlueShop";
import Login from "./Components/Auth/Login";
import SignUp from "./Components/Auth/SignUp";
import Shop from "./Components/Pages/Shop";
import Account from "./Components/Pages/Account";
import Wishlist from "./Components/Pages/WishList";
import Cart from "./Components/Pages/Cart";
import ProductDetails from "./Components/Pages/ProductDetails";
import About from "./Components/Pages/About";
import AdminDashboard from "./Components/Pages/AdminDashboard";
import 'material-icons/iconfont/material-icons.css';


import { AppProvider } from "./Contexts/AppContext";
import { ThemeProvider } from "./Contexts/ThemeContext";
import { AuthProvider, useAuth } from "./Contexts/AuthContext";
import NotFound from "./Components/Pages/NotFoundPage";


function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}


function AdminRoute({ children }) {
  const { isAuthenticated, user } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }
  
  return children;
}


function PublicRoute({ children }) {
  const { isAuthenticated } = useAuth();
  
  return !isAuthenticated ? children : <Navigate to="/" replace />;
}


function MainLayout() {
  return (
    <div>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      // Public routes
      { path: "/", element: <HomePage /> },
      { path: "/shop", element: <Shop /> },
      { path: "/product/:id", element: <ProductDetails /> },
      { path: "/about", element: <About /> },
      { path: "/*", element: <NotFound /> },

      

      { 
        path: "/login", 
        element: (
          <PublicRoute>
            <Login />
          </PublicRoute>
        ) 
      },
      { 
        path: "/signup", 
        element: (
          <PublicRoute>
            <SignUp />
          </PublicRoute>
        ) 
      },
      

      { 
        path: "/account", 
        element: (
          <ProtectedRoute>
            <Account />
          </ProtectedRoute>
        ) 
      },
      { 
        path: "/wishlist", 
        element: (
          <ProtectedRoute>
            <Wishlist />
          </ProtectedRoute>
        ) 
      },
      { 
        path: "/cart", 
        element: (
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        ) 
      },
      
      // Admin-only routes
      { 
        path: "/admin", 
        element: (
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        ) 
      },
    ],
  },
]);

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppProvider>
          <RouterProvider router={router} />
        </AppProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;