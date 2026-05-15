
import Link from "next/link";

const Navbar = () => {
  return (
    <>
      <nav className="navbar grid grid-cols-2 items-center py-2 px-2 bg-background-secondary">
        <div className="container">
          <Link href="/" className="logo">
            App Logo
          </Link>
        </div>
        <ul className="nav-links flex gap-4 justify-end text-s px-4">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/about">About</Link>
          </li>
          <li>
            <Link href="/services">Services</Link>
          </li>
          <li>
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;