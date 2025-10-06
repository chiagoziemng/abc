import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import Footer from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import AdCarousel from '@/components/AdCarousel';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Truck, Shield, Award, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const { products, heroTitle, heroSubtitle, adBanners, brands } = useStore();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [timeLeft, setTimeLeft] = useState(3600); // 1 hour in seconds

  // Countdown timer for flash sale
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const featuredProducts = products.filter((p) => p.featured);
  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  // Get latest 6 products (by id for demo)
  const newProducts = [...products].reverse().slice(0, 6);
  
  // Flash sale products (first 4 featured)
  const flashSaleProducts = featuredProducts.slice(0, 4);

  // Hero ads and sidebar ads
  const heroAds = adBanners.filter((ad) => ad.position === 'hero');
  const sidebarAds = adBanners.filter((ad) => ad.position === 'sidebar');

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4">
        {/* Hero Carousel */}
        <section className="py-6">
          <AdCarousel ads={heroAds} />
        </section>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* Flash Sale Section */}
            <section className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-3xl font-bold flex items-center gap-2">
                    <Clock className="w-8 h-8 text-primary" />
                    Flash Sale
                  </h2>
                  <p className="text-muted-foreground">Deals ending soon!</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">Time Left</p>
                  <div className="text-3xl font-bold text-primary tabular-nums">
                    {formatTime(timeLeft)}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {flashSaleProducts.map((product) => (
                  <div key={product.id} className="relative">
                    <Badge className="absolute top-2 right-2 z-10 bg-destructive">
                      -20%
                    </Badge>
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </section>

            {/* Trust Badges */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                <Truck className="w-8 h-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">Fast Delivery</h3>
                  <p className="text-sm text-muted-foreground">Lagos & Abuja 1-2 days</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                <Shield className="w-8 h-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">Secure Payment</h3>
                  <p className="text-sm text-muted-foreground">100% protected</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                <Award className="w-8 h-8 text-primary flex-shrink-0" />
                <div>
                  <h3 className="font-semibold">Quality Products</h3>
                  <p className="text-sm text-muted-foreground">Verified sellers</p>
                </div>
              </div>
            </section>

            {/* New Products */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold">New Arrivals</h2>
                <Link to="/">
                  <Button variant="ghost">View All</Button>
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {newProducts.map((product) => (
                  <div key={product.id} className="relative">
                    <Badge className="absolute top-2 left-2 z-10 bg-secondary">
                      NEW
                    </Badge>
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </section>

            {/* All Products by Category */}
            <section>
              <h2 className="text-3xl font-bold mb-6">Shop by Category</h2>
              <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
                <TabsList className="mb-6 flex flex-wrap h-auto gap-2">
                  <TabsTrigger value="all">All Products</TabsTrigger>
                  <TabsTrigger value="fashion">Fashion</TabsTrigger>
                  <TabsTrigger value="electronics">Electronics</TabsTrigger>
                  <TabsTrigger value="groceries">Groceries</TabsTrigger>
                  <TabsTrigger value="home">Home & Living</TabsTrigger>
                  <TabsTrigger value="beauty">Beauty</TabsTrigger>
                </TabsList>

                <TabsContent value={selectedCategory}>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </section>

            {/* Brands Section */}
            <section>
              <h2 className="text-3xl font-bold mb-6">Shop by Brand</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {brands.map((brand) => (
                  <Link
                    key={brand.id}
                    to={`/?brand=${brand.id}`}
                    className="border rounded-lg p-4 hover:shadow-lg transition-shadow bg-card group"
                  >
                    <div className="aspect-square rounded-lg overflow-hidden mb-2 bg-muted/50 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="w-full h-full object-contain p-2"
                      />
                    </div>
                    <p className="text-center font-semibold text-sm">{brand.name}</p>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Ads */}
          <aside className="lg:col-span-1 space-y-4">
            <div className="sticky top-20 space-y-4">
              {sidebarAds.map((ad) => (
                <div
                  key={ad.id}
                  className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg p-6 text-center animate-fade-in"
                >
                  <h3 className="font-bold text-lg mb-2">{ad.title}</h3>
                  <p className="text-sm text-muted-foreground">{ad.description}</p>
                  <Button className="mt-4 w-full">Shop Now</Button>
                </div>
              ))}
              
              {/* Engaging text */}
              <div className="bg-gradient-to-br from-secondary to-primary text-primary-foreground rounded-lg p-6 text-center">
                <p className="text-xl font-bold mb-2">Oya Score Big!</p>
                <p className="text-sm mb-4">Your Exclusive Splash Sale</p>
                <p className="text-2xl font-bold">₦2000 Off</p>
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}
