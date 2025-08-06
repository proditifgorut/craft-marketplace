import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import { Badge } from "./ui/badge";

interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
}

interface Artisan {
  id: string;
  name: string;
  image: string;
  bio: string;
  location: string;
  specialties: string[];
  products: Product[];
}

interface ArtisanSpotlightProps {
  artisans?: Artisan[];
}

const ArtisanSpotlight: React.FC<ArtisanSpotlightProps> = ({
  artisans = defaultArtisans,
}) => {
  return (
    <div className="bg-stone-50 py-12 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-stone-800 mb-2">
            Meet Our Artisans
          </h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            Discover the skilled craftspeople behind our beautiful water
            hyacinth products, each with their own unique story and expertise.
          </p>
        </div>

        <Carousel className="w-full">
          <CarouselContent>
            {artisans.map((artisan) => (
              <CarouselItem
                key={artisan.id}
                className="md:basis-1/2 lg:basis-1/3 p-2"
              >
                <Card className="h-full bg-white border-stone-200">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <Avatar className="h-16 w-16 border-2 border-green-100">
                        <AvatarImage src={artisan.image} alt={artisan.name} />
                        <AvatarFallback className="bg-green-100 text-green-800">
                          {artisan.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-xl text-stone-800">
                          {artisan.name}
                        </CardTitle>
                        <CardDescription className="text-stone-500">
                          {artisan.location}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-stone-600 mb-4">{artisan.bio}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {artisan.specialties.map((specialty, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="bg-green-50 text-green-700 border-green-200"
                        >
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                    <div className="mt-6">
                      <h4 className="text-sm font-medium text-stone-700 mb-3">
                        Featured Creations
                      </h4>
                      <div className="grid grid-cols-3 gap-2">
                        {artisan.products.slice(0, 3).map((product) => (
                          <div
                            key={product.id}
                            className="relative rounded-md overflow-hidden aspect-square"
                          >
                            <img
                              src={product.image}
                              alt={product.name}
                              className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="outline"
                      className="w-full border-green-600 text-green-700 hover:bg-green-50"
                    >
                      View Artisan Profile
                    </Button>
                  </CardFooter>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-4 bg-white border-stone-200" />
          <CarouselNext className="-right-4 bg-white border-stone-200" />
        </Carousel>
      </div>
    </div>
  );
};

// Default data for preview purposes
const defaultArtisans: Artisan[] = [
  {
    id: "1",
    name: "Maria Sutanto",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=maria",
    bio: "With over 15 years of experience, Maria specializes in intricate water hyacinth weaving techniques passed down through generations in her village.",
    location: "Central Java, Indonesia",
    specialties: ["Baskets", "Furniture", "Wall Art"],
    products: [
      {
        id: "p1",
        name: "Woven Basket",
        image:
          "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=400&q=80",
        price: 45,
      },
      {
        id: "p2",
        name: "Coffee Table",
        image:
          "https://images.unsplash.com/photo-1532323544230-7191fd51bc1b?w=400&q=80",
        price: 120,
      },
      {
        id: "p3",
        name: "Wall Hanging",
        image:
          "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?w=400&q=80",
        price: 65,
      },
    ],
  },
  {
    id: "2",
    name: "Budi Winarno",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=budi",
    bio: "Budi combines traditional techniques with modern design principles to create contemporary pieces that honor his cultural heritage.",
    location: "East Java, Indonesia",
    specialties: ["Lighting", "Decorative Items", "Bags"],
    products: [
      {
        id: "p4",
        name: "Pendant Light",
        image:
          "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400&q=80",
        price: 85,
      },
      {
        id: "p5",
        name: "Decorative Bowl",
        image:
          "https://images.unsplash.com/photo-1526314114033-349ef6f72220?w=400&q=80",
        price: 35,
      },
      {
        id: "p6",
        name: "Tote Bag",
        image:
          "https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&q=80",
        price: 55,
      },
    ],
  },
  {
    id: "3",
    name: "Siti Rahayu",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=siti",
    bio: "Siti leads a women's cooperative that focuses on sustainable harvesting practices and innovative dyeing techniques using natural materials.",
    location: "West Java, Indonesia",
    specialties: ["Home Accessories", "Jewelry", "Eco-friendly Packaging"],
    products: [
      {
        id: "p7",
        name: "Storage Box",
        image:
          "https://images.unsplash.com/photo-1605117882932-f9e32b03fea9?w=400&q=80",
        price: 40,
      },
      {
        id: "p8",
        name: "Woven Earrings",
        image:
          "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=400&q=80",
        price: 25,
      },
      {
        id: "p9",
        name: "Gift Boxes",
        image:
          "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&q=80",
        price: 30,
      },
    ],
  },
];

export default ArtisanSpotlight;
