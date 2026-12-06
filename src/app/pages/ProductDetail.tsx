import { useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { PRODUCTS, CATEGORIES } from '../data/products';
import { MessageCircle, ArrowLeft } from 'lucide-react';
import { SplitTitle } from '../components/catalogue';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { i18n } = useTranslation();
  const isId = (i18n.resolvedLanguage || i18n.language)?.startsWith('id');
  const product = PRODUCTS.find((p) => p.id === id);

  useEffect(() => {
    if (product) {
      document.title = `${product.name} | Pandawa Furniture`;
    } else {
      document.title = 'Product Not Found | Pandawa Furniture';
    }
  }, [product]);

  if (!product) {
    return (
      <div className="pt-[140px] pb-24 min-h-[60vh] flex flex-col items-center justify-center bg-cream text-center px-6">
        <h1 className="text-[36px] md:text-[44px] text-espresso mb-4">
          <SplitTitle text={isId ? 'Produk Tidak Ditemukan' : 'Product Not Found'} />
        </h1>
        <span className="gold-rule mx-auto mb-6" aria-hidden="true" />
        <p className="text-muted mb-8">
          {isId ? 'Karya mebel yang Anda cari tidak tersedia.' : 'The requested furniture piece could not be located.'}
        </p>
        <Link
          to="/products"
          className="btn"
        >
          <ArrowLeft size={16} />
          <span>{isId ? 'Kembali ke Katalog' : 'Return to Catalog'}</span>
        </Link>
      </div>
    );
  }

  const categoryObj = CATEGORIES.find(
    (c) => c.id === product.category || (product.category === 'dressoir' && c.id === 'sideboard')
  );
  const categoryLabel = categoryObj
    ? isId
      ? categoryObj.labelId
      : categoryObj.labelEn
    : isId
    ? 'Produk'
    : 'Products';

  const isSink = product.category === 'sink-stone';

  const waMessage = encodeURIComponent(
    `Halo Pandawa Furniture, saya tertarik dengan produk ${product.name} (ID: ${product.id}). Bisakah minta informasi detail, ketersediaan, dan harganya?`
  );
  const whatsappUrl = `https://wa.me/6285168628421?text=${waMessage}`;

  const bullets = (isSink ? SINK_BULLETS : WOOD_BULLETS).map(([id, en]) => (isId ? id : en));

  const specs = [
    {
      label: isId ? 'Bahan' : 'Material',
      value: isSink
        ? isId
          ? 'Batu sungai alami, dipahat dengan tangan'
          : 'Natural river stone, hand-carved'
        : product.material || (isId ? 'Kayu jati reklamasi atau pilihan premium' : 'Reclaimed or premium selected teak'),
    },
    {
      label: isId ? 'Dimensi (P×L×T)' : 'Dimensions (W×D×H)',
      value: product.dimensions || (isId ? 'Sesuai permintaan' : 'On request'),
    },
    {
      label: isId ? 'Finishing' : 'Finish',
      value: product.finish || (isId ? 'Sesuai permintaan' : 'On request'),
    },
];

  return (
    <div className="pt-[72px] md:pt-[84px] min-h-screen bg-cream">
      {/* Breadcrumb */}
      <div className="border-b border-camel/40">
        <nav
          aria-label="Breadcrumb"
          className="max-w-7xl mx-auto px-6 lg:px-10 py-4 eyebrow text-muted flex flex-wrap items-center justify-center gap-2"
        >
          <Link to="/" className="hover:text-espresso transition-colors">
            {isId ? 'Beranda' : 'Home'}
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/products" className="hover:text-espresso transition-colors">
            {isId ? 'Produk' : 'Products'}
          </Link>
          <span aria-hidden="true">/</span>
          <Link to={`/products?category=${product.category}`} className="hover:text-espresso transition-colors">
            {categoryLabel}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-espresso truncate max-w-[200px] sm:max-w-none">{product.name}</span>
        </nav>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-12 lg:py-20">
        <Link to="/products" className="inline-flex items-center gap-2 eyebrow text-muted hover:text-espresso transition-colors mb-10">
          <ArrowLeft size={14} />
          <span>{isId ? 'Kembali ke Katalog' : 'Back to Catalog'}</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Image */}
          <div className="arch relative aspect-[4/5] bg-white flex items-center justify-center p-8 border border-camel/40">
            <img src={product.image} alt={product.name} className="w-full h-full object-contain" />
            {product.badge && (
              <span className="absolute bottom-4 left-1/2 -translate-x-1/2 eyebrow !text-[10px] bg-cream text-espresso px-2 py-1">
                {product.badge}
              </span>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <p className="eyebrow text-muted mb-3">{categoryLabel}</p>
            <h1 className="text-[36px] md:text-[48px] leading-[1.08] text-espresso">
              <SplitTitle text={product.name} />
            </h1>
            <span className="gold-rule mt-6 mb-8" aria-hidden="true" />

            <dl className="mb-8 border-t border-espresso/15">
              {specs.map((spec) => (
                <div key={spec.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-3 border-b border-espresso/15">
                  <dt className="eyebrow text-muted pt-1">{spec.label}</dt>
                  <dd className="text-espresso">{spec.value}</dd>
                </div>
              ))}
            </dl>

            <p className="text-espresso/90 mb-10">
              {product.description ||
                (isSink
                  ? isId
                    ? 'Wastafel batu sungai alami dipahat dengan tangan dari batuan utuh.'
                    : 'Natural river stone vessel basin hand-carved from solid boulder.'
                  : isId
                  ? 'Kriya kayu jati solid dibuat di Kudus, Jawa Tengah dengan sambungan purus & pasak tradisional serta finishing ramah lingkungan.'
                  : 'Solid teak woodcraft handcrafted in Kudus, Central Java with traditional mortise and tenon joinery and botanical oil finish.')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn">
                <MessageCircle size={16} strokeWidth={1.6} />
                <span>{isId ? 'Konsultasi via WhatsApp' : 'Inquire on WhatsApp'}</span>
              </a>
              <Link to="/contact" className="btn">
                {isId ? 'Pemesanan Khusus' : 'Custom Order Inquiries'}
              </Link>
            </div>

            <ul className="mt-10 pt-8 border-t border-espresso/15 space-y-3 text-[15px] text-espresso/90">
              {bullets.map((b) => (
                <li key={b} className="flex gap-3">
                  <span className="mt-[0.8em] w-4 h-px bg-camel flex-shrink-0" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp button */}
      <a
        href="https://wa.me/6285168628421"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-[6px] bg-espresso text-cream border border-camel flex items-center justify-center hover:bg-forest transition-colors duration-200"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={24} strokeWidth={1.6} />
      </a>
    </div>
  );
}

const SINK_BULLETS: [string, string][] = [
  ["Batu sungai alami asli, dipahat langsung dengan tangan", "Natural river stone, hand-carved from solid boulder"],
  ["Tekstur organik alami yang unik di setiap karya", "Unique organic texture and natural stone variation"],
  ["Dimensi kustom dan pesanan khusus tersedia sesuai permintaan", "Custom sizes & bespoke dimensions available upon request"],
  ["Pengemasan peti kayu standar ekspor & pengiriman internasional", "Safe export-grade crating & international shipping"],
];

const WOOD_BULLETS: [string, string][] = [
  ["Kayu jati reklamasi atau pilihan premium dari Kudus", "Reclaimed or premium selected teak from Kudus"],
  ["Dirakit dengan sambungan purus & pasak tradisional", "Handcrafted with traditional mortise & tenon joinery"],
  ["Dimensi kustom dan pesanan khusus tersedia sesuai permintaan", "Custom sizes & bespoke dimensions available upon request"],
  ["Pengemasan standar ekspor aman & pengiriman ke seluruh dunia", "Safe export-grade packaging & worldwide shipping"],
];
