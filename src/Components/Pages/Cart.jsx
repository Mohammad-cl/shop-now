import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { useApp } from '../../Contexts/AppContext';
import { useToast } from '../../hooks/use-toast';
import Invoice from './Invoice';
import { useState } from 'react';

const Cart = () => {
  const [showInvoice, setShowInvoice] = useState(false);

  const { state, dispatch } = useApp();
  const { toast } = useToast();
  const navigate = useNavigate();
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const taxRate = 0.08;
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      dispatch({ type: 'REMOVE_FROM_CART', payload: id });
      toast({
        title: 'Item removed',
        description: 'Item has been removed from your cart.',
      });
    } else {
      dispatch({ type: 'UPDATE_CART_QUANTITY', payload: { id, quantity: newQuantity } });
    }
  };

  const handleCheckout = () => {
    if (!state.isAuthenticated) {
      toast({
        title: 'Please login',
        description: 'You need to be logged in to checkout.',
        variant: 'destructive'
      });
      navigate('/login');
      return;
    }

    toast({
      title: 'Order placed!',
      description: `Your order of $${total.toFixed(2)} has been placed successfully.`,
    });
    dispatch({ type: 'CLEAR_CART' });
    navigate('/account');
  };

  if (state.cart.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Button variant="ghost" onClick={() => navigate('/shop')} className="mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Shop
          </Button>
          <div className="text-center py-16">
            <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Link to="/shop">
              <Button className="btn-primary">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Button variant="ghost" onClick={() => navigate('/shop')} className="mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Shop
        </Button>

        <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {state.cart.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <Link to={`/product/${item.id}`}>
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg bg-muted"
                        />
                      </Link>
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link to={`/product/${item.id}`}>
                        <h3 className="font-semibold text-foreground hover:text-primary transition-colors">
                          {item.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-muted-foreground mb-2">{item.category}</p>
                      <p className="font-semibold text-green-600">${item.price.toFixed(2)}</p>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-border rounded-lg">
                        <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="px-4 py-2 font-medium">{item.quantity}</span>
                        <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="text-right min-w-[80px]">
                        <p className="font-semibold text-foreground">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateQuantity(item.id, 0)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal ({state.cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-green-600">${total.toFixed(2)}</span>
                </div>

                <Button
                    onClick={() => setShowInvoice(true)}
                    className="w-full btn-primary bg-blue-500"
                    size="lg"
                  >
                    Proceed to Checkout
                  </Button>
                  {/* {showInvoice && (
                    <Checkout
                      cartItems={cartItems}
                      subtotal={subtotal}
                      total={total}
                      onClose={() => setShowInvoice(false)}
                    />
                  )} */}

                <Link to="/shop">
                  <Button variant="outline" className="w-full" size="lg">
                    Continue Shopping
                  </Button>
                </Link>
                <div className="text-xs text-muted-foreground text-center pt-4">
                  <p>Secure checkout guaranteed</p>
                  <p>Your information is protected</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Modal Overlay for Invoice */}
      {showInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop with semi-transparent overlay */}
          <div 
            className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
            onClick={() => setShowInvoice(false)}
          />
          
          {/* Modal Content */}
          <div className="relative z-10 max-w-4xl max-h-[90vh] overflow-auto">
            <Invoice
              cartItems={state.cart}
              total={subtotal}
              onClose={() => setShowInvoice(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;