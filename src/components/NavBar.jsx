import { navItems } from "../constants";

const NavBar = () => {
  const scrollToContact = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full flex-center fixed z-50 top-0 left-0 md:p-0 px-5">
      <div className="container md:my-10 my-5 flex items-center justify-between">
        <img
          src="/images/logo.png"
          alt="logo"
          className="md:size-12 size-10 object-cover object-center"
        />
        <div className="md:flex items-center gap-2 hidden">
          {navItems.map((item, index) => (
            <a
              key={index}
              className="nav-link gradient-title text-lg px-4 py-2 rounded-full transition-all duration-300"
              href={item.href}
            >
              {item.name}
            </a>
          ))}
          <div className="flex items-center gap-4 ml-4">
            <a
              href="/My-Resume.pdf"
              download
              className="bg-blue-300 hover:bg-pink-100 text-white-50 font-semibold py-2 px-5 rounded-full shadow-lg transition-colors duration-300 text-base"
            >
              Download CV
            </a>
            <a
              href="#contact"
              onClick={scrollToContact}
              className="bg-pink-100 hover:bg-blue-300 text-white-50 font-semibold py-2 px-5 rounded-full shadow-lg transition-colors duration-300 text-base"
            >
              Hire Me
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
