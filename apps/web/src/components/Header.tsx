import { Link } from "react-router";

function Header() {
  return (
    <header className="flex items-center gap-5 border-b px-6 py-4">
      <Link to="/" className="bg-amber-200 text-red-600">
        Home
      </Link>
      <Link to="/cart" className="bg-amber-200 text-red-600">
        Cart
      </Link>
    </header>
  );
}
export default Header;
