import React, { createContext, useContext, useReducer, useEffect } from 'react';

const fetchProducts = async () => {
  try {
    const response = await fetch('http://localhost:3002/blue-shop-api/products');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const text = await response.text();
    console.log('Raw API response:', text);
    
    let data;
    try {
      data = JSON.parse(text);
    } catch (parseError) {
      console.error('JSON parse error:', parseError);
      console.error('Response text:', text);
      throw new Error('Invalid JSON response from API');
    }
    
    console.log('Parsed data:', data);
    
    const products = Array.isArray(data) ? data : data.products || [];
    console.log('Products array:', products);
    
    return products.map((item) => ({
      id: item.id.toString(),
      name: item.title || item.name,
      price: item.price,
      originalPrice: item.discountPercentage > 0
        ? item.price / (1 - item.discountPercentage / 100)
        : item.originalPrice,
      image: item.thumbnail || item.image,
      category: item.category,
      rating: item.rating || 0,
      reviews: Array.isArray(item.reviews)
        ? item.reviews.length
        : (item.reviews || Math.floor(Math.random() * 1000) + 100),
      description: item.description,
      features: item.tags || item.features || [],
      inStock: item.stock > 0 || item.inStock !== false,
      sale: item.discountPercentage > 0 || item.sale
    }));
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return [];
  }
};

const initialState = {
  user: null,
  isAuthenticated: false,
  isAdmin: false,
  cart: [],
  wishlist: [],
  products: [],
  loading: true,
  currentView: 'grid',
  searchQuery: '',           
  selectedCategory: 'all',
  priceRange: [0, 500],
  sortBy: 'name',
  currentPage: 1,
  itemsPerPage: 12,
  userAddresses: [],
  deliveryZones: []
};

const appReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isAdmin: action.payload.email === 'admin@blueshop.com' || action.payload.role === 'admin'
      };
    
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isAdmin: false,
        cart: [],
        wishlist: []
      };
    
    case 'UPDATE_USER':
      return {
        ...state,
        user: state.user ? { ...state.user, ...action.payload } : null
      };
    
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }]
      };
    
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload)
      };
    
    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0)
      };
    
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    
    case 'ADD_TO_WISHLIST':
      return { ...state, wishlist: [...state.wishlist, action.payload] };
    
    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        wishlist: state.wishlist.filter(item => item.id !== action.payload)
      };
    
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload }; // ✅ search reducer
    
    case 'SET_CATEGORY':
      return { ...state, selectedCategory: action.payload };
    
    case 'SET_PRICE_RANGE':
      return { ...state, priceRange: action.payload };
    
    case 'SET_SORT':
      return { ...state, sortBy: action.payload };
    
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_PRODUCTS':
      return {
        ...state,
        products: action.payload,
        loading: false,
        currentPage: 1
      };
    
    case 'SET_PAGE':
      return { ...state, currentPage: action.payload };
    
    case 'SET_ITEMS_PER_PAGE':
      return {
        ...state,
        itemsPerPage: action.payload,
        currentPage: 1
      };
    
    case 'ADD_ADDRESS':
      return { ...state, userAddresses: [...state.userAddresses, action.payload] };
    
    case 'SET_ADDRESSES':
      return { ...state, userAddresses: action.payload };
    
    case 'SET_DELIVERY_ZONES':
      return { ...state, deliveryZones: action.payload };
    
    default:
      return state;
  }
};

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    const loadProducts = async () => {
      dispatch({ type: 'SET_LOADING', payload: true });
      const products = await fetchProducts();
      dispatch({ type: 'SET_PRODUCTS', payload: products });
    };
    loadProducts();
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
