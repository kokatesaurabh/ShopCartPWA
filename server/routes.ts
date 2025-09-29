import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { checkoutSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all products
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  // Checkout endpoint
  app.post("/api/checkout", async (req, res) => {
    try {
      const checkoutData = checkoutSchema.parse(req.body);
      
      // Calculate total
      const total = checkoutData.items.reduce((sum, item) => 
        sum + (item.price * item.quantity), 0
      );

      // Create order
      const order = await storage.createOrder({
        items: JSON.stringify(checkoutData.items),
        total: total.toFixed(2),
        status: "confirmed"
      });

      res.json({ 
        success: true, 
        orderId: order.id,
        message: "Order placed successfully" 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          message: "Invalid checkout data", 
          errors: error.errors 
        });
      } else {
        console.error("Error processing checkout:", error);
        res.status(500).json({ message: "Failed to process checkout" });
      }
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
