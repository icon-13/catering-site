import { useEffect, useState } from "react";
import * as base from "./config.js";
import { useContent } from "./cms.js";

const fmt = (n) => Number(n || 0).toLocaleString("en-US");
const hl = (s) => s.split("*").map((p, i) => (i % 2 ? <em key={i}>{p}</em> : p));

function Photo({ src, label, className = "" }) {
  const [ok, setOk] = useState(true);
  const show = ok && !!src;
  return (
    <figure className={`ph ${show ? "has" : ""} ${className}`}>
      {show && <img src={src} alt={label} loading="lazy" onError={() => setOk(false)} />}
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function useReveal(dep) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".rv:not(.in)").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

function Site({ C }) {
  const { brand, photos, gallery, packages, extras, menu, reviews, faq, events, steps, areas, payments, stats, S } = C;
  const wa = (text) => `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`;
  const tel = `tel:${(brand.phone || "").replace(/\s/g, "")}`;

  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("lang") || "en"; } catch { return "en"; }
  });
  const L = lang === "sw" ? 1 : 0;
  const t = (a) => a[L];
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch {}
  }, [lang]);
  useReveal(lang);

  const [ev, setEv] = useState(0);
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(100);
  const [pk, setPk] = useState(null);
  const [ex, setEx] = useState({});

  const pkg = packages.find((p) => p.id === pk) || packages[Math.min(1, packages.length - 1)];
  const picked = extras.filter((x) => ex[x.id]);
  const total = pkg ? guests * pkg.p + picked.reduce((s, x) => s + x.p, 0) : 0;
  const evName = events[ev]?.[0] || "";

  const checkDate = (e) => {
    e.preventDefault();
    window.open(wa(`Hello ${brand.name}, is this date available?\nEvent: ${evName}\nDate: ${date || "not fixed yet"}\nGuests: ${guests}`), "_blank");
  };
  const sendEstimate = () =>
    window.open(
      wa(`Hello ${brand.name}, I used your estimator.\nEvent: ${evName}\nDate: ${date || "not fixed yet"}\nGuests: ${guests}\nPackage: ${pkg.n}\nAdd-ons: ${picked.map((x) => x.n[0]).join(", ") || "none"}\nEstimate: TZS ${fmt(total)}\nPlease confirm availability and send a full quote.`),
      "_blank"
    );

  return (
    <>
      <header className="nav">
        <a className="logo" href="#top">{brand.name}</a>
        <nav>
          {["#menus", "#estimate", "#kitchen", "#faq"].map((h, i) => <a key={h} href={h}>{t(S.nav[i])}</a>)}
        </nav>
        <div className="nav-r">
          <button className="lang" onClick={() => setLang(L ? "en" : "sw")} aria-label="Change language">{L ? "EN" : "SW"}</button>
          <a className="btn sm" href="#estimate">{t(S.quote)}</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <Photo src={photos.hero} label="" className="bg" />
          <div className="hero-in">
            <p className="kicker">{t(S.kicker)}</p>
            <h1>{hl(t(S.headline))}</h1>
            <p className="lead">{t(S.sub)}</p>
            <a className="btn ghost-l" href={wa(`Hello ${brand.name}!`)} target="_blank" rel="noreferrer">{t(S.chat)}</a>
          </div>
          <form className="bar" onSubmit={checkDate}>
            <label>{t(S.bar[0])}
              <select value={ev} onChange={(e) => setEv(+e.target.value)}>
                {events.map((x, i) => <option key={i} value={i}>{t(x)}</option>)}
              </select>
            </label>
            <label>{t(S.bar[1])}<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
            <label>{t(S.bar[2])}
              <input type="number" min="10" inputMode="numeric" value={guests} onChange={(e) => setGuests(Math.max(10, +e.target.value || 10))} />
            </label>
            <button className="btn" type="submit">{t(S.bar[3])}</button>
          </form>
        </section>

        {stats.length > 0 && (
          <section className="stats">
            {stats.map(([n, l]) => <div key={n}><b>{n}</b><span>{t(l)}</span></div>)}
          </section>
        )}

        {menu.length > 0 && (
          <section id="menus" className="sec">
            <h2 className="rv">{t(S.menuT)}</h2>
            <p className="sub rv">{t(S.menuS)}</p>
            <div className="menu">
              {menu.map((m) => (
                <div key={m.c[0]} className="rv">
                  <h3>{t(m.c)}</h3>
                  <ul>{m.i.map((d) => <li key={d[0]}><b>{d[0]}</b><span>{d[1 + L]}</span></li>)}</ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {gallery.length > 0 && (
          <section className="sec gal">
            <h2 className="rv">{t(S.gal)}</h2>
            <div className="gal-g">
              {gallery.map(([src, label], i) => <Photo key={src + i} src={src} label={label} className={`g g${(i % 6) + 1} rv`} />)}
            </div>
          </section>
        )}

        {pkg && (
          <section id="estimate" className="sec dark">
            <h2 className="rv">{t(S.estT)}</h2>
            <p className="sub rv">{t(S.estS)}</p>
            <div className="est">
              <div className="rv">
                <label className="rng">{t(S.est[0])}: <b>{guests}</b>
                  <input type="range" min="20" max="1000" step="10" value={guests} onChange={(e) => setGuests(+e.target.value)} />
                </label>
                <p className="lb">{t(S.est[1])}</p>
                <div className="pk">
                  {packages.map((p) => (
                    <button key={p.id} className={pkg.id === p.id ? "on" : ""} onClick={() => setPk(p.id)}>
                      <b>{p.n}</b><em>TZS {fmt(p.p)}</em><span>{t(p.d)}</span>
                    </button>
                  ))}
                </div>
                {extras.length > 0 && (
                  <>
                    <p className="lb">{t(S.est[2])}</p>
                    <div className="ex">
                      {extras.map((x) => (
                        <label key={x.id}>
                          <input type="checkbox" checked={!!ex[x.id]} onChange={() => setEx({ ...ex, [x.id]: !ex[x.id] })} />
                          <span>{t(x.n)}</span><em>+{fmt(x.p)}</em>
                        </label>
                      ))}
                    </div>
                  </>
                )}
              </div>
              <aside className="receipt rv">
                <small>{t(S.est[3])}</small>
                <div className="tot">TZS {fmt(total)}</div>
                <ul>
                  <li><span>{pkg.n} × {guests}</span><span>{fmt(guests * pkg.p)}</span></li>
                  {picked.map((x) => <li key={x.id}><span>{t(x.n)}</span><span>{fmt(x.p)}</span></li>)}
                </ul>
                <button className="btn" onClick={sendEstimate}>{t(S.est[4])}</button>
                <p>{t(S.est[5])}</p>
              </aside>
            </div>
          </section>
        )}

        {(t(S.storyP) || photos.story) && (
          <section id="kitchen" className="sec story">
            <Photo src={photos.story} label="" className="rv tall" />
            <div className="rv">
              <h2>{t(S.storyT)}</h2>
              <p>{t(S.storyP)}</p>
              {S.storyL.length > 0 && <ul className="ticks">{S.storyL.map((x) => <li key={x[0]}>{t(x)}</li>)}</ul>}
            </div>
          </section>
        )}

        {steps.length > 0 && (
          <section className="sec how">
            <h2 className="rv">{t(S.howT)}</h2>
            <ol>
              {steps.map(([h, p], i) => (
                <li key={i} className="rv"><span>{i + 1}</span><div><h3>{t(h)}</h3><p>{t(p)}</p></div></li>
              ))}
            </ol>
          </section>
        )}

        {reviews.length > 0 && (
          <section className="sec quotes">
            {reviews.map(([q, a]) => <blockquote key={a + q[0]} className="rv"><p>“{t(q)}”</p><cite>{a}</cite></blockquote>)}
          </section>
        )}

        {faq.length > 0 && (
          <section id="faq" className="sec faq">
            <h2 className="rv">{t(S.faqT)}</h2>
            <div className="rv">
              {faq.map(([q, a]) => <details key={q[0]}><summary>{t(q)}</summary><p>{t(a)}</p></details>)}
            </div>
          </section>
        )}

        <section className="sec cta">
          <h2 className="rv">{t(S.ctaT)}</h2>
          <div className="cta-b rv">
            <a className="btn" href={wa(`Hello ${brand.name}!`)} target="_blank" rel="noreferrer">WhatsApp</a>
            {brand.phone && <a className="btn ghost-l" href={tel}>{t(S.call)} {brand.phone}</a>}
          </div>
          {payments.length > 0 && <p className="pay">{t(S.pay)}: {payments.join(" · ")}</p>}
        </section>
      </main>

      <footer>
        <div>
          <b>{brand.name}</b>
          <p>{brand.email}<br />{t(brand.hours)}<br />{brand.instagram}</p>
        </div>
        <div>
          {areas.length > 0 && <><p className="lb">{t(S.area)}</p><p>{areas.join(" · ")}</p></>}
          {brand.map && <a href={brand.map} target="_blank" rel="noreferrer">Google Maps ↗</a>}
        </div>
      </footer>

      <div className="mbar">
        {brand.phone && <a href={tel}>{t(S.call)}</a>}
        <a className="w" href={wa(`Hello ${brand.name}!`)} target="_blank" rel="noreferrer">WhatsApp</a>
      </div>
    </>
  );
}

export default function App() {
  const C = useContent(base);
  return C ? <Site C={C} /> : <div style={{ minHeight: "100vh", background: "#f4eee2" }} />;
}