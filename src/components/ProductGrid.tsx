import React, { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingBag } from "lucide-react";

interface Product {
  id: string;
  title: string;
  price: number;
  image: string;
  artisan: string;
  type: string;
}

interface ProductGridProps {
  products?: Product[];
  title?: string;
}

const ProductGrid = ({
  products = defaultProducts,
  title = "Our Products",
}: ProductGridProps) => {
  const [priceRange, setPriceRange] = useState<number[]>([0, 500]);
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedArtisan, setSelectedArtisan] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Get unique product types and artisans for filter options
  const productTypes = [...new Set(products.map((product) => product.type))];
  const artisans = [...new Set(products.map((product) => product.artisan))];

  // Filter products based on selected filters
  const filteredProducts = products.filter((product) => {
    const matchesPrice =
      product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesType = selectedType === "all" || product.type === selectedType;
    const matchesArtisan =
      selectedArtisan === "all" || product.artisan === selectedArtisan;
    const matchesSearch =
      searchQuery === "" ||
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.artisan.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesPrice && matchesType && matchesArtisan && matchesSearch;
  });

  return (
    <div className="bg-white w-full py-8">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">{title}</h2>

        {/* Filters Section */}
        <div className="mb-8 p-6 bg-gray-50 rounded-lg">
          <h3 className="text-lg font-medium mb-4">Filter Products</h3>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Search */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Search
              </label>
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Product Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product Type
              </label>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger>
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {productTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Artisan Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Artisan
              </label>
              <Select
                value={selectedArtisan}
                onValueChange={setSelectedArtisan}
              >
                <SelectTrigger>
                  <SelectValue placeholder="All Artisans" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Artisans</SelectItem>
                  {artisans.map((artisan) => (
                    <SelectItem key={artisan} value={artisan}>
                      {artisan}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price Range Filter */}
            <div>
              <div className="flex justify-between mb-1">
                <label className="block text-sm font-medium text-gray-700">
                  Price Range
                </label>
                <span className="text-sm text-gray-500">
                  ${priceRange[0]} - ${priceRange[1]}
                </span>
              </div>
              <Slider
                defaultValue={[0, 500]}
                max={500}
                step={10}
                value={priceRange}
                onValueChange={setPriceRange}
                className="py-4"
              />
            </div>
          </div>

          {/* Active Filters */}
          {(selectedType !== "all" ||
            selectedArtisan !== "all" ||
            searchQuery ||
            priceRange[0] > 0 ||
            priceRange[1] < 500) && (
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="text-sm text-gray-700">Active filters:</span>
              {selectedType !== "all" && (
                <Badge
                  variant="outline"
                  className="bg-green-50 text-green-800 border-green-200"
                >
                  Type: {selectedType}
                </Badge>
              )}
              {selectedArtisan !== "all" && (
                <Badge
                  variant="outline"
                  className="bg-green-50 text-green-800 border-green-200"
                >
                  Artisan: {selectedArtisan}
                </Badge>
              )}
              {searchQuery && (
                <Badge
                  variant="outline"
                  className="bg-green-50 text-green-800 border-green-200"
                >
                  Search: {searchQuery}
                </Badge>
              )}
              {(priceRange[0] > 0 || priceRange[1] < 500) && (
                <Badge
                  variant="outline"
                  className="bg-green-50 text-green-800 border-green-200"
                >
                  Price: ${priceRange[0]} - ${priceRange[1]}
                </Badge>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSelectedType("all");
                  setSelectedArtisan("all");
                  setSearchQuery("");
                  setPriceRange([0, 500]);
                }}
                className="text-sm text-red-600 hover:text-red-800"
              >
                Clear all
              </Button>
            </div>
          )}
        </div>

        {/* Results Count */}
        <p className="text-gray-600 mb-6">
          {filteredProducts.length} products found
        </p>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-64 object-cover"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 bg-white/80 hover:bg-white rounded-full"
                >
                  <Heart className="h-5 w-5 text-gray-600" />
                </Button>
              </div>

              <CardContent className="pt-4">
                <h3 className="font-medium text-gray-900 mb-1">
                  {product.title}
                </h3>
                <p className="text-sm text-gray-500 mb-2">
                  By {product.artisan}
                </p>
                <p className="text-green-700 font-semibold">
                  ${product.price.toFixed(2)}
                </p>
              </CardContent>

              <CardFooter className="pt-0">
                <Button className="w-full bg-green-700 hover:bg-green-800">
                  <ShoppingBag className="mr-2 h-4 w-4" /> Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              No products found
            </h3>
            <p className="text-gray-600">
              Try adjusting your filters or search query
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// Default products for demonstration
const defaultProducts: Product[] = [
  {
    id: "1",
    title: "Water Hyacinth Basket",
    price: 45.99,
    image:
      "https://images.unsplash.com/photo-1595408043396-2f7c72a3cb95?w=800&q=80",
    artisan: "Maya Crafts",
    type: "Home Decor",
  },
  {
    id: "2",
    title: "Woven Hyacinth Tote Bag",
    price: 89.99,
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80",
    artisan: "Eco Artisans",
    type: "Bags",
  },
  {
    id: "3",
    title: "Decorative Storage Box",
    price: 35.5,
    image:
      "https://images.unsplash.com/photo-1605117882932-f9e32b03fea9?w=800&q=80",
    artisan: "Maya Crafts",
    type: "Home Decor",
  },
  {
    id: "4",
    title: "Hyacinth Placemats (Set of 4)",
    price: 29.99,
    image:
      "https://images.unsplash.com/photo-1615529610458-1801f9bf531b?w=800&q=80",
    artisan: "Natural Weaves",
    type: "Kitchen",
  },
  {
    id: "5",
    title: "Handwoven Plant Holder",
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1602743863662-46f173721a8d?w=800&q=80",
    artisan: "Eco Artisans",
    type: "Home Decor",
  },
  {
    id: "6",
    title: "Woven Hyacinth Sandals",
    price: 49.99,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80",
    artisan: "Natural Weaves",
    type: "Footwear",
  },
  {
    id: "7",
    title: "Decorative Wall Hanging",
    price: 65.0,
    image:
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&q=80",
    artisan: "Maya Crafts",
    type: "Wall Art",
  },
  {
    id: "8",
    title: "Woven Laptop Sleeve",
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80",
    artisan: "Eco Artisans",
    type: "Accessories",
  },
];

export default ProductGrid;
