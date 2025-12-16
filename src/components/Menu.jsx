import { useState } from "react";
import MenuModal from "./Modal.jsx";
const MENU_ITEMS = [
  {
    id: 1,
    title: "עלי גפן",
    img: "/images/D.jpeg",
    description: "עלי גפן ממולאים באורז, עשבי תיבול, בצל ותבלינים מסורתיים"
  },
  {
    id: 2,
    title: "כרוב ממולא",
    img: "/images/C.jpeg",
    description: "עלי כרוב ממולאים באורז, בשר ותבלינים ביתיים"
  },
  {
    id: 3,
    title: "קובה",
    img: "/images/K.jpeg",
    description: "קובה בעבודת יד במילוי בשר מתובל"
  },
  {
    id: 4,
    title: "מאפים",
    img: "/images/M.jpeg",
    description: "מאפים טריים במילויים משתנים - גבינה, תרד או בשר"
  },
  {
    id: 5,
    title: "מגדרה",
    img: "/images/Magdra.jpeg",
    description: "בורגול ועדשים עם בצל מטוגן ותיבול עדין"
  },
  {
    id: 6,
    title: "חומוס",
    img: "/images/hummus.jpeg",
    description: "חומוס טרי עם טחינה, לימון ושמן זית"
  },
  {
    id: 7,
    title: "מנסף",
    img: "/images/MANSF.jpeg",
    description: "אורז עם בשר, יוגורט ותבלינים מסורתיים"
  },
  {
    id: 8,
    title: "סלט טאבולה",
    img: "/images/S.jpeg",
    description: "פטרוזיליה טרייה, עגבניות, בורגול ולימון"
  },
  {
    id: 9,
    title: "במיה",
    img: "/images/P.jpeg",
    description: "במיה מבושלת ברוטב עגבניות ביתי"
  },
  {
    id: 10,
    title: "פיתה דרוזית",
    img: "/images/pita.jpeg",
    description: "פיתה דקה נאפית במקום על הסאג׳"
  },
  { id: 11,
    title: "לבנה",
    img: "/images/L.jpeg",
    description: "לבנה ביתית עם שמן זית טרי"
  }
];


function MenuItem({ item, onClick }) {
  return (
    <article className="menu-card" onClick={onClick}>
      <img src={item.img} alt={item.title} loading="lazy" />
      <h3>{item.title}</h3>
    </article>
  );
}



export default function Menu() {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <section className="menu" id="menu">
      <h2>התפריט שלנו</h2>

      <div className="menu-grid">
        {MENU_ITEMS.map(item => (
          <MenuItem
            key={item.id}
            item={item}
            onClick={() => setSelectedItem(item)}
          />
        ))}
      </div>

      <MenuModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
}
