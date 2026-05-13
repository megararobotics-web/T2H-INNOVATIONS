import { useState } from "react";
import "./CustomerSupport.css"; // external CSS
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function CustomerSupport() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      q: "What is Netravaad?",
      a: "Netravaad is an innovative assistive communication device designed to help individuals with speech impairments communicate effectively. It provides real-time voice output for typed or pre-set text commands.",
    },
    {
      q: "Who can benefit from Netravaad?",
      a: "Netravaad is ideal for individuals with speech disabilities caused by conditions such as ALS, cerebral palsy, stroke, or other neurological disorders. It empowers them to express themselves and engage in daily conversations.",
    },
    {
      q: "How does Netravaad work?",
      a: "The device uses a keyboard interface or touchscreen input for users to type messages. It then converts the text into speech using advanced text-to-speech technology.",
    },
    {
      q: "Is Netravaad portable?",
      a: "Yes, Netravaad is designed to be lightweight and portable, allowing users to carry and use it conveniently in various settings like home, school, or work.",
    },
    {
      q: "Does Netravaad support multiple languages?",
      a: "Currently, Netravaad supports English, Hindi, Tamil, Malayalam, and more. Additional languages can be integrated upon request, depending on user requirements.",
    },
    {
      q: "What makes Netravaad unique?",
      a: "Netravaad stands out for its user-friendly design, customizable voice options, and integration with assistive technologies, providing seamless communication solutions for speech-impaired individuals.",
    },
    {
      q: "Can Netravaad be connected to other devices?",
      a: "Yes, Netravaad can be integrated with smartphones, computers, and smart home devices, making it versatile for communication and daily living activities.",
    },
    {
      q: "How do I purchase Netravaad?",
      a: "To purchase Netravaad, you can contact us through our website or request a demo to understand the device better. Visit our website for more details.",
    },
    {
      q: "Does Netravaad come with a warranty?",
      a: "Yes, Netravaad comes with a one-year warranty covering manufacturing defects.",
    },
    {
      q: "Is technical support available?",
      a: "We offer 24/7 technical support to ensure smooth operation of your Netravaad device. You can contact us via our helpline or email for assistance.",
    },
  ];

  return (
    <div>

<Header/>
    <div className="support-container1">
      {/* Header */}
      <header className="support-header1">
        <h1>Customer Support</h1>
        <p>Your reliable help center for all Netravaad queries</p>
      </header>

      {/* Contact Info */}
      <section className="contact-section1">
        <div className="contact-card1">
          <span className="contact-icon">📧</span>
          <div>
            <h3>Email Us</h3>
            <p>support@t2hinnovations.com</p>
          </div>
        </div>
        <div className="contact-card1">
          <span className="contact-icon1">⏰</span>
          <div>
            <h3>Working Hours</h3>
            <p>Mon - Sat: 9AM - 6PM</p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((item, index) => (
            <div key={index} className="faq-item">
              <button
                className={`faq-question ${
                  openFAQ === index ? "active" : ""
                }`}
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              >
                {item.q}
                <span className="faq-toggle">
                  {openFAQ === index ? "−" : "+"}
                </span>
              </button>
              {openFAQ === index && (
                <div className="faq-answer">{item.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
    <Footer/>
        </div>
  );
}
