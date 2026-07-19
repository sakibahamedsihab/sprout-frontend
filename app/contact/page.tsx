import { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapPin, Mail, Phone, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Sprout",
  description: "Get in touch with the Sprout team for support or inquiries.",
};

export default function ContactPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-24">
      <div className="container mx-auto px-4 max-w-6xl">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-[var(--color-foreground)] mb-4">Get in Touch</h1>
          <p className="text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
            Have a question about a plant, need help with a transaction, or just want to say hi? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-[var(--color-foreground)] mb-6">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-[var(--color-primary-light)]/20 p-3 rounded-full text-[var(--color-primary)]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Address</h4>
                    <p className="text-gray-500 text-sm mt-1">123 Green Street<br />Botanica, NY 10001<br />United States</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[var(--color-primary-light)]/20 p-3 rounded-full text-[var(--color-primary)]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Email</h4>
                    <p className="text-gray-500 text-sm mt-1">support@sprout.com<br />hello@sprout.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[var(--color-primary-light)]/20 p-3 rounded-full text-[var(--color-primary)]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Phone</h4>
                    <p className="text-gray-500 text-sm mt-1">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-[var(--color-primary-light)]/20 p-3 rounded-full text-[var(--color-primary)]">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Business Hours</h4>
                    <p className="text-gray-500 text-sm mt-1">Mon - Fri: 9:00 AM - 6:00 PM EST<br />Sat - Sun: Closed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-[var(--color-foreground)] mb-8">Send us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
