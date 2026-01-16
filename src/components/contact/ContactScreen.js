"use client";
import ContactForm from "./ContactForm";

export default function ContactScreen() {
  return (
    <section className="p-6 bg-gray-50 min-h-[80vh]">
      <div className="max-w-5xl mx-auto grid gap-8">
        <header className="text-center">
          <h1 className="text-2xl font-bold">Contact Us</h1>
          <p className="text-gray-600">We’d love to hear from you. Please fill out the form below.</p>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Left: form */}
          <ContactForm />

          {/* Right: address / details */}
          <div className="bg-white border rounded-xl p-4 shadow-sm space-y-3">
            <h2 className="font-semibold">Our Shop</h2>
            <p>13-B Johar Town,Lahore</p>
            <p><strong>Phone:</strong> 03494742831</p>
            <p><strong>Email:</strong> urbangeneralstore13@gmail.com</p>
            <p><strong>Hours:</strong> Mon–Sat 9am – 7pm</p>
          </div>
        </div>
      </div>
    </section>
  );
}
