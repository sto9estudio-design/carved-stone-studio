import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

const QUOTE_EMAIL = 'sto9estudio@gmail.com';
const STORAGE_KEY = 'carved_stone_studio_quote_cart_v1';

interface StoneItem {
  id: string;
  name: string;
  category: string;
  origin: string;
  image: string;
  unitNote: string;
}

const CATALOG_ITEMS: StoneItem[] = [
  {
    id: 'furniture-01',
    name: 'Hand-Carved Marble Dining Table',
    category: 'Furniture',
    origin: 'Taxila, Pakistan',
    image: '/IMG-20260915-WA0108.jpg',
    unitNote: 'Export crate ready',
  },
  {
    id: 'bowls-01',
    name: 'Onyx & Travertine Serving Bowls',
    category: 'Bowls',
    origin: 'Taxila, Pakistan',
    image: '/IMG-20260915-WA0110.jpg',
    unitNote: 'B2B wholesale pack',
  },
  {
    id: 'garden-01',
    name: 'Architectural Garden Planters & Fountains',
    category: 'Garden Architecture',
    origin: 'Taxila, Pakistan',
    image: '/IMG-20260915-WA0112.jpg',
    unitNote: 'Custom dimensions',
  },
  {
    id: 'sculptures-01',
    name: 'Schist & Granite Relief Sculptures',
    category: 'Sculptures',
    origin: 'Taxila, Pakistan',
    image: '/IMG-20260915-WA0114.jpg',
    unitNote: 'Atelier signed',
  },
];

function FallbackCatalogApp() {
  const [cart, setCart] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });
  const [buyerCompany, setBuyerCompany] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in restricted contexts
    }
  }, [cart]);

  const addItem = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const removeItem = (id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const selectedEntries = Object.entries(cart).filter(([, qty]) => qty > 0);
  const totalUnits = selectedEntries.reduce((sum, [, qty]) => sum + qty, 0);

  const buildMailtoHref = () => {
    const lines = selectedEntries.map(([id, qty]) => {
      const item = CATALOG_ITEMS.find((entry) => entry.id === id);
      return `- ${item?.name ?? id} (${item?.category ?? 'Stone'}): ${qty} units`;
    });

    const subject = encodeURIComponent(
      `B2B Quote Inquiry — Carved Stone Studio${buyerCompany ? ` (${buyerCompany})` : ''}`
    );
    const body = encodeURIComponent(
      [
        'Hello Carved Stone Studio Team,',
        '',
        'Please share wholesale pricing, MOQ, and freight terms for:',
        ...(lines.length ? lines : ['- Custom catalog inquiry']),
        '',
        `Buyer Company: ${buyerCompany || 'N/A'}`,
        `Buyer Email: ${buyerEmail || 'N/A'}`,
        `Notes: ${notes || 'N/A'}`,
      ].join('\n')
    );

    return `mailto:${QUOTE_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900">
      <header className="border-b border-stone-300 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-stone-500">
              Taxila, Pakistan • International B2B Catalog
            </p>
            <h1 className="text-2xl font-semibold tracking-tight">Carved Stone Studio</h1>
          </div>
          <div className="text-sm text-stone-700">
            Quote Cart: <span className="font-semibold">{totalUnits}</span> units •{' '}
            <span className="font-mono text-xs">{QUOTE_EMAIL}</span>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-6 py-8 lg:grid-cols-3">
        <section className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
          {CATALOG_ITEMS.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-52 w-full object-cover bg-stone-200"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
                  {item.category}
                </p>
                <h2 className="mt-1 text-base font-semibold">{item.name}</h2>
                <p className="mt-1 text-xs text-stone-600">{item.unitNote}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-stone-500">
                    In cart: {cart[item.id] ?? 0}
                  </span>
                  <button
                    type="button"
                    onClick={() => addItem(item.id)}
                    className="rounded bg-stone-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-stone-800"
                  >
                    Add to Quote
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>

        <aside className="h-fit rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold">B2B Quote Cart</h2>
          <p className="mt-1 text-xs text-stone-500">
            Saved locally in browser storage. Inquiries target {QUOTE_EMAIL}.
          </p>

          <div className="mt-4 space-y-2">
            {selectedEntries.length === 0 ? (
              <p className="rounded bg-stone-50 p-3 text-xs text-stone-500">
                No stone items selected yet.
              </p>
            ) : (
              selectedEntries.map(([id, qty]) => {
                const item = CATALOG_ITEMS.find((entry) => entry.id === id);
                return (
                  <div
                    key={id}
                    className="flex items-center justify-between rounded border border-stone-200 px-3 py-2 text-sm"
                  >
                    <div>
                      <p className="font-medium">{item?.name ?? id}</p>
                      <p className="text-xs text-stone-500">Qty: {qty}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(id)}
                      className="text-xs text-red-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                );
              })
            )}
          </div>

          <div className="mt-5 space-y-3">
            <input
              type="text"
              placeholder="Buyer company / showroom"
              value={buyerCompany}
              onChange={(e) => setBuyerCompany(e.target.value)}
              className="w-full rounded border border-stone-300 px-3 py-2 text-sm"
            />
            <input
              type="email"
              placeholder="Your work email"
              value={buyerEmail}
              onChange={(e) => setBuyerEmail(e.target.value)}
              className="w-full rounded border border-stone-300 px-3 py-2 text-sm"
            />
            <textarea
              rows={3}
              placeholder="Destination port, finish, or custom sizing notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded border border-stone-300 px-3 py-2 text-sm"
            />
            <a
              href={buildMailtoHref()}
              className="block w-full rounded bg-stone-900 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-stone-800"
            >
              Request Quote via Email
            </a>
          </div>
        </aside>
      </main>
    </div>
  );
}

function RootEntry() {
  const [ExternalApp, setExternalApp] = useState<React.ComponentType | null>(null);
  const [checkedApp, setCheckedApp] = useState(false);

  useEffect(() => {
    let active = true;
    import('./App')
      .then((mod) => {
        if (active && mod?.default) {
          setExternalApp(() => mod.default);
        }
      })
      .catch(() => {
        // FallbackCatalogApp handles rendering when ./App is absent
      })
      .finally(() => {
        if (active) setCheckedApp(true);
      });
    return () => {
      active = false;
    };
  }, []);

  if (ExternalApp) {
    return <ExternalApp />;
  }
  if (!checkedApp) {
    return null;
  }
  return <FallbackCatalogApp />;
}

const rootEl = document.getElementById('root');
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <RootEntry />
    </React.StrictMode>
  );
}
