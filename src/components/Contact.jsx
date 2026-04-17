import React from "react";

import teamImg from "../assets/farmers1.PNG";
import investorImg from "../assets/process.PNG";

const teamMembers = [
  "Kennedy Gakuya",
  "Edwin Mosira",
  "Jonah Kihaka",
  "Stacy Wanjiru",
  "Samuel Seneni",
  "Moses Mbatiany",
  "Vincent Collins Kioko",
  "Jackson Mekubo",
  "John Gitau",
];

const TeamSection = () => {
  return (
    <section id="team" className="bg-white py-16 px-6 md:px-20">

      {/* HEADER */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-700">
          Our Team
        </h2>

        <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
          A passionate Kenyan student tech team building the future of the meat value chain.
        </p>
      </div>

      {/* ================= TEAM INTRO ================= */}
      <div className="grid md:grid-cols-2 gap-10 items-center mb-16">

        <img
          src={teamImg}
          alt="Fresh Meat Connect Team"
          className="rounded-2xl h-80 w-full object-cover shadow hover:scale-[1.03] transition"
        />

        <div>
          <h3 className="text-2xl font-bold text-blue-700 mb-5">
            Meet The Builders
          </h3>

          <div className="grid grid-cols-2 gap-3">

            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-xl px-4 py-3 text-sm font-medium text-gray-700 hover:shadow-md transition"
              >
                {member}
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* ================= FUNDING ASK ================= */}
      <div className="bg-blue-50 rounded-2xl p-8 md:p-10 shadow-sm mb-16">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h3 className="text-3xl font-bold text-blue-700 mb-4">
              Funding Ask
            </h3>

            <p className="text-gray-700 leading-relaxed mb-4">
              Fresh Meat Connect is raising
              <strong> KES 10 Million </strong>
              in seed funding in exchange for
              <strong> 15% equity</strong>.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              Capital will be deployed toward:
            </p>

            <ul className="text-gray-700 space-y-2 text-sm">
              <li>✔ Technology development</li>
              <li>✔ Farmer onboarding</li>
              <li>✔ Slaughterhouse partnerships</li>
              <li>✔ Compliance operations</li>
              <li>✔ Go-to-market growth</li>
            </ul>
          </div>

          <img
            src={investorImg}
            alt="Funding Opportunity"
            className="rounded-2xl h-72 w-full object-cover shadow hover:scale-[1.03] transition"
          />
        </div>

      </div>

      {/* ================= CTA ================= */}
      <div className="bg-blue-700 text-white rounded-2xl p-10 text-center">

        <h3 className="text-3xl md:text-4xl font-bold mb-4">
          Join Us in Transforming Kenya’s Meat Industry
        </h3>

        <p className="max-w-2xl mx-auto text-blue-100 mb-8">
          Invest in a scalable agri-tech platform creating transparency,
          efficiency, and recurring revenue across the value chain.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">

          <button className="bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
            Invest Now
          </button>

          <button className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-600 transition">
            Contact Us
          </button>

        </div>
      </div>

    </section>
  );
};

export default TeamSection;