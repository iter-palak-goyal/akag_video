import { useState, useEffect } from "react";
import { NEWS_FALLBACK } from "../data/content";
import "./NewsTicker.css";

export default function NewsTicker() {
  const [items, setItems] = useState(NEWS_FALLBACK);
  useEffect(() => {
    const RSS = encodeURIComponent("https://economictimes.indiatimes.com/markets/rssfeeds/1977021501.cms");
    fetch(`https://api.allorigins.win/get?url=${RSS}`)
      .then(r=>r.json()).then(data => {
        const xml = new DOMParser().parseFromString(data.contents,"text/xml");
        const entries = Array.from(xml.querySelectorAll("item")).slice(0,10);
        if (entries.length) setItems(entries.map(e => ({
          title: e.querySelector("title")?.textContent||"",
          source:"Economic Times",
          url: e.querySelector("link")?.textContent||"#"
        })));
      }).catch(()=>{});
  },[]);

  const doubled = [...items,...items];
  return (
    <div className="ticker">
      <div className="ticker__label"><span className="ticker__dot"/>Market News</div>
      <div className="ticker__track">
        <div className="ticker__inner">
          {doubled.map((item,i) => (
            <a key={i} href={item.url} target="_blank" rel="noreferrer" className="ticker__item">
              <span className="ticker__src">{item.source}</span>
              {item.title}
              <span className="ticker__sep">|</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
