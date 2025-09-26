import React from 'react'
import { ShoppingCart, Heart, User, Search, Menu, X, Store } from 'lucide-react';

function BlueShop() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
    <section className="relative bg-gradient-to-r from-slate-800 via-slate-700 to-blue-800 text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="relative max-w-7xl mx-auto text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          Welcome to <span className="text-blue-400">BlueShop</span>
        </h1>
        <p className="text-xl sm:text-2xl mb-12 text-gray-200 max-w-3xl mx-auto leading-relaxed">
          Discover premium products with unbeatable quality and exceptional service. 
          Your perfect shopping experience starts here.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center">
            <span className="material-icons mr-2">shopping_bag</span>
            <a href="/shop">Start Shopping</a>
          </button>
          <button className="border-2 border-white text-white hover:bg-white hover:text-slate-800 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center">
            <span className="material-icons mr-2">person_add</span>
              <a href="/signup">Create Account</a>
          </button>
        </div>
      </div>
    </section>

    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-6">
            Why Choose <span className="text-blue-600">BlueShop?</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to providing you with the best shopping experience possible
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <span className="material-icons text-blue-600 text-3xl">security</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4 text-center">
              Secure Shopping
            </h3>
            <p className="text-gray-600 text-center leading-relaxed">
              Your personal information and payments are always protected with our secure checkout.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <span className="material-icons text-green-600 text-3xl">local_shipping</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4 text-center">
              Fast Delivery
            </h3>
            <p className="text-gray-600 text-center leading-relaxed">
              Get your orders delivered quickly with our reliable shipping partners.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <span className="material-icons text-purple-600 text-3xl">support_agent</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4 text-center">
              24/7 Support
            </h3>
            <p className="text-gray-600 text-center leading-relaxed">
              Our customer service team is always here to help you with any questions.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-slate-800 text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold mb-6">
          Ready to Start Shopping?
        </h2>
        <p className="text-xl text-gray-300 mb-10">
          Join thousands of satisfied customers who trust BlueShop for their shopping needs.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center">
              <a href="/shop">            Browse Products
              </a>
          </button>
          <button className="border-2 border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-10 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center justify-center">
              <a href="/about">            Learn More
              </a>
          </button>
        </div>
      </div>
    </section>

    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-slate-800 mb-6">
                What Our <span className="text-blue-600">Customers Say</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Don't just take our word for it - see what our satisfied customers have to say
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="flex justify-center mb-4">
                  <div className="flex space-x-1">
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                  </div>
                </div>
              
                <p className="text-gray-600 mb-6 leading-relaxed italic">
                  "Amazing quality products and super fast shipping! I've been shopping here for months and never been disappointed."
                </p>
                <div className="flex items-center">
                  <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mr-4">
                    <span className="material-icons text-blue-600">person</span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">Sarah Johnson</p>
                    <p className="text-sm text-gray-500 flex items-center">
                      <span className="material-icons text-sm mr-1">verified</span>
                      Verified Customer
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="flex justify-center mb-4">
                  <div className="flex space-x-1">
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed italic">
                  "The customer service is outstanding. They helped me find exactly what I needed and the prices are very competitive."
                </p>
                <div className="flex items-center">
                  <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mr-4">
                    <span className="material-icons text-green-600">person</span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">Mike Chen</p>
                    <p className="text-sm text-gray-500 flex items-center">
                      <span className="material-icons text-sm mr-1">verified</span>
                      Verified Customer
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="flex justify-center mb-4">
                  <div className="flex space-x-1">
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                    <span className="material-icons text-yellow-400 text-xl">star</span>
                  </div>
                </div>
           
                <p className="text-gray-600 mb-6 leading-relaxed italic">
                  "Love the user-friendly website and the product descriptions are very accurate. Highly recommend BlueShop!"
                </p>
                <div className="flex items-center">
                  <div className="bg-purple-100 rounded-full w-12 h-12 flex items-center justify-center mr-4">
                    <span className="material-icons text-purple-600">person</span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">Emily Davis</p>
                    <p className="text-sm text-gray-500 flex items-center">
                      <span className="material-icons text-sm mr-1">verified</span>
                      Verified Customer
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

    <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-blue-500 rounded p-2">
              <Store className="h-8 w-8 text-primary" />

                {/* <span className="material-icons text-white text-xl">store</span> */}
              </div>
              <span className="text-2xl font-bold">BlueShop</span>
            </div>
            <p className="text-gray-400 mb-4">
              Your trusted partner for premium quality products and exceptional shopping experiences.
            </p>
            <div className="flex space-x-4">
              <span className="material-icons text-gray-400 hover:text-white cursor-pointer transition-colors text-2xl">facebook</span>
              <span className="material-icons text-gray-400 hover:text-white cursor-pointer transition-colors text-2xl">email</span>
              <span className="material-icons text-gray-400 hover:text-white cursor-pointer transition-colors text-2xl">phone</span>
              <span className="material-icons text-gray-400 hover:text-white cursor-pointer transition-colors text-2xl">location_on</span>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 flex items-center">
              Quick Links
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/about" className="hover:text-white transition-colors flex items-center">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center">Shipping</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4 flex items-center">
              Support
            </h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors flex items-center">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center">Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center">Privacy</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 flex items-center justify-center">
          <p>2025 BlueShop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
  )
}

export default BlueShop
