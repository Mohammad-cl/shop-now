import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, ShoppingCart, Star, Plus, Minus } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';
import { useApp } from '../../Contexts/AppContext';
import { useToast } from '../../hooks/use-toast';
import Wishlist from './WishList';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useApp();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const product = state.products.find(p => p.id === id);
  const isInWishlist = state.wishlist.some(item => item.id === id);
  const cartItem = state.cart.find(item => item.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
          <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">Product not found</h2>
          <Button 
            onClick={() => navigate('/shop')}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
          >
            Back to Shop 
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch({ type: 'ADD_TO_CART', payload: product });
    }
    toast({
      title: 'Added to cart',
      description: `${quantity} ${product.name}(s) added to your cart.`,
    });
  };

  const handleToggleWishlist = () => {
    if (isInWishlist) {
      dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: product.id });
      toast({
        title: 'Removed from wishlist',
        description: `${product.name} has been removed from your wishlist.`,
      });
    } else {
      dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
      toast({
        title: 'Added to wishlist',
        description: `${product.name} has been added to your wishlist.`,
      });
    }
  };

  const totalPrice = product.price * quantity;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate('/shop')}
          className="mb-8 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 rounded-lg px-4 py-2"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Shop
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 rounded-2xl overflow-hidden shadow-xl border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-shadow duration-300">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <Badge 
                  variant="secondary" 
                  className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 font-medium rounded-full"
                >
                  {product.category}
                </Badge>
                {product.sale && (
                  <Badge 
                    variant="destructive" 
                    className="px-3 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 font-medium rounded-full animate-pulse"
                  >
                    Sale
                  </Badge>
                )}
              </div>
              
              <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-6 leading-tight">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-6 mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 transition-colors duration-200 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current drop-shadow-sm'
                          : 'text-gray-300 dark:text-gray-600'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                  {product.rating}/5 ({product.reviews} reviews)
                </span>
              </div>

              <div className="flex items-center gap-4 mb-8">
                <span className="text-4xl font-bold text-green-600 dark:text-green-400 drop-shadow-sm">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-400 dark:text-gray-500 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-lg">
                {product.description}
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
              <h3 className="font-bold text-xl text-gray-900 dark:text-white mb-4">Key Features</h3>
              <ul className="space-y-3">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors duration-200">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-4 flex-shrink-0" />
                    <span className="font-medium">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 space-y-6">
              <div className="flex items-center gap-6">
                <span className="font-bold text-lg text-gray-900 dark:text-white">Quantity:</span>
                <div className="flex items-center border-2 border-gray-300 dark:border-gray-600 rounded-xl shadow-inner bg-gray-50 dark:bg-gray-700">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 rounded-l-xl disabled:opacity-50"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-6 py-3 font-bold text-lg text-gray-900 dark:text-white min-w-[3rem] text-center">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    className="hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 rounded-r-xl"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="text-2xl font-bold p-4 bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-lg border border-green-200 dark:border-green-700">
                Total: <span className="text-green-600 dark:text-green-400">${totalPrice.toFixed(2)}</span>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={handleAddToCart}
                  className="flex-1 btn-primary bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                  disabled={!product.inStock}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  {cartItem ? `Update Cart (${cartItem.quantity})` : 'Add to Cart'}
                </Button>
                
                <Button
                  variant="outline"
                  onClick={handleToggleWishlist}
                  className={`wishlist-heart p-4 rounded-xl border-2 transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-lg ${
                    isInWishlist 
                      ? 'bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-700 hover:bg-red-100 dark:hover:bg-red-900/30' 
                      : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <Heart className={`h-5 w-5 transition-colors duration-200 ${
                    isInWishlist ? 'fill-current text-red-500' : 'text-gray-600 dark:text-gray-400'
                  }`} />
                </Button>
              </div>

              {!product.inStock && (
                <div className="p-6 bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border-2 border-red-200 dark:border-red-700 rounded-xl shadow-inner">
                  <p className="text-red-700 dark:text-red-400 font-bold text-lg mb-2">Out of Stock</p>
                  <p className="text-red-600 dark:text-red-300">
                    This product is currently unavailable.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((review) => (
              <Card key={review} className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 text-yellow-400 fill-current drop-shadow-sm"
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400 font-medium bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                      2 days ago
                    </span>
                  </div>
                  
                  <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed italic">
                    "Great product! Exactly what I was looking for. High quality and fast shipping."
                  </p>
                  
                  <p className="text-gray-900 dark:text-white font-bold">John D.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;