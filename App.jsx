import React, { useMemo, useState } from "react";

// Demo cliccabile (mock) per Eventi Solidali
// - Filtri: città, categorie, data, accessibilità
// - Lista eventi con card e azioni locali (Vado/Forse/Salva)
// - Nessun backend: dati fittizi in memoria
// Styling: TailwindCSS

const CITIES = ["Roma", "Bologna", "Milano", "Napoli"];
const CATEGORIES = [
  { key: "concerto", label: "Concerti" },
  { key: "formazione", label: "Formazione" },
  { key: "fundraising", label: "Raccolte fondi" },
  { key: "volontariato", label: "Volontariato" },
  { key: "incontro", label: "Incontri" },
];
const ACCESS_FIELDS = [
  { key: "rampe", label: "Rampe" },
  { key: "lis", label: "LIS" },
];

function formatDateRange(startISO, endISO) {
  const start = new Date(startISO);
  const end = endISO ? new Date(endISO) : undefined;
  const fmt = new Intl.DateTimeFormat("it-IT", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
  const startStr = fmt.format(start);
  if (!end) return startStr;
  const endFmt = new Intl.DateTimeFormat("it-IT", {
    hour: "2-digit",
    minute: "2-digit",
  });
  return `${startStr} – ${endFmt.format(end)}`;
}

const MOCK_EVENTS = [
  {
    id: "e1",
    title: "Concerto solidale per la Casa di quartiere",
    city: "Roma",
    address: "Via dei Volontari 12, Roma",
    startISO: "2025-10-18T20:30:00+02:00",
    endISO: "2025-10-18T22:30:00+02:00",
    category: "concerto",
    organization: "HOPE APS",
    accessible: { rampe: true, lis: false },
    price: "Donazione",
    description:
      "Serata musicale per sostenere la nuova Casa di quartiere. Artisti locali e coro inclusivo.",
  },
  {
    id: "e2",
    title: "Laboratorio di formazione al volontariato sanitario",
    city: "Bologna",
    address: "Via delle Arti 5, Bologna",
    startISO: "2025-10-12T10:00:00+02:00",
    endISO: "2025-10-12T13:00:00+02:00",
    category: "formazione",
    organization: "Rete Salute Solidale",
    accessible: { rampe: true, lis: true },
    price: "Gratuito",
    description:
      "Introduzione pratica al volontariato in ambito salute: accoglienza, ascolto, primo orientamento.",
  },
  {
    id: "e3",
    title: "Cena di raccolta fondi per progetto Ambiente+",
    city: "Milano",
    address: "Piazza Verde 2, Milano",
    startISO: "2025-11-05T19:30:00+01:00",
    category: "fundraising",
    organization: "Ambiente+",
    accessible: { rampe: false, lis: true },
    price: "€25",
    description:
      "Cena sociale a sostegno delle attività educative ambientali con testimonianze e musica acustica.",
  },
  {
    id: "e4",
    title: "Pulizia del parco con famiglie",
    city: "Napoli",
    address: "Parco del Mare, Napoli",
    startISO: "2025-10-20T09:30:00+02:00",
    category: "volontariato",
    organization: "Cittadini Attivi",
    accessible: { rampe: true, lis: false },
    price: "Gratuito",
    description:
      "Mattinata di volontariato ambientale. Attività kids‑friendly e materiali forniti dall'organizzazione.",
  },
  {
    id: "e5",
    title: "Incontro aperto: costruire reti di prossimità",
    city: "Roma",
    address: "Spazio Comune, Via Aperta 8, Roma",
    startISO: "2025-10-28T18:00:00+01:00",
    category: "incontro",
    organization: "Reti di Quartiere",
    accessible: { rampe: true, lis: true },
    price: "Gratuito",
    description:
      "Un confronto tra associazioni e cittadini su come attivare reti di vicinato inclusive.",
  },
];

export default function App() {
  const [q, setQ] = useState("");
  const [city, setCity] = useState("");
  const [cat, setCat] = useState("");
  const [date, setDate] = useState("");
  const [acc, setAcc] = useState({ rampe: false, lis: false });
  const [intent, setIntent] = useState({});

  const filtered = useMemo(() => {
    return MOCK_EVENTS.filter((e) => {
      const matchQ = q
        ? (e.title + " " + e.description + " " + e.organization)
            .toLowerCase()
            .includes(q.toLowerCase())
        : true;
      const matchCity = city ? e.city === city : true;
      const matchCat = cat ? e.category === cat : true;
      const matchDate = date ? e.startISO.slice(0, 10) === date : true;
      const matchAcc =
        (!acc.rampe || e.accessible.rampe) && (!acc.lis || e.accessible.lis);
      return matchQ && matchCity && matchCat && matchDate && matchAcc;
    });
  }, [q, city, cat, date, acc]);

  const countByCity = useMemo(() => {
    const map = {};
    MOCK_EVENTS.forEach((e) => (map[e.city] = (map[e.city] || 0) + 1));
    return map;
  }, []);

  function setAccField(k) {
    setAcc((prev) => ({ ...prev, [k]: !prev[k] }));
  }

  function setUserIntent(id, value) {
    setIntent((prev) => ({ ...prev, [id]: prev[id] === value ? undefined : value }));
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-10 backdrop-blur bg-white/80 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          {/* Logo testuale */}
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 rounded-xl bg-amber-400 items-center justify-center font-bold">ES</span>
            <div className="leading-tight">
              <div className="font-extrabold text-lg">Eventi Solidali</div>
              <div className="text-xs text-slate-500">Incontrarsi attraverso il non profit</div>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className="px-3 py-1.5 rounded-xl text-sm bg-slate-900 text-white">Pubblica evento</button>
          </div>
        </div>
      </header>

      {/* Toolbar filtri */}
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="grid md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-5">
            <label className="text-xs font-medium text-slate-600">Cerca</label>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Titolo, organizzazione, parole chiave…"
              className="w-full mt-1 px-3 py-2 rounded-xl border outline-none focus:ring-2"
            />
          </div>
          <div className="md:col-span-3">
            <label className="text-xs font-medium text-slate-600">Città</label>
            <div className="mt-1 flex flex-wrap gap-2">
              {["", ...CITIES].map((c) => (
                <button
                  key={c || "tutte"}
                  onClick={() => setCity(c)}
                  className={`px-3 py-1.5 rounded-full border text-sm ${city === c ? "bg-slate-900 text-white" : "bg-white"}`}
                >
                  {c || "Tutte"}
                  {c && (
                    <span className="ml-1 text-xs text-slate-500">
                      ({countByCity[c] || 0})
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-medium text-slate-600">Data</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full mt-1 px-3 py-2 rounded-xl border"
            />
          </div>
          <div className="md:col-span-2">
            <label className="text-xs font-medium text-slate-600">Accessibilità</label>
            <div className="mt-1 flex gap-3">
              {ACCESS_FIELDS.map((f) => (
                <label key={f.key} className="inline-flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={acc[f.key]}
                    onChange={() => setAccField(f.key)}
                  />
                  {f.label}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Categorie */}
        <div className="mt-4 flex flex-wrap gap-2">
          {[{ key: "", label: "Tutte" }, ...CATEGORIES].map((c) => (
            <button
              key={c.key || "all"}
              onClick={() => setCat(c.key)}
              className={`px-3 py-1.5 rounded-full border text-sm ${cat === c.key ? "bg-amber-200" : "bg-white"}`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Risultati */}
      <main className="max-w-6xl mx-auto px-4 pb-12">
        <div className="text-sm text-slate-600 mb-3">{filtered.length} evento/i trovati</div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((e) => (
            <article key={e.id} className="rounded-2xl border bg-white overflow-hidden shadow-sm">
              {/* Header immagine placeholder */}
              <div className="h-36 bg-gradient-to-br from-amber-200 to-amber-400" />
              <div className="p-4 flex flex-col gap-2">
                <div className="text-xs uppercase tracking-wide text-slate-500">
                  {e.city} • {CATEGORIES.find((c) => c.key === e.category)?.label}
                </div>
                <h3 className="font-bold text-lg leading-snug">{e.title}</h3>
                <div className="text-sm text-slate-600">{formatDateRange(e.startISO, e.endISO)}</div>
                <div className="text-sm text-slate-600">{e.address}</div>
                <div className="text-sm">
                  <span className="text-slate-500">Organizzazione:</span> {e.organization}
                </div>
                <div className="flex items-center gap-2 text-xs">
                  {e.accessible.rampe && <span className="px-2 py-0.5 rounded-full bg-emerald-100">Rampe</span>}
                  {e.accessible.lis && <span className="px-2 py-0.5 rounded-full bg-indigo-100">LIS</span>}
                  <span className="px-2 py-0.5 rounded-full bg-slate-100">{e.price}</span>
                </div>
                <p className="text-sm text-slate-700 line-clamp-3">{e.description}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    onClick={() => setUserIntent(e.id, "going")}
                    className={`px-3 py-1.5 rounded-xl text-sm border ${intent[e.id] === "going" ? "bg-slate-900 text-white" : "bg-white"}`}
                  >
                    Vado
                  </button>
                  <button
                    onClick={() => setUserIntent(e.id, "maybe")}
                    className={`px-3 py-1.5 rounded-xl text-sm border ${intent[e.id] === "maybe" ? "bg-slate-900 text-white" : "bg-white"}`}
                  >
                    Forse
                  </button>
                  <button
                    onClick={() => setUserIntent(e.id, "saved")}
                    className={`ml-auto px-3 py-1.5 rounded-xl text-sm border ${intent[e.id] === "saved" ? "bg-amber-300" : "bg-white"}`}
                    title="Salva nei preferiti"
                  >
                    ★ Salva
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-slate-500 flex flex-wrap gap-3 items-center">
          <span>© {new Date().getFullYear()} Eventi Solidali</span>
          <span className="hidden md:inline">·</span>
          <span>Roma · Bologna · Milano · Napoli (pilota)</span>
          <span className="hidden md:inline">·</span>
          <span>Accessibilità: Rampe, LIS (campi iniziali)</span>
        </div>
      </footer>
    </div>
  );
}
