"use client";
import { useState } from "react";

function IconLocation() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconGitHub() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const contactDetails = [
  {
    icon: <IconLocation />,
    content: <span className="text-[0.88rem] text-gray-500">Chicago, IL</span>,
  },
  {
    icon: <IconMail />,
    content: (
      <a
        href="mailto:francisco.gonz0906@gmail.com"
        className="text-[0.88rem] text-accent hover:underline"
      >
        francisco.gonz0906@gmail.com
      </a>
    ),
  },
  {
    icon: <IconPhone />,
    content: <span className="text-[0.88rem] text-gray-500">219-240-9052</span>,
  },
  {
    icon: <IconGitHub />,
    content: (
      <a
        href="https://github.com/fgonza23"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[0.88rem] text-accent hover:underline"
      >
        github.com/fgonza23
      </a>
    ),
  },
  {
    icon: <IconLinkedIn />,
    content: (
      <a
        href="https://linkedin.com/in/francisco-gonzalez-0906"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[0.88rem] text-accent hover:underline"
      >
        linkedin.com/in/francisco-gonzalez-0906
      </a>
    ),
  },
];

const inputClass =
  "w-full px-[0.9rem] py-[0.65rem] border border-gray-300 rounded-lg bg-white text-gray-900 text-[0.9rem] font-sans placeholder-gray-400 focus:outline-none focus:border-accent transition-colors";

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-gray-50 px-10 py-20">
      <span className="block text-[0.75rem] uppercase tracking-[0.08em] text-gray-500 mb-2">
        Contact
      </span>
      <h2 className="font-serif text-[2.2rem] leading-[1.15] mb-12 text-gray-900">
        Let&apos;s work together.
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h3 className="font-serif text-2xl mb-4 text-gray-900">
            Open to opportunities
          </h3>
          <p className="text-[0.9rem] text-gray-500 leading-[1.7] mb-6">
            Whether you have a role in mind, a project to build, or just want
            to connect — I&apos;d love to hear from you. Based in Chicago, open
            to remote.
          </p>
          <div className="space-y-3">
            {contactDetails.map((detail, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-pale flex items-center justify-center text-accent shrink-0">
                  {detail.icon}
                </div>
                {detail.content}
              </div>
            ))}
          </div>
        </div>

        <div>
          {submitted ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-16">
              <div className="w-16 h-16 rounded-full bg-accent-pale flex items-center justify-center text-accent text-2xl mb-4">
                ✓
              </div>
              <h3 className="font-serif text-xl text-gray-900 mb-2">
                Message sent!
              </h3>
              <p className="text-[0.9rem] text-gray-500">
                Thanks for reaching out. I&apos;ll get back to you soon.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[0.78rem] uppercase tracking-[0.05em] text-gray-500 mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-[0.78rem] uppercase tracking-[0.05em] text-gray-500 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div>
                <label className="block text-[0.78rem] uppercase tracking-[0.05em] text-gray-500 mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  placeholder="Tell me about your project or opportunity..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  rows={5}
                  className={`${inputClass} resize-vertical`}
                />
              </div>
              <button
                type="submit"
                className="w-full py-[0.85rem] rounded-full bg-accent text-white text-[0.9rem] font-medium hover:opacity-90 transition-opacity cursor-pointer border-none font-sans"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
