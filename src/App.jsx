import './App.css';
import { useMemo, useState } from 'react';

const spaces = [
  { id: 1, name: 'Study Corner', type: 'Perpustakaan', wifi: true, outlet: true, noise: 'tenang', cost: 0, groupFriendly: false, capacity: 2 },
  { id: 2, name: 'Coffee Space', type: 'Kafe', wifi: true, outlet: true, noise: 'ramai', cost: 25000, groupFriendly: true, capacity: 6 },
  { id: 3, name: 'Open Space', type: 'Ruang terbuka', wifi: false, outlet: false, noise: 'sedang', cost: 0, groupFriendly: true, capacity: 8 },
  { id: 4, name: 'Learning Hub', type: 'Coworking', wifi: true, outlet: true, noise: 'tenang', cost: 15000, groupFriendly: true, capacity: 4 },
  { id: 5, name: 'Student Lounge', type: 'Ruang kampus', wifi: true, outlet: false, noise: 'sedang', cost: 0, groupFriendly: true, capacity: 5 },
  { id: 6, name: 'Reading Room', type: 'Perpustakaan', wifi: true, outlet: true, noise: 'tenang', cost: 0, groupFriendly: false, capacity: 1 },
  { id: 7, name: 'Garden Bench', type: 'Ruang terbuka', wifi: false, outlet: false, noise: 'tenang', cost: 0, groupFriendly: false, capacity: 2 },
  { id: 8, name: 'Group Lab', type: 'Ruang kampus', wifi: true, outlet: true, noise: 'sedang', cost: 10000, groupFriendly: true, capacity: 8 },
  { id: 9, name: 'Brew & Read', type: 'Kafe', wifi: true, outlet: false, noise: 'tenang', cost: 20000, groupFriendly: false, capacity: 2 },
  { id: 10, name: 'Project Studio', type: 'Coworking', wifi: true, outlet: true, noise: 'ramai', cost: 30000, groupFriendly: true, capacity: 10 },
];

const categories = [
  'Semua tempat',
  ...new Set(spaces.map(space => space.type))
];

const imagesByType = {
  Perpustakaan: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85',
  Kafe: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=85',
  'Ruang terbuka': 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85',
  Coworking: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85',
  'Ruang kampus': 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85',
};

const formatCost = cost =>
  cost === 0
    ? 'Gratis'
    : `Rp${new Intl.NumberFormat('id-ID').format(cost)}`;

const noiseLabel = noise => ({
  tenang: 'Tenang',
  sedang: 'Sedang',
  ramai: 'Ramai',
}[noise] || noise);

