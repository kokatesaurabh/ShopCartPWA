import { useQuery } from "@tanstack/react-query";
import { Product } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface ProductGridProps {
  onAddToCart: (product: Product) => void;
}

export function ProductGrid({ onAddToCart }: ProductGridProps) {
  const { data: products = [], isLoading, error } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-destructive">Failed to load products. Please try again later.</p>
      </div>
    );
  }

  return (
    <section>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Featured Products</h2>
        <div className="flex space-x-2">
          <Button variant="outline" data-testid="filter-all">
            All Products
          </Button>
          <Button variant="ghost" data-testid="filter-electronics">
            Electronics
          </Button>
          <Button variant="ghost" data-testid="filter-fashion">
            Fashion
          </Button>
          <Button variant="ghost" data-testid="filter-home">
            Home
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {isLoading
          ? Array.from({ length: 8 }).map((_, index) => (
              <Card key={index} className="overflow-hidden">
                <Skeleton className="w-full h-48" />
                <CardContent className="p-4">
                  <Skeleton className="h-6 mb-2" />
                  <Skeleton className="h-4 mb-3 w-3/4" />
                  <div className="flex items-center justify-between mb-4">
                    <Skeleton className="h-8 w-20" />
                    <Skeleton className="h-4 w-16" />
                  </div>
                  <Skeleton className="h-10 w-full" />
                </CardContent>
              </Card>
            ))
          : products.map((product) => (
              <Card 
                key={product.id} 
                className="overflow-hidden hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
                data-testid={`product-card-${product.id}`}
              >
                <div className="relative">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                    data-testid={`product-image-${product.id}`}
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg mb-2" data-testid={`product-name-${product.id}`}>
                    {product.name}
                  </h3>
                  {product.description && (
                    <p className="text-muted-foreground text-sm mb-3" data-testid={`product-description-${product.id}`}>
                      {product.description}
                    </p>
                  )}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-primary" data-testid={`product-price-${product.id}`}>
                      ${parseFloat(product.price).toFixed(2)}
                    </span>
                    <div className="flex items-center space-x-1">
                      <div className="flex text-yellow-400">
                        ★★★★★
                      </div>
                      <span className="text-sm text-muted-foreground">(128)</span>
                    </div>
                  </div>
                  <Button
                    className="w-full"
                    onClick={() => onAddToCart(product)}
                    data-testid={`add-to-cart-${product.id}`}
                  >
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            ))}
      </div>
    </section>
  );
}
