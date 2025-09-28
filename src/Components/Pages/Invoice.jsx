import React from 'react';
import { Button } from '../ui/button';
import {Store } from 'lucide-react'
import { useAuth } from '../../Contexts/AuthContext';
const Invoice = ({ cartItems, total,subtotal, onClose }) => {
const {user , email} = useAuth();
  
  

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-2xl p-8 m-4 print:shadow-none print:m-0">
      {/* Invoice Header */}
      <div className="border-b-4 border-blue-600 pb-6 mb-8">
        <div className="flex justify-between items-start mb-4">
          <div>
          
          </div>
          <div className="text-right">
            <div className="w-24 h-24 bg-blue-600 rounded-lg flex items-center justify-center mb-2">

              <Store className="h-8 w-8 text-primary" />
            </div>
          </div>
        </div>
      </div>

    
      {/* Items Table */}
      <div className="mb-8">
      <h1>Customer Name: {user.name}</h1>
      <h1>Customer Email: {user.email}</h1>

      <h2 className="text-xl font-bold mb-4">Invoice Details:</h2>
        <div className="overflow-x-auto">
                Total to be paid: {total} $
        </div>
      </div>

      <div className="border-t pt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <p className="text-sm text-gray-600 mb-8">Thank you for your business!</p>
  
          </div>
          <div className="flex justify-end">
            <div className="text-center">
              <div className="w-25 h-25 rounded-full flex items-center justify-center mb-2">
                <span className="text-xs text-gray-500">
                    <img src="/Images/sig.jpg" alt="" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 pt-6 border-t border-gray-200">
      
       
      </div>
      <Button onClick={onClose} className="bg-red-500 w-full">
            Close
          </Button>
    </div>
    
  );
    
};

export default Invoice;