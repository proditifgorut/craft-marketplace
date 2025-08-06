import React from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import ProductGrid from "./ProductGrid";
import ArtisanSpotlight from "./ArtisanSpotlight";
import { ShoppingBag, Search, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import ShoppingCart from "./ShoppingCart";

const Home = () => {
  // Mock data for featured products
  const featuredProducts = [
    {
      id: 1,
      name: "Water Hyacinth Basket",
      price: 45.99,
      image:
        "https://images.unsplash.com/photo-1615529328331-f8917597711f?w=800&q=80",
      artisan: "Maya Dewi",
    },
    {
      id: 2,
      name: "Decorative Bowl",
      price: 39.99,
      image:
        "https://images.unsplash.com/photo-1605117882932-f9e32b03fea9?w=800&q=80",
      artisan: "Putu Arya",
    },
    {
      id: 3,
      name: "Storage Box Set",
      price: 59.99,
      image:
        "https://images.unsplash.com/photo-1605883705077-8d3d3cebe78c?w=800&q=80",
      artisan: "Wayan Sukma",
    },
    {
      id: 4,
      name: "Woven Placemat Set",
      price: 29.99,
      image:
        "https://images.unsplash.com/photo-1616046229478-9901c5536a45?w=800&q=80",
      artisan: "Kadek Surya",
    },
  ];

  // Mock data for categories
  const categories = [
    {
      id: 1,
      name: "Home Decor",
      image:
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
    },
    {
      id: 2,
      name: "Storage",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=800&q=80",
    },
    {
      id: 3,
      name: "Furniture",
      image:
        "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800&q=80",
    },
    {
      id: 4,
      name: "Accessories",
      image:
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f5f0]">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <Menu className="h-6 w-6 mr-4 md:hidden" />
            <h1 className="text-2xl font-bold text-[#2c6e49]">EcoWoven</h1>
          </div>

          <nav className="hidden md:flex space-x-6">
            <a
              href="#"
              className="text-[#2c6e49] hover:text-[#4c956c] font-medium"
            >
              Home
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-[#4c956c] font-medium"
            >
              Shop
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-[#4c956c] font-medium"
            >
              Artisans
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-[#4c956c] font-medium"
            >
              About
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-[#4c956c] font-medium"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="text-gray-600 hover:text-[#4c956c]">
              <Search className="h-5 w-5" />
            </button>

            <Sheet>
              <SheetTrigger asChild>
                <button className="text-gray-600 hover:text-[#4c956c] relative">
                  <ShoppingBag className="h-5 w-5" />
                  <span className="absolute -top-2 -right-2 bg-[#e76f51] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    3
                  </span>
                </button>
              </SheetTrigger>
              <SheetContent side="right">
                <ShoppingCart />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        className="relative h-[500px] md:h-[600px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1200&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="container mx-auto px-4 h-full flex items-center relative z-10">
          <div className="max-w-xl text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Sustainable Craftsmanship
            </h1>
            <p className="text-lg md:text-xl mb-8">
              Discover handcrafted water hyacinth products that blend natural
              beauty with artisanal expertise.
            </p>
            <div className="flex space-x-4">
              <Button className="bg-[#2c6e49] hover:bg-[#4c956c] text-white px-8 py-6">
                Shop Now
              </Button>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#2c6e49] px-8 py-6"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">
            Featured Products
          </h2>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
            Explore our collection of handcrafted water hyacinth products, each
            piece telling a unique story of sustainability and craftsmanship.
          </p>

          <ProductGrid products={featuredProducts} />

          <div className="text-center mt-10">
            <Button className="bg-[#2c6e49] hover:bg-[#4c956c] text-white px-8">
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-[#f8f5f0]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">
            Shop by Category
          </h2>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
            Browse our curated collections of water hyacinth crafts.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Card
                key={category.id}
                className="overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="relative h-64">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center hover:bg-opacity-20 transition-all duration-300">
                    <h3 className="text-white text-2xl font-bold">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="py-16 bg-[#2c6e49] text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
              <h2 className="text-3xl font-bold mb-4">
                Eco-Friendly by Nature
              </h2>
              <p className="mb-6 text-lg">
                Water hyacinth crafts represent a perfect harmony between
                environmental conservation and artistic expression. By
                transforming this invasive plant into beautiful products, we
                help protect aquatic ecosystems while supporting local artisans.
              </p>
              <p className="mb-6 text-lg">
                Each purchase contributes to sustainable practices and helps
                preserve traditional crafting techniques passed down through
                generations.
              </p>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#2c6e49]"
              >
                Our Sustainability Story
              </Button>
            </div>
            <div className="md:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1617050318658-a9a3175e34cb?w=800&q=80"
                alt="Sustainability"
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Artisan Spotlight */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">
            Meet Our Artisans
          </h2>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
            Discover the skilled hands and creative minds behind our beautiful
            water hyacinth products.
          </p>

          <Carousel className="w-full max-w-5xl mx-auto">
            <CarouselContent>
              {[1, 2, 3].map((index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                  <div className="p-2">
                    <ArtisanSpotlight />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4" />
            <CarouselNext className="-right-4" />
          </Carousel>

          <div className="text-center mt-10">
            <Button className="bg-[#2c6e49] hover:bg-[#4c956c] text-white px-8">
              Meet All Artisans
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-[#f8f5f0]">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">
            What Our Customers Say
          </h2>
          <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
            Read about experiences from our satisfied customers around the
            world.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((index) => (
              <Card key={index} className="p-6 bg-white shadow-md">
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <svg
                        key={star}
                        className="w-5 h-5 text-yellow-500"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.799-2.034c-.784-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">
                    "The water hyacinth basket I purchased is absolutely
                    beautiful. The craftsmanship is exceptional, and I love
                    knowing that my purchase supports both environmental
                    conservation and local artisans."
                  </p>
                  <div className="flex items-center">
                    <img
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=customer${index}`}
                      alt="Customer"
                      className="w-10 h-10 rounded-full mr-4"
                    />
                    <div>
                      <p className="font-medium text-gray-800">Sarah Johnson</p>
                      <p className="text-sm text-gray-500">New York, USA</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-[#4c956c] text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
          <p className="mb-8 max-w-2xl mx-auto text-lg">
            Subscribe to our newsletter for exclusive offers, artisan stories,
            and updates on new products.
          </p>

          <div className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-grow px-4 py-3 rounded-l-md focus:outline-none text-gray-800"
            />
            <Button className="bg-[#e76f51] hover:bg-[#f4a261] text-white rounded-l-none">
              Subscribe
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#264653] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">EcoWoven</h3>
              <p className="mb-4">
                Sustainable water hyacinth crafts that blend beauty with
                purpose.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-white hover:text-[#e76f51]">
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </a>
                <a href="#" className="text-white hover:text-[#e76f51]">
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </a>
                <a href="#" className="text-white hover:text-[#e76f51]">
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Shop</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    All Products
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    Home Decor
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    Storage
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    Furniture
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    Accessories
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">About</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    Artisans
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    Sustainability
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    Press
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    FAQs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    Shipping & Returns
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#e76f51]">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center text-sm">
            <p>
              &copy; {new Date().getFullYear()} EcoWoven. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
