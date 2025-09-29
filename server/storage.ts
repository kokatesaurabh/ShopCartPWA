import { type Product, type InsertProduct, type Order, type InsertOrder } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  createOrder(order: InsertOrder): Promise<Order>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private orders: Map<string, Order>;

  constructor() {
    this.products = new Map();
    this.orders = new Map();
    this.seedProducts();
  }

  private seedProducts() {
    const seedProducts: Product[] = [
      {
        id: "1",
        name: "Premium Wireless Headphones",
        price: "199.99",
        imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        description: "High-quality sound with noise cancellation",
        category: "Electronics"
      },
      {
        id: "2",
        name: "MacBook Pro 14\"",
        price: "1999.99",
        imageUrl: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        description: "M2 chip, 16GB RAM, 512GB SSD",
        category: "Electronics"
      },
      {
        id: "3",
        name: "Apple Watch Series 9",
        price: "399.99",
        imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        description: "GPS, 45mm, Midnight Aluminum",
        category: "Electronics"
      },
      {
        id: "4",
        name: "Canon EOS R5",
        price: "3899.99",
        imageUrl: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        description: "45MP Full-Frame Mirrorless Camera",
        category: "Electronics"
      },
      {
        id: "5",
        name: "iPhone 15 Pro",
        price: "1199.99",
        imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        description: "256GB, Titanium, A17 Pro chip",
        category: "Electronics"
      },
      {
        id: "6",
        name: "JBL Charge 5",
        price: "179.99",
        imageUrl: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        description: "Portable Bluetooth speaker, IP67 rated",
        category: "Electronics"
      },
      {
        id: "7",
        name: "PlayStation 5",
        price: "499.99",
        imageUrl: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        description: "Next-gen gaming console with controller",
        category: "Gaming"
      },
      {
        id: "8",
        name: "iPad Pro 12.9\"",
        price: "1099.99",
        imageUrl: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        description: "M2 chip, 128GB, Wi-Fi + Cellular",
        category: "Electronics"
      }
    ];

    seedProducts.forEach(product => {
      this.products.set(product.id, product);
    });
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const product: Product = { 
      ...insertProduct, 
      id,
      description: insertProduct.description ?? null,
      category: insertProduct.category ?? null
    };
    this.products.set(id, product);
    return product;
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = { 
      ...insertOrder, 
      id,
      status: insertOrder.status ?? "pending"
    };
    this.orders.set(id, order);
    
    // Log order to console as requested
    console.log("New order created:", {
      orderId: id,
      items: JSON.parse(insertOrder.items),
      total: insertOrder.total,
      status: insertOrder.status
    });
    
    return order;
  }
}

export const storage = new MemStorage();
