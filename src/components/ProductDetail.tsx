import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
  Star,
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

interface ProductDetailProps {
  product?: {
    id: string;
    name: string;
    price: number;
    description: string;
    images: string[];
    sustainability: string;
    artisan: {
      id: string;
      name: string;
      image: string;
      bio: string;
    };
    related: Array<{
      id: string;
      name: string;
      price: number;
      image: string;
    }>;
  };
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Default product data if none is provided
  const defaultProduct = {
    id: "1",
    name: "Water Hyacinth Basket Set",
    price: 89.99,
    description:
      "Handcrafted water hyacinth basket set, perfect for storage and home decor. Each piece is uniquely made by skilled artisans using sustainable materials harvested from local waterways.",
    images: [
      "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&q=80",
      "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&q=80",
      "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=800&q=80",
      "https://images.unsplash.com/photo-1631125915902-d8eda6c04b59?w=800&q=80",
    ],
    sustainability:
      "Water hyacinth is an invasive species that clogs waterways. By harvesting and using this material for crafts, we help clear water channels while creating beautiful, sustainable products. Each purchase helps support local ecosystem management.",
    artisan: {
      id: "a1",
      name: "Maria Suarez",
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maria",
      bio: "Maria has been crafting with water hyacinth for over 15 years. She learned the craft from her mother and has since developed her own unique style, focusing on intricate weaving patterns.",
    },
    related: [
      {
        id: "2",
        name: "Water Hyacinth Placemat Set",
        price: 34.99,
        image:
          "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=800&q=80",
      },
      {
        id: "3",
        name: "Water Hyacinth Storage Box",
        price: 49.99,
        image:
          "https://images.unsplash.com/photo-1526314114033-349ef6f72220?w=800&q=80",
      },
      {
        id: "4",
        name: "Water Hyacinth Decorative Bowl",
        price: 29.99,
        image:
          "https://images.unsplash.com/photo-1526139334526-f591a54b477c?w=800&q=80",
      },
    ],
  };

  const displayProduct = product || defaultProduct;

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="container mx-auto px-4 py-8 bg-white">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative overflow-hidden rounded-lg bg-gray-100 h-[400px] md:h-[500px]">
            <img
              src={displayProduct.images[activeImageIndex]}
              alt={displayProduct.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-4 gap-2">
            {displayProduct.images.map((image, index) => (
              <div
                key={index}
                className={`cursor-pointer rounded-md overflow-hidden h-24 ${activeImageIndex === index ? "ring-2 ring-primary" : ""}`}
                onClick={() => setActiveImageIndex(index)}
              >
                <img
                  src={image}
                  alt={`${displayProduct.name} view ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {displayProduct.name}
            </h1>
            <div className="flex items-center mt-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 text-yellow-400"
                    fill="#FBBF24"
                  />
                ))}
              </div>
              <span className="ml-2 text-sm text-gray-600">(24 reviews)</span>
            </div>
          </div>

          <div className="text-2xl font-bold text-gray-900">
            ${displayProduct.price.toFixed(2)}
          </div>

          <p className="text-gray-700">{displayProduct.description}</p>

          <div className="flex items-center space-x-4">
            <div className="flex items-center border rounded-md">
              <button
                onClick={decrementQuantity}
                className="px-3 py-1 border-r"
              >
                -
              </button>
              <span className="px-4 py-1">{quantity}</span>
              <button
                onClick={incrementQuantity}
                className="px-3 py-1 border-l"
              >
                +
              </button>
            </div>

            <Button className="flex-1">
              <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
            </Button>

            <Button variant="outline" size="icon">
              <Heart className="h-4 w-4" />
            </Button>
          </div>

          <Separator />

          <div>
            <Badge variant="outline" className="mb-2">
              Sustainable
            </Badge>
            <Badge variant="outline" className="ml-2 mb-2">
              Handcrafted
            </Badge>
            <Badge variant="outline" className="ml-2 mb-2">
              Eco-friendly
            </Badge>
          </div>

          <Tabs defaultValue="description">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="sustainability">Sustainability</TabsTrigger>
              <TabsTrigger value="artisan">Artisan</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="mt-4">
              <p className="text-gray-700">{displayProduct.description}</p>
            </TabsContent>
            <TabsContent value="sustainability" className="mt-4">
              <p className="text-gray-700">{displayProduct.sustainability}</p>
            </TabsContent>
            <TabsContent value="artisan" className="mt-4">
              <div className="flex items-start space-x-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage
                    src={displayProduct.artisan.image}
                    alt={displayProduct.artisan.name}
                  />
                  <AvatarFallback>
                    {displayProduct.artisan.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium">{displayProduct.artisan.name}</h3>
                  <p className="text-sm text-gray-700">
                    {displayProduct.artisan.bio}
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
        <Carousel className="w-full">
          <CarouselContent>
            {displayProduct.related.map((item) => (
              <CarouselItem key={item.id} className="md:basis-1/3 lg:basis-1/4">
                <Card>
                  <div className="aspect-square relative overflow-hidden rounded-t-lg">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="object-cover w-full h-full"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-medium truncate">{item.name}</h3>
                    <p className="text-sm font-bold mt-1">
                      ${item.price.toFixed(2)}
                    </p>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-4" />
          <CarouselNext className="-right-4" />
        </Carousel>
      </div>
    </div>
  );
};

export default ProductDetail;
