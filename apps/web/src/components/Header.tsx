import { Link } from "react-router";
import useCartStore from "../store/cartStore";

function Header() {
  const itemCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-lg font-bold">
          Mini E-commerce Shop
        </Link>
        <Link to="/cart" className="font-medium hover:underline">
          Cart ({itemCount})
        </Link>
      </nav>
    </header>
  );
}

export default Header;
