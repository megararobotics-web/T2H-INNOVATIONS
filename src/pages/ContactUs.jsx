import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import "./ContactUs.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

const ContactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  number: z.string().min(6, "Enter a valid number"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function ContactForm() {
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(ContactSchema),
  });

  const onSubmit = async (data) => {
    const templateParams = {
      name: data.name,
      email: data.email,
      number: data.number,
      message: data.message,
    };

    try {
      await emailjs.send(
        "service_b716cv5",   // replace with your EmailJS service ID
        "template_vbh8med",  // replace with your EmailJS template ID
        templateParams,
        "oN0LFrTPaQE7V18CF"    // replace with your EmailJS public key
      );
      setSuccess(true);
      reset();
    } catch (error) {
      console.error("Email send error:", error);
      alert("Failed to send message. Please try again later.");
    }
  };

  return (
    <div>
      <Header />

      <div className="contact-container">
        <div className="contact-info-panel">
          <span className="contact-eyebrow">Get in touch</span>
          <h1>Let's build useful robotics together.</h1>
          <p>
            Reach out for product enquiries, collaborations, demos, or support.
            The T2H Innovations team will get back to you soon.
          </p>

          <div className="contact-info-list">
            <div className="contact-info-item">
              <span><Mail size={20} /></span>
              <div>
                <strong>Email</strong>
                <p>contact@megararobotics.com</p>
              </div>
            </div>
            <div className="contact-info-item">
              <span><Phone size={20} /></span>
              <div>
                <strong>Phone</strong>
                <p>Share your number and we will call back.</p>
              </div>
            </div>
            <div className="contact-info-item">
              <span><MapPin size={20} /></span>
              <div>
                <strong>Location</strong>
                <p>HuT Labs, Amritapuri, Vallikavu, Kerala 690525</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-card">
          <div className="contact-card-heading">
            <MessageCircle size={26} />
            <h2 className="contact-title">Contact Us</h2>
          </div>

          {success ? (
            <div className="success-message">
              Your message has been sent successfully.
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Your Name"
                  {...register("name")}
                  className="form-input"
                />
                {errors.name && (
                  <p className="error-text">{errors.name.message}</p>
                )}
              </div>

              <div className="form-group">
                <input
                  type="email"
                  placeholder="Your Email"
                  {...register("email")}
                  className="form-input"
                />
                {errors.email && (
                  <p className="error-text">{errors.email.message}</p>
                )}
              </div>

              <div className="form-group">
                <input
                  type="tel"
                  placeholder="Mobile No"
                  {...register("number")}
                  className="form-input"
                />
                {errors.number && (
                  <p className="error-text">{errors.number.message}</p>
                )}
              </div>

              <div className="form-group">
                <textarea
                  placeholder="Your Message"
                  rows="4"
                  {...register("message")}
                  className="form-textarea"
                />
                {errors.message && (
                  <p className="error-text">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="contact-button"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
