import express from "express";
import serverless from "serverless-http";
import nodemailer from "nodemailer";
import { z } from "zod";
const insertContactSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    service: z.string().min(1, "Please select a service"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});
const app = express();
app.use(express.json());
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
    },
});
app.post("/api/contact", async (req, res) => {
    try {
        console.log("Received form data:", req.body);
        const contactData = insertContactSchema.parse(req.body);
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER,
            replyTo: contactData.email,
            subject: `New Contact Form Submission from ${contactData.name}`,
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
    }
    catch (error) {
        console.error("Error:", error);
        res.status(400).json({
            error: "Invalid submission",
            details: error instanceof Error ? error.message : "Unknown error",
        });
    }
});
export const handler = serverless(app);
