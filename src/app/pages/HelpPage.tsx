import { useParams } from 'react-router';

export default function HelpPage() {
  const { topic } = useParams();

  const renderContent = () => {
    if (topic === 'strap-size') {
      return (
        <>
          <h1 className="text-5xl mb-8" style={{ fontFamily: 'var(--font-serif)' }}>
            How to Determine Strap Length and Size
          </h1>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Finding the perfect strap length is essential for comfort and aesthetics.
            </p>

            <h2 className="text-2xl mt-12 mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
              Measuring Your Wrist
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-6">
              Use a flexible measuring tape or a strip of paper to measure your wrist circumference
              where you normally wear your watch. Make sure it's snug but not tight.
            </p>

            <h2 className="text-2xl mt-12 mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
              Standard Lengths
            </h2>
            <ul className="space-y-4 text-base text-muted-foreground mb-6">
              <li>• Short: 115/75mm (wrist 15-17cm)</li>
              <li>• Regular: 120/75mm (wrist 17-19cm)</li>
              <li>• Long: 125/80mm (wrist 19-21cm)</li>
            </ul>

            <h2 className="text-2xl mt-12 mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
              Custom Sizing
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed">
              We offer custom sizing at no additional charge. Simply specify your desired measurements
              when ordering, using the format: buckle side / tail side (e.g., 120/75).
            </p>
          </div>
        </>
      );
    } else if (topic === 'buckle-clasp') {
      return (
        <>
          <h1 className="text-5xl mb-8" style={{ fontFamily: 'var(--font-serif)' }}>
            Buckle and Clasp Guide
          </h1>
          <div className="prose prose-lg max-w-none">
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Understanding the different types of buckles and clasps available for your strap.
            </p>

            <h2 className="text-2xl mt-12 mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
              Tang Buckle
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-6">
              The classic pin buckle design. Simple, elegant, and timeless. Available in brushed
              and polished finishes.
            </p>

            <h2 className="text-2xl mt-12 mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
              Deployant Clasp
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-6">
              Also called a deployment buckle, this folding clasp provides extra security and
              reduces wear on the leather over time.
            </p>

            <h2 className="text-2xl mt-12 mb-6" style={{ fontFamily: 'var(--font-serif)' }}>
              Hardware Finishes
            </h2>
            <ul className="space-y-4 text-base text-muted-foreground">
              <li>• Polished Silver - High shine stainless steel</li>
              <li>• Brushed Silver - Matte stainless steel</li>
              <li>• Gold - 18k gold plating</li>
              <li>• Rose Gold - 18k rose gold plating</li>
              <li>• Black PVD - Durable black coating</li>
            </ul>
          </div>
        </>
      );
    } else {
      return (
        <>
          <h1 className="text-5xl mb-8" style={{ fontFamily: 'var(--font-serif)' }}>
            Help Center
          </h1>
          <p className="text-lg text-muted-foreground mb-16 leading-relaxed">
            Find answers to common questions about our products and services.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <a
              href="/help/strap-size"
              className="p-8 border border-border hover:border-primary transition-colors"
            >
              <h2 className="text-xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
                Strap Sizing Guide
              </h2>
              <p className="text-base text-muted-foreground">
                Learn how to measure and choose the right strap length for your wrist.
              </p>
            </a>

            <a
              href="/help/buckle-clasp"
              className="p-8 border border-border hover:border-primary transition-colors"
            >
              <h2 className="text-xl mb-4" style={{ fontFamily: 'var(--font-serif)' }}>
                Buckle and Clasp
              </h2>
              <p className="text-base text-muted-foreground">
                Understand the different hardware options available for your strap.
              </p>
            </a>
          </div>
        </>
      );
    }
  };

  return (
    <div className="max-w-[900px] mx-auto px-8 py-32">
      {renderContent()}
    </div>
  );
}
