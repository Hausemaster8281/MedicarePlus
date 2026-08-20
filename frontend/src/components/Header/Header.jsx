import React, { useEffect, useRef, useContext } from "react";
import { NavLink, Link } from "react-router-dom";
import { BiMenu, BiChevronRight } from "react-icons/bi";
import { FaStethoscope, FaUserMd, FaHeartbeat } from "react-icons/fa";
import { authContext } from "../../context/AuthContext";

const getNavLinks = (role) => {
  if (role === "doctor") {
    return [
      { path: "/home", display: "Home" },
      { path: "/doctors/profile/me", display: "Dashboard" },
    ];
  }
  if (role === "assistant" || role === "lab assistant") {
    return [
      { path: "/home", display: "Home" },
      { path: "/assistant/profile/me", display: "Dashboard" },
    ];
  }
  return [
    { path: "/home", display: "Home" },
    { path: "/doctors", display: "Find a Doctor" },
    { path: "/symptomchk", display: "Predict Disease" },
    { path: "/contact", display: "Contact" },
  ];
};

const Header = () => {
  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const { user, role, token } = useContext(authContext);

  const navLinks = getNavLinks(role);

  const handleStickyHeader = () => {
    const handleScroll = () => {
      if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
        headerRef.current?.classList.add("sticky__header", "glass-panel", "py-2");
        headerRef.current?.classList.remove("py-5");
      } else {
        headerRef.current?.classList.remove("sticky__header", "glass-panel", "py-2");
        headerRef.current?.classList.add("py-5");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  };

  useEffect(() => {
    const cleanup = handleStickyHeader();
    return cleanup;
  }, []);

  const toggleMenu = () => menuRef.current.classList.toggle("hidden");

  return (
    <header
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300 py-5 bg-white/50 backdrop-blur-sm border-b border-gray-100"
      ref={headerRef}
    >
      <div className="container">
        <div className="flex items-center justify-between">

          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 medical-gradient rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <FaHeartbeat className="text-white text-xl" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold font-outfit text-headingColor -mb-1">
                Medicare<span className="text-primaryColor">Plus</span>
              </span>
              <span className="text-[10px] font-medium tracking-widest text-textColor uppercase opacity-70">AI Diagnostics</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-10">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <NavLink
                    to={link.path}
                    className={(navClass) =>
                      `text-[15px] font-semibold transition-all duration-300 ${navClass.isActive
                        ? "text-primaryColor"
                        : "text-textColor hover:text-primaryColor"
                      }`
                    }
                  >
                    {link.display}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            {token && user ? (
              <Link
                to={`${role === "doctor" ? "/doctors/profile/me" : "/users/profile/me"}`}
                className="flex items-center gap-2 p-1 pr-3 rounded-full bg-gray-50 hover:bg-white border border-transparent hover:border-gray-200 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white shadow-sm">
                  <img src={user?.photo} className="w-full h-full object-cover" alt="" />
                </div>
                <span className="text-sm font-bold text-headingColor hidden lg:block">{user?.name}</span>
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="text-sm font-bold text-headingColor hover:text-primaryColor transition-colors px-4">
                  Login
                </Link>
                <Link to="/register" className="btn hidden sm:flex text-sm">
                  Get Started
                </Link>
              </div>
            )}

            <button onClick={toggleMenu} className="md:hidden text-2xl p-2 rounded-lg bg-gray-50 text-headingColor">
              <BiMenu />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div ref={menuRef} className="hidden fixed inset-0 bg-white z-[60] flex flex-col p-8 md:hidden">
        <div className="flex justify-between items-center mb-12">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 medical-gradient rounded-xl flex items-center justify-center">
              <FaHeartbeat className="text-white text-xl" />
            </div>
            <span className="text-xl font-bold font-outfit text-headingColor">MedicarePlus</span>
          </Link>
          <button onClick={toggleMenu} className="text-3xl">&times;</button>
        </div>
        <ul className="flex flex-col gap-6">
          {navLinks.map((link, index) => (
            <li key={index}>
              <Link onClick={toggleMenu} to={link.path} className="text-2xl font-bold text-headingColor flex items-center justify-between">
                {link.display}
                <BiChevronRight className="text-primaryColor" />
              </Link>
            </li>
          ))}
          <li className="mt-6">
            {!token && (
              <Link onClick={toggleMenu} to="/register" className="btn w-full">Join Now</Link>
            )}
          </li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
