import React from "react";

export default function ContactPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center">
      <img
        src="/front.jpg"
        alt="ContactPage"
        width={200}
        height={200}
        className="mb-5 rounded-full shadow-lg"
      />
      <h1 className="text-4xl font-bold">Get in Touch</h1>
      <p className="mt-3 text-md">We would love to hear from you — drop us a message anytime!</p>
    </main>
  );
}
