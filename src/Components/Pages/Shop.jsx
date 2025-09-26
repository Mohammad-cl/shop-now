import React, { useMemo } from "react";
import {
  Grid,
  List,
  SlidersHorizontal,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
  X,
  ShoppingBag,
} from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Slider } from "../ui/slider";
import { Card, CardContent } from "../ui/card";
import { Label } from "../ui/label";
import ProductCard from "../Shop/ProductCard";
import { useApp } from "../../Contexts/AppContext";

const Shop = () => {
  const { state, dispatch } = useApp();

  const categories = [
    "all",
    ...Array.from(new Set(state.products.map((p) => p.category))),
  ];

  const { filteredProducts, paginatedProducts, totalPages } = useMemo(() => {
    let filtered = state.products.filter((product) => {
      if (
        state.searchQuery &&
        !product.name.toLowerCase().includes(state.searchQuery.toLowerCase())
      ) {
        return false;
      }

      if (
        state.selectedCategory !== "all" &&
        product.category !== state.selectedCategory
      ) {
        return false;
      }

      if (
        product.price < state.priceRange[0] ||
        product.price > state.priceRange[1]
      ) {
        return false;
      }

      return true;
    });

    filtered.sort((a, b) => {
      switch (state.sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    const totalPages = Math.ceil(filtered.length / state.itemsPerPage);
    const startIndex = (state.currentPage - 1) * state.itemsPerPage;
    const endIndex = startIndex + state.itemsPerPage;
    const paginatedProducts = filtered.slice(startIndex, endIndex);

    return { filteredProducts: filtered, paginatedProducts, totalPages };
  }, [
    state.products,
    state.searchQuery,
    state.selectedCategory,
    state.priceRange,
    state.sortBy,
    state.currentPage,
    state.itemsPerPage,
  ]);

  const hasActiveFilters = 
    state.selectedCategory !== "all" || 
    state.priceRange[0] !== 0 || 
    state.priceRange[1] !== 500 || 
    state.searchQuery !== "";

  const clearAllFilters = () => {
    dispatch({ type: "SET_CATEGORY", payload: "all" });
    dispatch({ type: "SET_PRICE_RANGE", payload: [0, 500] });
    dispatch({ type: "SET_SEARCH", payload: "" });
    dispatch({ type: "SET_PAGE", payload: 1 });
  };

  if (state.loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-blue-200 rounded-full animate-pulse"></div>
            <Loader2 className="h-12 w-12 animate-spin text-blue-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
          </div>
          <p className="text-lg font-medium text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-16 text-center relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10 blur-3xl -z-10"></div>
          
          <h1 className="text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent mb-6">
            Shop
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover our curated collection of premium products, crafted for excellence
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-80 w-full max-w-60 flex-shrink-0 space-y-6">
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-indigo-500/5"></div>
              <CardContent className="p-8 relative">
                <div className="flex items-center justify-between mb-10">
                  <div className="flex items-center gap-4">
               
                    <h3 className="font-bold text-2xl text-gray-900">
                      Filters 
                    </h3>
                  </div>
                  {hasActiveFilters && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearAllFilters}
                      className="text-gray-500 hover:text-red-500 p-2"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                <div className="space-y-10">
                  <div className="space-y-4">
                    <Label className="text-sm font-bold text-gray-800  tracking-wider flex items-center gap-2">
                      Category
                    </Label>
                    <Select
                      value={state.selectedCategory}
                      onValueChange={(value) =>
                        dispatch({ type: "SET_CATEGORY", payload: value })
                      }
                    >
                      <SelectTrigger className="h-12 border-2 border-gray-200/50 hover:border-blue-300 focus:border-blue-500 transition-all duration-300 bg-white/50 backdrop-blur-sm rounded-xl shadow-sm">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent className="border-0 shadow-2xl bg-white/95 backdrop-blur-xl rounded-xl overflow-hidden">
                        <div className="p-2">
                          {categories.map((category) => (
                            <SelectItem 
                              key={category} 
                              value={category}
                              className="rounded-lg mb-1 hover:bg-blue-50 focus:bg-blue-50 cursor-pointer transition-colors duration-200 py-3"
                            >
                              <span className="font-medium">
                                {category === "all"
                                  ? "All Categories"
                                  : category.charAt(0).toUpperCase() + category.slice(1)}
                              </span>
                            </SelectItem>
                          ))}
                        </div>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-6">
                    <Label className="text-sm font-bold text-gray-800  tracking-wider">
                      Price Range
                    </Label>
                    <div className="p-6 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-2xl border border-gray-200/30">
                      <Slider
                        value={state.priceRange}
                        min={0}
                        max={500}
                        step={10}
                        onValueChange={(value) => 
                          dispatch({ type: 'SET_PRICE_RANGE', payload: value })
                        }
                        className="w-full mb-6"
                      />
                      <div className="flex justify-between items-center">
                        <div className="px-4 py-2 bg-white rounded-xl border-2 border-gray-200/50 shadow-sm min-w-[70px] text-center">
                          <span className="text-sm font-bold text-gray-700">
                            ${state.priceRange[0]}
                          </span>
                        </div>
                        <div className="flex-1 flex justify-center">
                          <span className="text-gray-400 font-medium">to</span>
                        </div>
                        <div className="px-4 py-2 bg-white rounded-xl border-2 border-gray-200/50 shadow-sm min-w-[70px] text-center">
                          <span className="text-sm font-bold text-gray-700">
                            ${state.priceRange[1]}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {hasActiveFilters && (
                    <div className="pt-6 border-t border-gray-200/50">
                      <Button
                        variant="outline"
                        onClick={clearAllFilters}
                        className="w-full h-12 border-2 border-dashed border-gray-300 hover:border-red-400 hover:bg-red-50 text-gray-600 hover:text-red-600 font-semibold transition-all duration-300 rounded-xl"
                      >
                        <X className="h-4 w-4 mr-2" />
                        Clear All Filters
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex-1 min-w-0">
            <Card className="border-0 shadow-xl bg-white-80 backdrop-blur-xl mb-8 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-indigo-500/5"></div>
              <CardContent className="p-8 relative">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex items-center gap-3">
                     
                      <span className="text-lg font-bold text-gray-900">
                        {filteredProducts.length} products
                      </span>
                    </div>
                    {totalPages > 1 && (
                      <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                        Page {state.currentPage} of {totalPages}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                    <div className="relative">
                      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Search products..."
                        value={state.searchQuery}
                        onChange={(e) => {
                          dispatch({ type: "SET_SEARCH", payload: e.target.value });
                          dispatch({ type: "SET_PAGE", payload: 1 });
                        }}
                        className="w-full sm:w-80 h-12 pl-12 pr-4 rounded-xl border-2 border-gray-200/50 focus:border-blue-500 bg-white/70 backdrop-blur-sm transition-all duration-300"
                      />
                      {state.searchQuery && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            dispatch({ type: "SET_SEARCH", payload: "" });
                            dispatch({ type: "SET_PAGE", payload: 1 });
                          }}
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 h-8 w-8 text-gray-400 hover:text-red-500"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>

                    <Select
                      value={state.sortBy}
                      onValueChange={(value) =>
                        dispatch({ type: "SET_SORT", payload: value })
                      }
                    >
                      <SelectTrigger className="w-full sm:w-56 h-12 border-2 border-gray-200/50 hover:border-blue-300 focus:border-blue-500 bg-white/70 backdrop-blur-sm rounded-xl transition-all duration-300">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="border-0 shadow-2xl bg-white/95 backdrop-blur-xl rounded-xl">
                        <div className="p-2">
                          <SelectItem value="name" className="rounded-lg mb-1 hover:bg-blue-50 py-3">
                            Sort by Name
                          </SelectItem>
                          <SelectItem value="price-low" className="rounded-lg mb-1 hover:bg-blue-50 py-3">
                            Price: Low to High
                          </SelectItem>
                          <SelectItem value="price-high" className="rounded-lg mb-1 hover:bg-blue-50 py-3">
                            Price: High to Low
                          </SelectItem>
                          <SelectItem value="rating" className="rounded-lg mb-1 hover:bg-blue-50 py-3">
                            Highest Rated
                          </SelectItem>
                        </div>
                      </SelectContent>
                    </Select>

                    <div className="flex items-center bg-gray-100 rounded-xl p-1">
                      <Button
                        variant={state.currentView === "grid" ? "default" : "ghost"}
                        size="sm"
                        onClick={() => dispatch({ type: "SET_VIEW", payload: "grid" })}
                        className={`h-10 px-4 rounded-lg transition-all duration-200 ${
                          state.currentView === "grid" 
                            ? "bg-white shadow-sm" 
                            : "hover:bg-white/50"
                        }`}
                      >
                        <Grid className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={state.currentView === "list" ? "default" : "ghost"}
                        size="sm"
                        onClick={() => dispatch({ type: "SET_VIEW", payload: "list" })}
                        className={`h-10 px-4 rounded-lg transition-all duration-200 ${
                          state.currentView === "list" 
                            ? "bg-white shadow-sm" 
                            : "hover:bg-white/50"
                        }`}
                      >
                        <List className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {filteredProducts.length === 0 ? (
              <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-xl">
                <CardContent className="p-16 text-center">
                  <div className="mb-8">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <ShoppingBag className="h-12 w-12 text-gray-400" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      No products found
                    </h3>
                    <p className="text-gray-600 mb-8 max-w-md mx-auto">
                      We couldn't find any products matching your criteria. Try adjusting your filters or search terms.
                    </p>
                  </div>
                  <Button
                    onClick={clearAllFilters}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105"
                  >
                    Clear all filters
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <>
                <div
                  className={
                    state.currentView === "grid"
                      ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                      : "space-y-6"
                  }
                >
                  {paginatedProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      view={state.currentView}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <Card className="mt-12 border-0 shadow-xl bg-white/80 backdrop-blur-xl">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-center gap-2">
                        <Button
                          variant="outline"
                          onClick={() =>
                            dispatch({
                              type: "SET_PAGE",
                              payload: state.currentPage - 1,
                            })
                          }
                          disabled={state.currentPage === 1}
                          className="h-11 px-6 border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 rounded-xl disabled:opacity-50"
                        >
                          <ChevronLeft className="h-4 w-4 mr-2" />
                          Previous
                        </Button>

                        <div className="flex items-center gap-1 mx-4">
                          {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                            let pageNum;
                            if (totalPages <= 7) {
                              pageNum = i + 1;
                            } else if (state.currentPage <= 4) {
                              pageNum = i + 1;
                            } else if (state.currentPage >= totalPages - 3) {
                              pageNum = totalPages - 6 + i;
                            } else {
                              pageNum = state.currentPage - 3 + i;
                            }

                            return (
                              <Button
                                key={pageNum}
                                variant={pageNum === state.currentPage ? "default" : "ghost"}
                                onClick={() =>
                                  dispatch({ type: "SET_PAGE", payload: pageNum })
                                }
                                className={`h-11 w-11 rounded-xl transition-all duration-300 ${
                                  pageNum === state.currentPage
                                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                                    : "hover:bg-blue-50 hover:text-blue-600"
                                }`}
                              >
                                {pageNum}
                              </Button>
                            );
                          })}
                        </div>

                        <Button
                          variant="outline"
                          onClick={() =>
                            dispatch({
                              type: "SET_PAGE",
                              payload: state.currentPage + 1,
                            })
                          }
                          disabled={state.currentPage === totalPages}
                          className="h-11 px-6 border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 rounded-xl disabled:opacity-50"
                        >
                          Next
                          <ChevronRight className="h-4 w-4 ml-2" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;