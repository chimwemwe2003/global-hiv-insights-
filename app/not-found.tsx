import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24 text-center space-y-4">
      <h1 className="text-3xl font-semibold">Not found</h1>
      <p className="text-neutral-600 dark:text-neutral-400">
        That country or indicator isn’t in the dataset.
      </p>
      <Link href="/" className="text-ahf-red hover:underline">
        Back to the map
      </Link>
    </div>
  );
}
