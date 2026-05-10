import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const blogPosts = [
  {
    id: 1,
    title: 'The Art of Crocodile Leather',
    excerpt: 'Discover the meticulous process behind crafting premium crocodile watch straps and what makes this exotic leather so special.',
    date: 'May 5, 2026',
    image: 'https://images.unsplash.com/photo-1603636489686-2ab6dc08fa8d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    title: 'Choosing the Right Strap for Your Watch',
    excerpt: 'A comprehensive guide to matching watch straps with different watch styles, from dress watches to dive watches.',
    date: 'April 28, 2026',
    image: 'https://images.unsplash.com/photo-1677466892001-91d1904b71bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    title: 'Caring for Exotic Leather Straps',
    excerpt: 'Essential tips and techniques for maintaining and preserving your exotic leather watch straps for years to come.',
    date: 'April 15, 2026',
    image: 'https://images.unsplash.com/photo-1570610265451-06cf32c3e3e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxsdXh1cnklMjBsZWF0aGVyJTIwd2F0Y2glMjBzdHJhcCUyMGNsb3NlJTIwdXAlMjBtaW5pbWFsaXN0fGVufDF8fHx8MTc3ODM5MDk5MHww&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    title: 'Behind the Workshop',
    excerpt: 'Take a look inside our artisan workshop and meet the craftspeople who bring each piece to life.',
    date: 'April 1, 2026',
    image: 'https://images.unsplash.com/photo-1766096847418-9a2ae64c9621?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxoYW5kbWFkZSUyMGxlYXRoZXIlMjBwcm9kdWN0cyUyMGFydGlzYW4lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzc4MzkwOTkwfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
];

export default function BlogPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-8 py-32">
      <h1 className="text-5xl mb-8" style={{ fontFamily: 'var(--font-serif)' }}>
        Journal
      </h1>
      <p className="text-lg text-muted-foreground mb-24 max-w-2xl leading-relaxed">
        Stories, insights, and guides from our workshop. Explore the world of handcrafted
        leather goods and watchmaking.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-24">
        {blogPosts.map((post) => (
          <article key={post.id} className="group">
            <Link to={`/blog/${post.id}`}>
              <div className="aspect-[4/3] mb-8 overflow-hidden">
                <ImageWithFallback
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="text-sm text-muted-foreground mb-4 uppercase tracking-wider">
                {post.date}
              </p>
              <h2 className="text-2xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
                {post.title}
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                {post.excerpt}
              </p>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
