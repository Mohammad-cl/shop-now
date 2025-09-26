import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Package, Users, MapPin, TrendingUp, Edit, Trash2, Plus, Upload, Star, DollarSign } from 'lucide-react';

const useApp = () => ({
  state: {
    user: { name: 'Mohammad Balees' }
  }
});

const useToast = () => ({
  toast: ({ title, description }) => {
    console.log(`Toast: ${title} - ${description}`);
  }
});

const AdminDashboard = () => {
  const { state } = useApp();
  const { toast } = useToast();
  const [orders, setOrders] = useState([]);
  const [deliveryZones, setDeliveryZones] = useState([]);
  const [products, setProducts] = useState([]);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    originalPrice: '',
    category: '',
    description: '',
    image: '',
    features: [''],
    inStock: true,
    sale: false
  });

  useEffect(() => {
    const defaultZones = [
      { id: '1', name: 'Downtown', fee: 5.99, estimatedTime: '30-45 min' },
      { id: '2', name: 'Suburbs', fee: 8.99, estimatedTime: '45-60 min' },
      { id: '3', name: 'Extended Area', fee: 12.99, estimatedTime: '60-90 min' }
    ];
    setDeliveryZones(defaultZones);

    const sampleProducts = [
      {
        id: 'PROD001',
        name: 'Wireless Headphones',
        price: 199.99,
        originalPrice: 249.99,
        category: 'Electronics',
        description: 'High-quality wireless headphones with noise cancellation',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
        features: ['Noise Cancellation', 'Wireless', '20-hour battery'],
        inStock: true,
        sale: true,
        rating: 4.5,
        reviews: 128
      },
      {
        id: 'PROD002',
        name: 'Smart Watch',
        price: 299.99,
        category: 'Electronics',
        description: 'Advanced fitness tracking and smart notifications',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
        features: ['Heart Rate Monitor', 'GPS', 'Waterproof'],
        inStock: true,
        sale: false,
        rating: 4.8,
        reviews: 89
      }
    ];
    setProducts(sampleProducts);
  }, []);

  const mockOrders = [
    { id: 'ORD001', customer: 'John Doe', items: 3, total: 299.99, status: 'pending', address: '123 Main St, Downtown' },
    { id: 'ORD002', customer: 'Jane Smith', items: 1, total: 149.99, status: 'shipped', address: '456 Oak Ave, Suburbs' },
    { id: 'ORD003', customer: 'Bob Johnson', items: 5, total: 399.99, status: 'delivered', address: '789 Pine Rd, Extended Area' }
  ];

  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = mockOrders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);
    toast({
      title: 'Order Updated',
      description: `Order ${orderId} status changed to ${newStatus}`
    });
  };

  const stats = {
    totalOrders: mockOrders.length,
    pendingOrders: mockOrders.filter(o => o.status === 'pending').length,
    totalRevenue: mockOrders.reduce((sum, o) => sum + o.total, 0),
    deliveryZones: deliveryZones.length,
    totalProducts: products.length
  };

  const addProduct = () => {
    if (newProduct.name && newProduct.price && newProduct.category) {
      const product = {
        ...newProduct,
        id: `PROD${String(products.length + 1).padStart(3, '0')}`,
        price: parseFloat(newProduct.price),
        originalPrice: newProduct.originalPrice ? parseFloat(newProduct.originalPrice) : null,
        features: newProduct.features.filter(f => f.trim() !== ''),
        rating: 0,
        reviews: 0
      };
      
      setProducts([...products, product]);
      setNewProduct({
        name: '',
        price: '',
        originalPrice: '',
        category: '',
        description: '',
        image: '',
        features: [''],
        inStock: true,
        sale: false
      });
      setShowAddProduct(false);
      
      toast({
        title: 'Product Added',
        description: `${product.name} has been added to the catalog`
      });
    }
  };

  const addFeature = () => {
    setNewProduct({
      ...newProduct,
      features: [...newProduct.features, '']
    });
  };

  const updateFeature = (index, value) => {
    const updatedFeatures = [...newProduct.features];
    updatedFeatures[index] = value;
    setNewProduct({
      ...newProduct,
      features: updatedFeatures
    });
  };

  const removeFeature = (index) => {
    const updatedFeatures = newProduct.features.filter((_, i) => i !== index);
    setNewProduct({
      ...newProduct,
      features: updatedFeatures.length > 0 ? updatedFeatures : ['']
    });
  };

  const deleteProduct = (productId) => {
    setProducts(products.filter(p => p.id !== productId));
    toast({
      title: 'Product Deleted',
      description: 'Product has been removed from the catalog'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'shipped': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'delivered': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-300 mt-2 text-lg">Manage orders, delivery zones, and monitor sales</p>
            <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Products</CardTitle>
              <DollarSign className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalProducts}</div>
              <p className="text-xs text-indigo-600 dark:text-indigo-400 font-medium">In catalog</p>
            </CardContent>
          </Card>
        </div>
          <Badge variant="outline" className="px-4 py-2 text-sm font-semibold bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300 border-blue-200 dark:border-blue-700">
            Welcome, {state.user?.name}
          </Badge>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Orders</CardTitle>
              <Package className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white">{stats.totalOrders}</div>
              <p className="text-xs text-green-600 dark:text-green-400 font-medium">+2 from last week</p>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Pending Orders</CardTitle>
              <Users className="h-5 w-5 text-orange-600 dark:text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white">{stats.pendingOrders}</div>
              <p className="text-xs text-orange-600 dark:text-orange-400 font-medium">Needs attention</p>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Revenue</CardTitle>
              <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white">${stats.totalRevenue.toFixed(2)}</div>
              <p className="text-xs text-green-600 dark:text-green-400 font-medium">+12% from last month</p>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Delivery Zones</CardTitle>
              <MapPin className="h-5 w-5 text-purple-600 dark:text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900 dark:text-white">{stats.deliveryZones}</div>
              <p className="text-xs text-purple-600 dark:text-purple-400 font-medium">Active zones</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="orders" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl">
            <TabsTrigger 
              value="orders" 
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-gray-900 dark:data-[state=active]:bg-gray-700 dark:data-[state=active]:text-white font-medium"
            >
              Order Management
            </TabsTrigger>
            <TabsTrigger 
              value="delivery"
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-gray-900 dark:data-[state=active]:bg-gray-700 dark:data-[state=active]:text-white font-medium"
            >
              Delivery Zones
            </TabsTrigger>
            <TabsTrigger 
              value="products"
              className="rounded-lg data-[state=active]:bg-white data-[state=active]:text-gray-900 dark:data-[state=active]:bg-gray-700 dark:data-[state=active]:text-white font-medium"
            >
              Product Management
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="orders" className="space-y-4 mt-6">
            <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-b border-gray-200 dark:border-gray-700">
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">Recent Orders</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-300">Manage and track customer orders</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-6 border-2 border-gray-100 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-all duration-200 hover:shadow-md">
                      <div className="space-y-2">
                        <p className="font-bold text-lg text-gray-900 dark:text-white">{order.id} - {order.customer}</p>
                        <p className="text-gray-600 dark:text-gray-300 font-medium">{order.items} items • <span className="text-green-600 dark:text-green-400 font-bold">${order.total}</span></p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {order.address}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge className={`${getStatusColor(order.status)} px-3 py-1 font-semibold capitalize`}>
                          {order.status}
                        </Badge>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateOrderStatus(order.id, 'shipped')}
                            disabled={order.status === 'delivered'}
                            className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-700 dark:hover:bg-blue-900/30 font-medium"
                          >
                            Ship
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateOrderStatus(order.id, 'delivered')}
                            disabled={order.status === 'delivered'}
                            className="bg-green-50 text-green-700 border-green-200 hover:bg-green-100 dark:bg-green-900/20 dark:text-green-300 dark:border-green-700 dark:hover:bg-green-900/30 font-medium"
                          >
                            Deliver
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="products" className="space-y-4 mt-6">
            <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">Product Management</CardTitle>
                    <CardDescription className="text-gray-600 dark:text-gray-300">Add and manage your product catalog</CardDescription>
                  </div>
                  <Button 
                    onClick={() => setShowAddProduct(!showAddProduct)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-4 py-2 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Product
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {showAddProduct && (
                  <div className="mb-8 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border-2 border-blue-200 dark:border-blue-700">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Add New Product</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Product Name *</label>
                        <input
                          type="text"
                          value={newProduct.name}
                          onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Enter product name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category *</label>
                        <input
                          type="text"
                          value={newProduct.category}
                          onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="e.g., Electronics, Clothing"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Price *</label>
                        <input
                          type="number"
                          step="0.01"
                          value={newProduct.price}
                          onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="0.00"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Original Price (optional)</label>
                        <input
                          type="number"
                          step="0.01"
                          value={newProduct.originalPrice}
                          onChange={(e) => setNewProduct({...newProduct, originalPrice: e.target.value})}
                          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="0.00"
                        />
                      </div>
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
                      <textarea
                        value={newProduct.description}
                        onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                        rows={3}
                        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Product description..."
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Image URL</label>
                      <input
                        type="url"
                        value={newProduct.image}
                        onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
                        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Features</label>
                      {newProduct.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 mb-2">
                          <input
                            type="text"
                            value={feature}
                            onChange={(e) => updateFeature(index, e.target.value)}
                            className="flex-1 p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Enter feature"
                          />
                          <Button
                            onClick={() => removeFeature(index)}
                            variant="outline"
                            size="sm"
                            className="text-red-600 border-red-300 hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                      <Button
                        onClick={addFeature}
                        variant="outline"
                        size="sm"
                        className="text-blue-600 border-blue-300 hover:bg-blue-50"
                      >
                        <Plus className="h-4 w-4 mr-1" />
                        Add Feature
                      </Button>
                    </div>
                    <div className="flex items-center gap-6 mb-6">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={newProduct.inStock}
                          onChange={(e) => setNewProduct({...newProduct, inStock: e.target.checked})}
                          className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">In Stock</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={newProduct.sale}
                          onChange={(e) => setNewProduct({...newProduct, sale: e.target.checked})}
                          className="mr-2 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">On Sale</span>
                      </label>
                    </div>
                    <div className="flex gap-3">
                      <Button
                        onClick={addProduct}
                        className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold px-6 py-2 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                      >
                        Save Product
                      </Button>
                      <Button
                        onClick={() => setShowAddProduct(false)}
                        variant="outline"
                        className="border-gray-300 text-gray-700 hover:bg-gray-50"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
                
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Product Catalog ({products.length} items)</h3>
                  {products.map((product) => (
                    <div key={product.id} className="flex items-center gap-6 p-6 border-2 border-gray-100 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-all duration-200 hover:shadow-md">
                      <div className="w-20 h-20 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden flex-shrink-0">
                        {product.image ? (
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Package className="h-8 w-8 text-gray-400" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                          <h4 className="font-bold text-lg text-gray-900 dark:text-white">{product.name}</h4>
                          <Badge className={`px-2 py-1 text-xs font-semibold ${product.category === 'Electronics' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'}`}>
                            {product.category}
                          </Badge>
                          {product.sale && (
                            <Badge className="bg-red-100 text-red-800 px-2 py-1 text-xs font-semibold">
                              SALE
                            </Badge>
                          )}
                          {!product.inStock && (
                            <Badge className="bg-gray-100 text-gray-800 px-2 py-1 text-xs font-semibold">
                              OUT OF STOCK
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-600 dark:text-gray-300 text-sm">{product.description}</p>
                        <div className="flex items-center gap-4">
                          <span className="font-bold text-lg text-green-600 dark:text-green-400">${product.price}</span>
                          {product.originalPrice && (
                            <span className="text-gray-400 line-through">${product.originalPrice}</span>
                          )}
                          {product.rating > 0 && (
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 text-yellow-400 fill-current" />
                              <span className="text-sm text-gray-600 dark:text-gray-300">{product.rating} ({product.reviews})</span>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-gray-500">Features:</span>
                          {product.features.slice(0, 3).map((feature, idx) => (
                            <span key={idx} className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded">
                              {feature}
                            </span>
                          ))}
                          {product.features.length > 3 && (
                            <span className="text-xs text-gray-500">+{product.features.length - 3} more</span>
                          )}
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button size="sm" variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-700 dark:hover:bg-blue-900/30">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => deleteProduct(product.id)}
                          className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-300 dark:border-red-700 dark:hover:bg-red-900/30"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  {products.length === 0 && (
                    <div className="text-center py-12">
                      <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-500 mb-2">No products yet</h3>
                      <p className="text-gray-400 mb-4">Add your first product to get started</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="delivery" className="space-y-4 mt-6">
            <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border-b border-gray-200 dark:border-gray-700">
                <CardTitle className="text-xl font-bold text-gray-900 dark:text-white">Delivery Zones</CardTitle>
                <CardDescription className="text-gray-600 dark:text-gray-300">Manage delivery areas and fees</CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {deliveryZones.map((zone) => (
                    <div key={zone.id} className="flex items-center justify-between p-6 border-2 border-gray-100 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-all duration-200 hover:shadow-md">
                      <div className="space-y-2">
                        <p className="font-bold text-lg text-gray-900 dark:text-white">{zone.name}</p>
                        <p className="text-gray-600 dark:text-gray-300 font-medium">
                          Fee: <span className="text-green-600 dark:text-green-400 font-bold">${zone.fee}</span> • 
                          <span className="text-blue-600 dark:text-blue-400 ml-1">{zone.estimatedTime}</span>
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <Button size="sm" variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-700 dark:hover:bg-blue-900/30 p-2">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="bg-red-50 text-red-700 border-red-200 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-300 dark:border-red-700 dark:hover:bg-red-900/30 p-2">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;