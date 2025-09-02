import React from "react";

const Hero = () => {
    const cards = [
        { title: "Card 1", text: "This is the first card." },
        { title: "Card 2", text: "This is the second card." },
        { title: "Card 3", text: "This is the third card." },
        { title: "Card 4", text: "This is the fourth card." },
        { title: "Card 5", text: "This is the fifth card." },
        { title: "Card 6", text: "This is the sixth card." },
      ];
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <main className="flex-grow flex items-center justify-center bg-gray-100 pt-28 px-4">
        <div className="max-w-3xl text-center">
          <h2 className="text-black text-4xl md:text-6xl mb-4">
            Hello in my app
          </h2>
          <p className="text-black text-lg md:text-xl">
            Build modern web apps with
            <strong> {" "}React + Tailwind CSS</strong>.
          </p>
        </div>
   
        
      </main>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 bg-gray-100    ">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="bg-white shadow-lg rounded-2xl p-10 hover:shadow-xl transition"
          >
            <h3 className="text-xl font-semibold text-blue-600 mb-2">
              {card.title}
            </h3>
            <p className="text-gray-600">{card.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;
