import React from "react";

function HomePage() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center">
      <img
        src="/front.jpg"
        alt="Homepage"
        width={200}
        height={200}
        className="rounded-full mb-5 shadow-md"
      />
      <h2 className="text-4xl font-extrabold">Hello! This is the Home Page</h2>
      <p className="mt-3 text-base">Enjoy exploring our simple Next.js 15 website built with TailwindCSS.</p>
    </section>
  );
}

export default HomePage;
