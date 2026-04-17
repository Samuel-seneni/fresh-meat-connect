import React, { useState, useEffect } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  const sections = [
    "home",
    "about",
    "solution",
    "value",
    "business",
    "financial",
    "contact",
  ];

  useEffect(() => {
    const observers = [];

    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (!section) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActive(id);
            }
          });
        },
        {
          threshold: 0.6, // section must be 60% visible
        }
      );

      observer.observe(section);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  const linkClass = (id) =>
    `hover:text-blue-600 transition ${
      active === id ? "text-blue-600 font-semibold" : "text-gray-700"
    }`;

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          
          {/* LOGO */}
          <h1 className="text-xl md:text-2xl font-bold text-blue-700">
            Fresh Meat Connect
          </h1>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center space-x-8 font-medium">
            <a href="#home" className={linkClass("home")}>Home</a>
            <a href="#about" className={linkClass("about")}>About</a>
            <a href="#solution" className={linkClass("solution")}>Problem & Solution</a>
            <a href="#value" className={linkClass("value")}>Value Proposition</a>
            <a href="#business" className={linkClass("business")}>Business Model</a>
            <a href="#financial" className={linkClass("financial")}>Financials</a>
            <a href="#contact" className={linkClass("contact")}>Contact</a>
          </div>

          {/* MOBILE BUTTON */}
          <div className="md:hidden">
            <button onClick={() => setOpen(!open)} className="text-2xl">
              {open ? "✖" : "☰"}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-4 font-medium">
          <a href="#home" className={linkClass("home")}>Home</a>
          <a href="#about" className={linkClass("about")}>About</a>
          <a href="#solution" className={linkClass("solution")}>Problem & Solution</a>
          <a href="#value" className={linkClass("value")}>Value Proposition</a>
          <a href="#business" className={linkClass("business")}>Business Model</a>
          <a href="#financial" className={linkClass("financial")}>Financials</a>
          <a href="#contact" className={linkClass("contact")}>Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;