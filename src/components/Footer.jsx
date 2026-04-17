import React from "react";

const Footer = () => {
  return (
    <footer id="contact" className="bg-blue-900 text-white pt-16 pb-8 px-6 md:px-20">

      {/* TOP GRID */}
      <div className="grid md:grid-cols-4 gap-10 border-b border-blue-700 pb-10">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold mb-4">
            Fresh Meat Connect
          </h2>

          <p className="text-blue-100 text-sm leading-relaxed">
            Transforming Kenya’s meat value chain through transparency,
            traceability, and digital market access.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-white">
            Quick Links
          </h3>

          <ul className="space-y-2 text-blue-100 text-sm">
            <li>
              <a href="#home" className="hover:text-white transition">
                Home
              </a>
            </li>

            <li>
              <a href="#about" className="hover:text-white transition">
                About
              </a>
            </li>

            <li>
              <a href="#solution" className="hover:text-white transition">
                Problem & Solution
              </a>
            </li>

            <li>
              <a href="#investors" className="hover:text-white transition">
                Investors
              </a>
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Contact
          </h3>

          <ul className="space-y-2 text-blue-100 text-sm">
            <li>Email: info@freshmeatconnect.co.ke</li>
            <li>Phone: +254 700 000 000</li>
            <li>Nairobi, Kenya</li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Connect
          </h3>

          <div className="space-y-2 text-blue-100 text-sm">
            <p>
              <a href="#" className="hover:text-white transition">
                LinkedIn
              </a>
            </p>

            <p>
              <a href="#" className="hover:text-white transition">
                Facebook
              </a>
            </p>

            <p>
              <a href="#" className="hover:text-white transition">
                Instagram
              </a>
            </p>

            <p>
              <a href="#" className="hover:text-white transition">
                WhatsApp
              </a>
            </p>
          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-blue-200">

        <p>
          © 2026 Fresh Meat Connect. All Rights Reserved.
        </p>

        <p>
          Built with Innovation in Kenya 🇰🇪
        </p>

      </div>

    </footer>
  );
};

export default Footer;