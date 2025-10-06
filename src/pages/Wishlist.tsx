import { Navigate, Link } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useStore } from '@/store/useStore';
import { Heart, ShoppingCart } from 'lucide-react';
import { toast } from 'sonner';

const Wishlist = () => {
  const { user, wishlist, products, toggleWishlist, addToCart } = useStore();

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const wishlistItems = wishlist
    .map((id) => products.find((p) => p.id === id))
    .filter((p) => p !== undefined);

  const handleAddToCart = (productId: string) => {
    addToCart(productId);
    toast.success('Added to cart!');
  };

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16">
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <Heart className="h-16 w-16 text-muted-foreground mb-4" />
              <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
              <p className="text-muted-foreground mb-6">Save items you love for later</p>
              <Link to="/">
                <Button>Browse Products</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold">My Wishlist ({wishlistItems.length})</h1>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wishlistItems.map((product) => (
            <Card key={product.id} className="group overflow-hidden">
              <Link to={`/product/${product.id}`}>
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
              </Link>

              <CardContent className="p-4 space-y-3">
                <Link to={`/product/${product.id}`}>
                  <h3 className="line-clamp-2 font-semibold text-foreground group-hover:text-primary">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-2xl font-bold text-primary">
                    ₦{product.price.toLocaleString()}
                  </p>
                </Link>

                <div className="flex gap-2">
                  <Button
                    onClick={() => handleAddToCart(product.id)}
                    className="flex-1 gap-2"
                    disabled={product.stock === 0}
                  >
                    <ShoppingCart className="h-4 w-4" />
                    {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                  </Button>
                  <Button
                    variant="destructive"
                    size="icon"
                    onClick={() => {
                      toggleWishlist(product.id);
                      toast.success('Removed from wishlist');
                    }}
                  >
                    <Heart className="h-4 w-4 fill-current" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
