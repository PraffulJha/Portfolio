import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { insertMessageSchema } from "@shared/schema";
import { z } from "zod";
import {sendContactEmail, sendMailContactEmail} from "./email";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Add logging middleware for API routes
  app.use("/api", (req, res, next) => {
    console.log(`[API Request] ${req.method} ${req.path}`);
    next();
  });

  app.post("/api/messages", async (req, res) => {
    try {
      console.log("[API] Received message request:", req.body);
      const input = insertMessageSchema.parse(req.body);

      // Save to DB
      const message = await storage.createMessage(input);

      // Send emails
      try {
        await sendMailContactEmail({
          name: input.name,
          email: input.email,
          message: input.message,
        });
        console.log("[API] Emails sent successfully");
      } catch (emailErr) {
        // Don't fail the request if email fails — just log it
        console.error("[API] Failed to send email:", emailErr);
      }

      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        console.error("[API] Validation error:", err.errors);
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join("."),
        });
      }
      console.error("[API] Error in POST /api/messages:", err);
      return res.status(500).json({ message: "Internal server error" });
    }
  });
  return httpServer;
}
