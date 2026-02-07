// Server component: no client hooks or providers
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 text-red-600">404 - Not Found</h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">Sorry, the page you are looking for does not exist.</p>
        <Link href="/" className="inline-block px-6 py-2 bg-primary text-white rounded hover:bg-primary/90 transition">Go Home</Link>
      </div>
    </div>
  );
}
