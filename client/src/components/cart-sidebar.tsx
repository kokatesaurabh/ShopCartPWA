import { CartItem } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { X, Plus, Minus, Trash2, ShoppingCart } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  cartTotal: number;
}

export function CartSidebar({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  cartTotal
}: CartSidebarProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const checkoutMutation = useMutation({
    mutationFn: async (checkoutData: { items: CartItem[] }) => {
      const response = await apiRequest("POST", "/api/checkout", checkoutData);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Order Placed Successfully!",
        description: `Order ID: ${data.orderId}. Thank you for shopping with us.`,
      });
      onClearCart();
      onClose();
    },
    onError: (error) => {
      toast({
        title: "Checkout Failed",
        description: "Please try again later.",
        variant: "destructive",
      });
      console.error("Checkout error:", error);
    },
  });

  const handleCheckout = () => {
    if (cart.length === 0) return;
    checkoutMutation.mutate({ items: cart });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm" 
        onClick={onClose}
        data-testid="cart-overlay"
      />
      
      {/* Cart Panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-background shadow-2xl" data-testid="cart-panel">
        <div className="flex h-full flex-col">
          {/* Cart Header */}
          <div className="flex items-center justify-between border-b border-border p-4">
            <h2 className="text-lg font-semibold" data-testid="cart-title">Shopping Cart</h2>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose}
              data-testid="close-cart"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {cart.length === 0 ? (
              <div className="text-center py-12" data-testid="empty-cart">
                <ShoppingCart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Your cart is empty</p>
                <p className="text-sm text-muted-foreground mt-1">Add some products to get started</p>
              </div>
            ) : (
              <div className="space-y-4" data-testid="cart-items">
                {cart.map((item) => (
                  <div 
                    key={item.id} 
                    className="border border-border rounded-lg p-4"
                    data-testid={`cart-item-${item.id}`}
                  >
                    <div className="flex items-center space-x-4">
                      <img 
                        src={item.imageUrl} 
                        alt={item.name} 
                        className="w-16 h-16 object-cover rounded-lg"
                        data-testid={`cart-item-image-${item.id}`}
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-sm" data-testid={`cart-item-name-${item.id}`}>
                          {item.name}
                        </h3>
                        <p className="text-primary font-semibold" data-testid={`cart-item-price-${item.id}`}>
                          ${item.price.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="w-8 h-8"
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          data-testid={`decrease-quantity-${item.id}`}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span 
                          className="w-8 text-center text-sm font-medium"
                          data-testid={`cart-item-quantity-${item.id}`}
                        >
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="w-8 h-8"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          data-testid={`increase-quantity-${item.id}`}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:text-destructive"
                        onClick={() => onRemoveItem(item.id)}
                        data-testid={`remove-item-${item.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Cart Footer */}
          {cart.length > 0 && (
            <div className="border-t border-border p-4 space-y-4">
              <div className="flex justify-between items-center text-lg font-semibold">
                <span>Total:</span>
                <span className="text-primary" data-testid="cart-total">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
              
              <Button
                className="w-full"
                onClick={handleCheckout}
                disabled={checkoutMutation.isPending}
                data-testid="checkout-button"
              >
                {checkoutMutation.isPending ? "Processing..." : "Proceed to Checkout"}
              </Button>
              
              <Button 
                variant="outline" 
                className="w-full"
                onClick={onClose}
                data-testid="continue-shopping"
              >
                Continue Shopping
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
