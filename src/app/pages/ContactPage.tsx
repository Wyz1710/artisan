export default function ContactPage() {
  return (
    <div className="max-w-[800px] mx-auto px-8 py-32">
      <h1 className="text-5xl mb-8" style={{ fontFamily: 'var(--font-serif)' }}>
        Get in Touch
      </h1>
      <p className="text-lg text-muted-foreground mb-16 leading-relaxed">
        Have questions about our products or need a custom order? We'd love to hear from you.
      </p>

      <form className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-sm mb-3">First Name</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-border bg-input-background focus:outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="block text-sm mb-3">Last Name</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-border bg-input-background focus:outline-none focus:border-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm mb-3">Email</label>
          <input
            type="email"
            className="w-full px-4 py-3 border border-border bg-input-background focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-sm mb-3">Subject</label>
          <input
            type="text"
            className="w-full px-4 py-3 border border-border bg-input-background focus:outline-none focus:border-primary"
          />
        </div>

        <div>
          <label className="block text-sm mb-3">Message</label>
          <textarea
            rows={8}
            className="w-full px-4 py-3 border border-border bg-input-background focus:outline-none focus:border-primary resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full px-8 py-4 bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Send Message
        </button>
      </form>

      <div className="mt-24 pt-16 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-lg mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
              Email
            </h3>
            <p className="text-base text-muted-foreground">
              hello@hdtraps.com
            </p>
          </div>
          <div>
            <h3 className="text-lg mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
              Workshop Hours
            </h3>
            <p className="text-base text-muted-foreground">
              Monday - Friday: 9am - 6pm EST<br />
              Saturday: 10am - 4pm EST<br />
              Sunday: Closed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
