"use client";
import Header from "../../components/header";
import useContactForm from "../../hooks/useContactForm";
import { useState } from "react";

export default function Contact() {
  const { values, errors, handleChange, handleSubmit } = useContactForm();
  const [showNotification, setShowNotification] = useState(false);


  const onSubmit = (e: React.FormEvent) => {
    const result = handleSubmit(e);

    setTimeout(() => setShowNotification(false), 3000);
    if (
      values.name.trim() &&
      values.email.trim() &&
      /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(values.email) &&
      values.message.trim()
    ) {
      setShowNotification(true);
    }
    return result;
  };

  return (
    <>
      <Header />
      <main className="p-4 max-w-xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-700 mb-4">Contact Us</h1>
        <p className="mb-6 text-gray-700">
          Have questions or want to get in touch? Fill out the form below or reach us directly!
        </p>
        {showNotification && (
          <div className="mb-4 px-4 py-3 rounded bg-green-100 text-green-800 border border-green-300 text-center transition">
            Contact details submitted successfully!
          </div>
        )}
        <section className="bg-white rounded-lg shadow p-6 mb-8">
          <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200 ${errors.name ? "border-red-500" : ""}`}
                placeholder="Your Name"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200 ${errors.email ? "border-red-500" : ""}`}
                placeholder="you@email.com"
              />
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={values.message}
                onChange={handleChange}
                className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200 ${errors.message ? "border-red-500" : ""}`}
                placeholder="How can we help you?"
              />
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white font-semibold px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </section>
        <section className="bg-blue-50 rounded-lg p-4 shadow text-gray-700">
          <h2 className="text-lg font-semibold text-blue-800 mb-2">Other ways to reach us:</h2>
          <ul className="space-y-1">
            <li>
              <span className="font-medium">Email:</span> support@test.com
            </li>
            <li>
              <span className="font-medium">Phone:</span> +1 (555) 123-4567
            </li>
            <li>
              <span className="font-medium">Address:</span> 123 Main St, Cityville, USA
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}