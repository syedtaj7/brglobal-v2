import { Express } from "express";
import { Server } from "http";
import { createServer } from "http";
import { insertContactSchema } from "../shared/schema";
import { config } from "dotenv";
import { storage } from "./storage";
import nodemailer from "nodemailer";

// Load environment variables
config();

// Configure nodemailer transporter with Gmail
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/contact", async (req, res) => {
    try {
      console.log("Received form data:", req.body);

      const contactData = insertContactSchema.parse(req.body);
      console.log("Validated contact data:", contactData);

      // Send email
      try {
        await transporter.sendMail({
          from: process.env.EMAIL_USER,
          to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
          replyTo: contactData.email,
          subject: `New Contact Form Submission from ${contactData.name}`,
          text: `
Name: ${contactData.name}
Email: ${contactData.email}
Service: ${contactData.service}
Message: ${contactData.message}
          `,
          html: `
<h3>New Contact Form Submission</h3>
<p><strong>Name:</strong> ${contactData.name}</p>
<p><strong>Email:</strong> ${contactData.email}</p>
<p><strong>Service:</strong> ${contactData.service}</p>
<p><strong>Message:</strong></p>
<p>${contactData.message}</p>
          `,
        });

        res.json({
          success: true,
          message: "Contact form submitted successfully and email sent",
        });
      } catch (emailError) {
        console.error("Error sending email:", emailError);
        res.status(500).json({
          error: "Failed to send email",
          details:
            "There was an error sending your message. Please try again later.",
        });
      }
    } catch (error) {
      console.error("Validation error details:", error);
      res.status(400).json({
        error: "Invalid submission",
        details: error instanceof Error ? error.message : "Unknown error",
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
