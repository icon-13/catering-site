import { useEffect, useState } from "react";
//commnting the cms.js file to see if it works without it.
const ID = "170lxb79";
const Q = encodeURIComponent(`{
 "settings": *[_id=="settings"][0]{name,whatsapp,phone,email,instagram,hours,mapUrl,headline,intro,stats,events,steps,story,storyPoints,areas,payments,"hero":heroImage.asset->url,"storyImg":storyImage.asset->url},
 "menu": *[_type=="menuCategory"]|order(order asc){title,items},
 "packages": *[_type=="pkg"]|order(price asc){"id":_id,name,price,description},
 "extras": *[_type=="extra"]|order(price asc){"id":_id,name,price},
 "gallery": *[_type=="galleryPhoto"]|order(order asc){"url":image.asset->url,caption},
 "reviews": *[_type=="review"]{quote,author},
 "faq": *[_type=="faq"]|order(order asc){question,answer}
}`);
const URL = `https://${ID}.api.sanity.io/v2024-01-01/data/query/production?query=${Q}`;

const bi = (o) => [o?.en || "", o?.sw || o?.en || ""];
const img = (u, w = 1400) => (u ? `${u}?w=${w}&auto=format` : "");
const has = (a) => Array.isArray(a) && a.length > 0;

function merge(base, d) {
  const s = d.settings || {};
  const pick = (k) => (s[k] ? { [k]: s[k] } : {});
  const S = { ...base.S };
  if (s.headline?.en) S.headline = bi(s.headline);
  if (s.intro?.en) S.sub = bi(s.intro);
  if (s.story?.en) S.storyP = bi(s.story);
  if (has(s.storyPoints)) S.storyL = s.storyPoints.map(bi);

  return {
    ...base,
    S,
    brand: {
      ...base.brand,
      ...pick("name"), ...pick("whatsapp"), ...pick("phone"), ...pick("email"), ...pick("instagram"),
      map: s.mapUrl || base.brand.map,
      hours: s.hours?.en ? bi(s.hours) : base.brand.hours,
    },
    photos: { hero: img(s.hero) || base.photos.hero, story: img(s.storyImg) || base.photos.story },    stats: has(s.stats) ? s.stats.map((x) => [x.value || "", bi(x.label)]) : base.stats,
    events: has(s.events) ? s.events.map(bi) : base.events,
    steps: has(s.steps) ? s.steps.map((x) => [bi(x.title), bi(x.text)]) : base.steps,
    areas: has(s.areas) ? s.areas : base.areas,
    payments: has(s.payments) ? s.payments : base.payments,
    menu: has(d.menu) ? d.menu.map((m) => ({ c: bi(m.title), i: (m.items || []).map((x) => [x.name, x.en || "", x.sw || x.en || ""]) })) : base.menu,
    packages: has(d.packages) ? d.packages.map((p) => ({ id: p.id, n: p.name, p: p.price, d: bi(p.description) })) : base.packages,
    extras: has(d.extras) ? d.extras.map((x) => ({ id: x.id, n: bi(x.name), p: x.price })) : base.extras,
    gallery: has(d.gallery) ? d.gallery.filter((g) => g.url).map((g) => [img(g.url, 1000), g.caption || ""]) : base.gallery,
    reviews: has(d.reviews) ? d.reviews.map((r) => [bi(r.quote), r.author || ""]) : base.reviews,
    faq: has(d.faq) ? d.faq.map((f) => [bi(f.question), bi(f.answer)]) : base.faq,
  };
}

export function useContent(base) {
  const [c, setC] = useState(null);
  useEffect(() => {
    fetch(URL)
      .then((r) => r.json())
      .then((j) => {
        if (j.error) console.error("Sanity error:", j.error);
        setC(merge(base, j.result || {}));
      })
      .catch((e) => {
        console.error("Sanity fetch failed:", e);
        setC(base);
      });
  }, []);
  return c;
}

//trying to comment out the above code to see if it works without it.