function Icon({ children }) {
  return (
    <span className="icon" aria-hidden="true">
      {children}
    </span>
  );
}

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua tempat');
  const [quietOnly, setQuietOnly] = useState(false);
  const [wifiOnly, setWifiOnly] = useState(false);
  const [outletOnly, setOutletOnly] = useState(false);
  const [groupOnly, setGroupOnly] = useState(false);
  const [saved, setSaved] = useState([]);
  const [showSaved, setShowSaved] = useState(false);
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() =>
    spaces.filter(space => {
      const term = query.toLowerCase();

      return (
        (!term ||
          `${space.name} ${space.type}`
            .toLowerCase()
            .includes(term)) &&
        (category === 'Semua tempat' ||
          space.type === category) &&
        (!quietOnly || space.noise === 'tenang') &&
        (!wifiOnly || space.wifi) &&
        (!outletOnly || space.outlet) &&
        (!groupOnly || space.groupFriendly) &&
        (!showSaved || saved.includes(space.id))
      );
    }),
    [
      query,
      category,
      quietOnly,
      wifiOnly,
      outletOnly,
      groupOnly,
      showSaved,
      saved
    ]
  );

  const toggleSaved = id =>
    setSaved(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );

  const clearFilters = () => {
    setQuery('');
    setCategory('Semua tempat');
    setQuietOnly(false);
    setWifiOnly(false);
    setOutletOnly(false);
    setGroupOnly(false);
  };

  return (
    <div className="app-shell">

      <header className="topbar">
        <a className="brand" href="#top">
          <span className="brand-mark">S</span>
          <span>studyspace</span>
        </a>

        <nav className="main-nav">
          <a
            className={!showSaved ? 'active' : ''}
            href="#explore"
            onClick={() => setShowSaved(false)}
          >
            Explore
          </a>

          <button
            className={showSaved ? 'nav-button active' : 'nav-button'}
            onClick={() => setShowSaved(true)}
          >
            Saved
            <span className="saved-count">{saved.length}</span>
          </button>
        </nav>

        <button className="profile-button" aria-label="Profile">
          RA
        </button>
      </header>

      <main id="top" className="page-wrap">

        <section className="intro">
          <div>
            <p className="eyebrow">
              TEMUKAN TEMPAT BELAJAR IDEALMU
            </p>

            <h1>
              Find your space.
              <br />
              <span>Find your focus.</span>
            </h1>

            <p className="intro-copy">
              Temukan tempat belajar sesuai kebutuhan,
              mulai dari perpustakaan yang tenang
              hingga ruang untuk kerja kelompok.
            </p>
          </div>

          <div className="intro-note">
            <span className="note-line"></span>
            <p>
              Good places make
              <br />
              great ideas happen.
            </p>
          </div>
        </section>

        <section className="search-panel" aria-label="Cari tempat belajar">
          <div className="search-field">
            <Icon>⌕</Icon>
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Cari nama tempat atau jenis tempat..."
              aria-label="Cari tempat"
            />
            <kbd>↵</kbd>
          </div>

          <button
            className="search-button"
            onClick={() =>
              document
                .getElementById('results')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Cari tempat <span>→</span>
          </button>
        </section>

        <section className="explore-section" id="explore">
          <div className="section-heading">
            <div>
              <p className="eyebrow">PILIH TEMPAT BELAJARMU</p>
              <h2>
                {showSaved
                  ? 'Tempat tersimpan'
                  : 'Daftar tempat belajar'}
              </h2>
              <p className="section-subtitle">
                {showSaved
                  ? 'Tempat yang kamu simpan.'
                  : 'Data tempat berdasarkan dataset yang tersedia.'}
              </p>
            </div>

            <div className="result-meta">
              <span className="live-dot"></span>
              {filtered.length} tempat ditemukan
            </div>
          </div>

          <div className="category-row">
            {categories.map(item => (
              <button
                key={item}
                className={`category-chip ${category === item ? 'selected' : ''
                  }`}
                onClick={() => {
                  setCategory(item);
                  setShowSaved(false);
                }}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="content-grid">
            <aside className="filters">
              <div className="filter-title">
                <h3>Filter</h3>
                <button onClick={clearFilters}>Reset</button>
              </div>

              <div className="filter-group">
                <h4>Suasana</h4>
                <label className="check-row">
                  <input
                    type="checkbox"
                    checked={quietOnly}
                    onChange={e => setQuietOnly(e.target.checked)}
                  />
                  <span>Suasana tenang</span>
                </label>
              </div>

              <div className="filter-group">
                <h4>Fasilitas</h4>
                <label className="check-row">
                  <input
                    type="checkbox"
                    checked={wifiOnly}
                    onChange={e => setWifiOnly(e.target.checked)}
                  />
                  <span>Wi-Fi tersedia</span>
                </label>

                <label className="check-row">
                  <input
                    type="checkbox"
                    checked={outletOnly}
                    onChange={e => setOutletOnly(e.target.checked)}
                  />
                  <span>Stopkontak tersedia</span>
                </label>
              </div>

              <div className="filter-group">
                <h4>Kebutuhan</h4>
                <label className="check-row">
                  <input
                    type="checkbox"
                    checked={groupOnly}
                    onChange={e => setGroupOnly(e.target.checked)}
                  />
                  <span>Cocok untuk kelompok</span>
                </label>
              </div>

              <div className="filter-help">
                <span>INFO</span>
                <p>
                  Gunakan filter untuk menemukan tempat
                  sesuai fasilitas dan kebutuhan belajarmu.
                </p>
              </div>
            </aside>

            <div className="results-area" id="results">
              <div className="results-toolbar">
                <span>
                  Menampilkan <strong>{filtered.length} tempat</strong>
                </span>
                <span className="sort-label">
                  Total dataset <strong>{spaces.length} tempat</strong>
                </span>
              </div>

              {filtered.length ? (
                <div className="space-grid">
                  {filtered.map(space => (
                    <article
                      className="space-card"
                      key={space.id}
                    >
                      <div className="image-wrap">
                        <img
                          src={imagesByType[space.type]}
                          alt={`Ilustrasi kategori ${space.type}`}
                          loading="lazy"
                        />

                        <span className="type-label">
                          {space.type}
                        </span>

                        <button
                          className={`save-button ${saved.includes(space.id)
                            ? 'is-saved'
                            : ''
                            }`}
                          onClick={() => toggleSaved(space.id)}
                          aria-label={
                            saved.includes(space.id)
                              ? 'Hapus tempat tersimpan'
                              : 'Simpan tempat'
                          }
                        >
                          {saved.includes(space.id) ? '♥' : '♡'}
                        </button>
                      </div>

                      <div className="card-body">
                        <div className="card-title-row">
                          <h3>{space.name}</h3>
                        </div>
                        <p className="location">
                          Kapasitas: {space.capacity} orang
                        </p>

                        <div className="facility-row">
                          <span
                            className={`facility ${space.noise === 'tenang'
                              ? 'good'
                              : ''
                              }`}
                          >
                            {noiseLabel(space.noise)}
                          </span>

                          {space.wifi && (
                            <span className="facility">Wi-Fi</span>
                          )}

                          {space.outlet && (
                            <span className="facility">
                              Stopkontak
                            </span>
                          )}

                          {space.groupFriendly && (
                            <span className="facility">
                              Kelompok
                            </span>
                          )}
                        </div>

                        <div className="card-footer">
                          <span className="price">
                            {formatCost(space.cost)}
                          </span>

                          <button onClick={() => setSelected(space)}>
                            Detail <span>→</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}

                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">⌕</div>

                  <h3>Tempat tidak ditemukan</h3>

                  <p>
                    Coba ubah pencarian atau hapus beberapa filter.
                  </p>

                  <button
                    className="outline-button"
                    onClick={() => {
                      clearFilters();
                      setShowSaved(false);
                    }}
                  >
                    Hapus filter
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <footer>
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark">S</span>
            <span>studyspace</span>
          </a>
          <span>Find a place. Make it count.</span>
          <span>© 2026 StudySpace</span>
        </footer>

      </main>

      {selected && (
        <div
          className="modal-backdrop"
          onClick={() => setSelected(null)}
        >
          <section
            className="detail-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Detail ${selected.name}`}
            onClick={e => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label="Tutup"
            >
            </button>

            <img
              src={imagesByType[selected.type]}
              alt={`Ilustrasi kategori ${selected.type}`}
            />

            <div className="modal-content">
              <p className="eyebrow">
                {selected.type.toUpperCase()}
              </p>

              <h2>{selected.name}</h2>
              <div className="detail-list">
                <p>
                  <strong>Biaya</strong>
                  <span>{formatCost(selected.cost)}</span>
                </p>
                <p>
                  <strong>Suasana</strong>
                  <span>{noiseLabel(selected.noise)}</span>
                </p>
                <p>
                  <strong>Wi-Fi</strong>
                  <span>
                    {selected.wifi
                      ? 'Tersedia'
                      : 'Tidak tersedia'}
                  </span>
                </p>

                <p>
                  <strong>Stopkontak</strong>
                  <span>
                    {selected.outlet
                      ? 'Tersedia'
                      : 'Tidak tersedia'}
                  </span>
                </p>

                <p>
                  <strong>Ramah kelompok</strong>
                  <span>
                    {selected.groupFriendly ? 'Ya' : 'Tidak'}
                  </span>
                </p>

                <p>
                  <strong>Kapasitas</strong>
                  <span>{selected.capacity} orang</span>
                </p>

              </div>

              <button
                className="search-button modal-save"
                onClick={() => toggleSaved(selected.id)}
              >
                {saved.includes(selected.id)
                  ? 'Hapus dari tersimpan'
                  : 'Simpan tempat'}
                <span>
                  {saved.includes(selected.id) ? '♥' : '♡'}
                </span>
              </button>
            </div>
          </section>
        </div>
      )}

    </div>
  );
}