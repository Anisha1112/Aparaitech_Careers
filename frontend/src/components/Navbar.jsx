import Logo from "../assets/ALogo.png";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Services", id: "services" },
  { name: "Projects", id: "projects" },
  { name: "Contact", id: "contact" },
];

const Navbar = () => {

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur z-50">

      <div className="flex justify-between items-center px-6 py-3">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={Logo} className="h-10" />
          <h1 className="font-bold text-xl">Aparaitech</h1>
        </div>

        {/* Menu */}
        <div className="flex gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-gray-700 hover:text-blue-600"
            >
              {item.name}
            </button>
          ))}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;