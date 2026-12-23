import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container notfound">
      <h1>Page not found</h1>
      <p>This level doesn’t exist.</p>
      <Link className="button" href="/">Back to Home</Link>
    </div>
  );
}
