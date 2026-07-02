"use client";

import { useState } from "react";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState("");

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("sent");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please check your connection and retry.");
    }
  }

  return (
    <div className="container-page py-20">
      <p className="eyebrow mb-4">Let&apos;s talk</p>
      <h1 className="font-display text-4xl md:text-5xl text-cream max-w-xl">
        Tell us what you&apos;re trying to move.
      </h1>

      <div className="mt-16 grid md:grid-cols-5 gap-12">
        <form onSubmit={handleSubmit} className="md:col-span-3 space-y-5">
          <div>
            <label htmlFor="name" className="text-sm text-slate">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full mt-2 bg-transparent border border-line rounded-sm px-4 py-3 text-cream focus:border-gold outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="email" className="text-sm text-slate">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full mt-2 bg-transparent border border-line rounded-sm px-4 py-3 text-cream focus:border-gold outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="phone" className="text-sm text-slate">
              Phone (optional)
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              className="w-full mt-2 bg-transparent border border-line rounded-sm px-4 py-3 text-cream focus:border-gold outline-none transition-colors"
            />
          </div>

          <div>
            <label htmlFor="message" className="text-sm text-slate">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={handleChange}
              className="w-full mt-2 bg-transparent border border-line rounded-sm px-4 py-3 text-cream focus:border-gold outline-none transition-colors resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="btn-gold disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send message"}
            {status !== "sending" && <ArrowUpRight size={16} />}
          </button>

          {status === "sent" && (
            <p className="text-gold text-sm mt-2">
              Thanks — we&apos;ll get back to you within a business day.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm mt-2" style={{ color: "#E07A5F" }}>
              {errorMsg}
            </p>
          )}
        </form>

        <div className="md:col-span-2 space-y-6">
          <div className="card-line p-6">
            <MapPin size={20} className="text-gold" />
            <p className="text-cream text-sm mt-4 leading-relaxed">
              Kamla Residency, 206, opp. Park no 2,
              <br />
              Sector 51, Gurugram, Haryana 122002
            </p>
          </div>
          <div className="card-line p-6">
            <Phone size={20} className="text-gold" />
            <a
              href="tel:+917480960000"
              className="text-cream text-sm mt-4 block hover:text-gold transition-colors"
            >
              07480 960000
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
