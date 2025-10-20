import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv"
dotenv.config()

const app = express();
app.use(express.json());
app.use(cors());

app.post("/send", async (req, res) => {
  const { name, email, message, to } = req.body; // "to" = owner email

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD
      }
    });

    await transporter.sendMail({
      from: email,
      to,
      subject: "New Form Submission",
      text: `From: ${name}\nEmail: ${email}\nMessage: ${message}`
    });

    res.json({ success: true, message: "Email sent!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error sending email" });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
