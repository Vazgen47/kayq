import React, { useMemo, useState } from "react";
import logo from "./assets/logo.png";
import { NavLink } from "react-router-dom";
import { useBlogData } from "./context/Context";

const serviceCategories = [
  {
    title: "Բջջային լուծումներ",
    icon: "ri-smartphone-fill",
    items: ["iOS հավելվածներ", "Android հավելվածներ", "Flutter / RN"]
  },
  {
    title: "Վեբ լուծումներ",
    icon: "ri-computer-line",
    items: ["Full-stack (React/Node)", "E-commerce", "PWA"]
  },
  {
    title: "Դիզայն",
    icon: "ri-quill-pen-line",
    items: ["UI / UX դիզայն", "Գրաֆիկական դիզայն", "Motion Design"]
  }
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServiceOpen, setIsServiceOpen] = useState(false);

  // Ապահովության համար ստուգում ենք՝ արդյոք blogs-ը զանգված է
  const rawBlogs = useBlogData();
  const blogs = useMemo(() => (Array.isArray(rawBlogs) ? rawBlogs : []), [rawBlogs]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  return (
    <header className="sticky top-0 z-[999] w-full bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-[1700px] mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex-shrink-0">
          <img src={logo} alt="Logo" className="h-10 md:h-12 hover:scale-105 transition-transform" />
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10">
          <ul className="flex items-center gap-8 font-semibold text-gray-700">
            {/* Mega Menu Service */}
            <li
              className="relative py-7 cursor-pointer"
              onMouseEnter={() => setIsServiceOpen(true)}
              onMouseLeave={() => setIsServiceOpen(false)}
            >
              <button
                type="button"
                className={`flex items-center gap-1 transition-colors ${isServiceOpen ? "text-yellow-500" : "hover:text-yellow-500"}`}
                aria-haspopup="true"
                aria-expanded={isServiceOpen}
                onFocus={() => setIsServiceOpen(true)}
                onBlur={() => setIsServiceOpen(false)}
              >
                Ծառայություններ
                <i className={`ri-arrow-down-s-line transition-transform ${isServiceOpen ? "rotate-180" : ""}`}></i>
              </button>

              {isServiceOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[700px] bg-white shadow-2xl rounded-2xl p-8 grid grid-cols-3 gap-8 border border-gray-100">
                  {serviceCategories.map((cat, i) => (
                    <div key={i} className="space-y-4">
                      <h4 className="font-bold text-black flex items-center gap-2 text-base">
                        <i className={`${cat.icon} text-yellow-500 text-xl`}></i> {cat.title}
                      </h4>
                      <ul className="space-y-2">
                        {cat.items.map((item, j) => (
                          <li key={j} className="text-sm text-gray-500 hover:text-yellow-600 hover:translate-x-1 transition-all">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </li>

            <li><NavLink to="/about" className="hover:text-yellow-500 transition-colors">Մեր մասին</NavLink></li>

            {/* Blog Dropdown - Ուղղված հատված */}
            <li className="relative group py-7 cursor-pointer">
              <span className="hover:text-yellow-500 transition-colors">Բլոգ</span>
              {blogs.length > 0 && (
                <div className="absolute top-full left-0 hidden group-hover:block bg-white shadow-xl rounded-xl min-w-[220px] p-2 border border-gray-50">
                  {blogs.map((b, i) => (
                    <NavLink
                      key={i}
                      to={`/blogs/${b.name || b.id}`}
                      className="block px-4 py-3 text-sm font-medium hover:bg-yellow-50 hover:text-yellow-700 rounded-lg transition-colors"
                    >
                      {b.name || "Անուն չկա"}
                    </NavLink>
                  ))}
                </div>
              )}
            </li>
          </ul>

          <div className="flex items-center gap-6 border-l pl-10 border-gray-200">
            <div className="hidden xl:flex flex-col text-right">
              <span className="text-[10px] uppercase text-gray-400 font-bold tracking-widest">Կապ մեզ հետ</span>
              <a href="tel:+37477430886" className="text-[15px] font-black hover:text-yellow-500 transition-colors">
                +374 (77) 43-08-86
              </a>
              <br />
              <a href="tel:+37499430886" className="text-[15px] font-black hover:text-yellow-500 transition-colors">
                +374 (99) 43-08-86
              </a>
            </div>

            <NavLink
              to="/contact"
              className="flex items-center gap-2 bg-black text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all hover:bg-yellow-500 hover:text-black"
            >
              Անվճար առաջարկ
              <i className="ri-arrow-right-up-line"></i>
            </NavLink>
          </div>
        </nav>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={toggleMenu}
          className="lg:hidden text-2xl p-2"
          aria-label={isMenuOpen ? "Փակել մենյուն" : "Բացել մենյուն"}
          aria-expanded={isMenuOpen}
        >
          <i className={isMenuOpen ? "ri-close-line" : "ri-menu-3-line"}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-white ${
          isMenuOpen ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-8 flex flex-col gap-6">
          <NavLink to="/services" className="text-2xl font-black italic">Ծառայություններ</NavLink>
          <NavLink to="/about" className="text-2xl font-black italic">Մեր մասին</NavLink>
          <NavLink to="/blog" className="text-2xl font-black italic">Բլոգ</NavLink>
          <NavLink to="/contact" className="w-full bg-black text-white py-4 rounded-xl font-bold text-center">
            Ստանալ հաշվարկ
          </NavLink>
        </div>
      </div>
    </header>
  );
};

export default Header;
