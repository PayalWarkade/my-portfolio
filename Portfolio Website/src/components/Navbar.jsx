import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar(){

    const [menuOpen, setMenuOpen] = useState(false);
    return(
        <header className="sticky top-0 z-50 w-full border-b border-[#e8e0d5] bg-[#f8f5ef]/95 backdrop-blur-md">
          <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 lg:px-12">

<div className="flex items-center gap-8 md:flex">
  <a
  href="#home"
  className="text-sm text-[#51483f] transition-colors duration-300 hover:text-[#9b83ad]"
 > Home</a>
  

  <a href="#about" 
  className="text-sm text-[#51483f] transition-colors duration-300 hover:text-[#9b83ad]"
>
  About</a>

  <a href="#services"
  
  className="text-sm text-[#51483f] transition-colors duration-300 hover:text-[#9b83ad]"
>
    Services</a>


  <a href="#skills"
  className="text-sm text-[#51483f] transition-colors duration-300 hover:text-[#9b83ad]"
>
  Skills</a>
  <a href="#projects"
  
  className="text-sm text-[#51483f] transition-colors duration-300 hover:text-[#9b83ad]"
>
  Projects</a>

</div>

<a
  href="#contact"
  className="flex items-center gap-2 rounded-full bg-[#7c8060] px-6 py-3 text-sm text-white transition duration-300 hover:-translate-y-1 hover:bg-[#62674b]"
>
  Let's Talk
</a>

<button
  onClick={() => setMenuOpen(!menuOpen)}
  className="text-[#51483f] md:hidden"
  aria-label="Toggle navigation"
  aria-expanded={menuOpen}
>
  {menuOpen ? <X size={25} /> : <Menu size={25} />}
</button>
          </nav>
          {menuOpen && (
  <div className="flex flex-col gap-5 border-t border-[#e8e0d5] bg-[#f8f5ef] px-6 py-6 md:hidden">
    <a
  href="#home"
  onClick={() => setMenuOpen(false)}
  className="text-sm text-[#51483f] transition-colors duration-300 hover:text-[#9b83ad]"
>
  Home
</a>
    <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
    <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
    <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
    <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
    <a href="#contact" onClick={() => setMenuOpen(false)}>Let's Talk ↗</a>
  </div>
)}
        </header>
    );
}


export default Navbar;