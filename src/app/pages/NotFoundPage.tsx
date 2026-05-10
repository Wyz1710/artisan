import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-8">
      <div className="text-center max-w-md">
        <h1 className="text-6xl mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
          404
        </h1>
        <p className="text-xl mb-8 text-muted-foreground">
          The page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="inline-block px-8 py-3 bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
