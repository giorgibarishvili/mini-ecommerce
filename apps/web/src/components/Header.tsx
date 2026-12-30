import { Link } from "react-router";
import useCartStore from "../store/cartStore";

function Header() {
  const itemCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  );
  return (
    <header className="flex items-center gap-5 border-b px-6 py-4">
      <div className="container flex items-center gap-5 mx-auto max-w-6xl px-6">
        <Link to="/" className="bg-amber-200 text-red-600">
          Home
        </Link>
        <Link to="/cart" className="bg-amber-200 text-red-600">
          Cart ({itemCount})
        </Link>
      </div>
    </header>
  );
}
export default Header;
