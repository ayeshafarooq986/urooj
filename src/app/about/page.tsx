import React from "react";

const AboutScreen = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <img
        src="/front.jpg"
        alt="AboutPage"
        width={200}
        height={200}
        className="mb-5 rounded-full shadow-xl"
      />
      <h1 className="text-4xl font-semibold">Learn More About Us</h1>
      <p className="mt-3 text-lg">We focus on clean code and modern web development practices.</p>
    </div>
  );
};

export default AboutScreen;
