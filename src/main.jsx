import React from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import './styles.css';

const fallbackServices = [
  'Commercial Kitchen Equipment',
  'Stainless Steel Fabrication',
  'Refrigeration Systems',
  'Cold Rooms & Walk-in Freezers',
  'Exhaust & Ducting',
  'Kitchen Planning',
  'Installation & Maintenance',
  'Healthcare Equipment'
];

function usePdfData() {
  const [data, setData] = React.useState({ text: '', images: [] });

  React.useEffect(() => {
    fetch('/pdf-data.json')
      .then((r) => (r.ok ? r.json() : { text: '', images: [] }))
      .then((json) => setData(json))
      .catch(() => setData({ text: '', images: [] }));
  }, []);

  return data;
}

function App() {
  const { text, images } = usePdfData();
  const chunks = text ? text.split(/\n{2,}/).slice(0, 6) : [];

  return (
    <div className="text-slate-800">
      <section className="hero">
        <div className="overlay" />
        <div className="content-wrap">
          <div>
            <p className="eyebrow">Koncept Solutions</p>
            <h1>Engineered Commercial Kitchen Solutions</h1>
            <p className="subhead">Premium stainless-steel fabrication, kitchen equipment, refrigeration systems, and turnkey hospitality solutions since 2005.</p>
            <div className="btns">
              <button>Explore Products</button>
              <button className="ghost">View Projects</button>
            </div>
          </div>
          <motion.aside className="glass" animate={{ y: [0, -6, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
            <ul>
              <li>ISO Certified</li><li>Established 2005</li><li>PAN India Projects</li><li>Hospitality Experts</li>
            </ul>
          </motion.aside>
        </div>
      </section>

      <section className="section">
        <h2>About Koncept Solutions</h2>
        <div className="split">
          <div>
            {chunks.length ? chunks.map((c, i) => <p key={i}>{c}</p>) : <p>Add <code>public/pdf-data.json</code> generated from the uploaded PDF to auto-populate all company text and visuals.</p>}
            <span className="badge">20+ Years Experience</span>
          </div>
          <div className="collage">{images.slice(0, 4).map((img, i) => <img key={i} src={img} alt="project" />)}</div>
        </div>
      </section>

      <section className="section alt">
        <h2>Services</h2>
        <div className="grid">{fallbackServices.map((s) => <article key={s} className="card"><h3>{s}</h3></article>)}</div>
      </section>

      <section className="section">
        <h2>Product Showcase</h2>
        <Swiper spaceBetween={20} slidesPerView={1.2} breakpoints={{ 900: { slidesPerView: 3.2 } }}>
          {(images.length ? images : Array.from({ length: 6 }, (_, i) => `placeholder-${i}`)).map((img, i) => (
            <SwiperSlide key={i}><div className="product">{typeof img === 'string' && img.startsWith('data:') ? <img src={img} alt="Product" /> : <p>PDF image slot {i + 1}</p>}</div></SwiperSlide>
          ))}
        </Swiper>
      </section>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
