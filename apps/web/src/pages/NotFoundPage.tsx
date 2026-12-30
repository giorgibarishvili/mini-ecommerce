import { Link } from "react-router";

function NotFoundPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">Page not found</h1>
      <Link to="/" className="mt-4 inline-block underline">
        Back to products
      </Link>
    </>
  );
}

export default NotFoundPage;
