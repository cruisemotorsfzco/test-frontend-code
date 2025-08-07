import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-50 px-4">
      <h1 className="text-6xl font-bold text-blue-700 mb-2">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-2">Oops! You're on the wrong road.</h2>
      <p className="mb-6 text-gray-500 text-center max-w-md">
        Looks like this page is broken or doesn't exist.<br />
        Maybe the wires got crossed!
      </p>
      <Link
        href="/"
        className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
      >
        Go Home
      </Link>
    </div>
  );
}