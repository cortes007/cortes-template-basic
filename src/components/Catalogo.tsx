import { useMemo, useState } from "react";
import type { Negocio, Producto } from "../types";
import { descuento, precio, urlWhatsApp } from "../utils/format";
import { Img } from "./Img";
import { Reveal } from "./Reveal";

interface Props { n: Negocio; productos: Producto[]; filtro: string; setFiltro: (f: string) => void }

function Tarjeta({ p, n, i }: { p: Producto; n: Negocio; i: number }) {
  const off = descuento(p.precio, p.precioAnterior);
  const msg = `Hola ${n.nombre}, quiero pedir: ${p.nombre} (${precio(p.precio)})`;
  return (
    <Reveal delay={(i % 4) * 70}>
      <article className={p.agotado ? "tarjeta agotado" : "tarjeta"}>
        <div className="tarjeta-foto">
          <Img src={p.foto} alt={p.nombre} tono={i} />
          {(off > 0 || p.nuevo || p.agotado) && <span className="marca-tarjeta">{p.agotado ? "Agotado" : off > 0 ? `-${off} %` : "Nuevo"}</span>}
        </div>
        <h3>{p.nombre}</h3>
        <p className="precio">{precio(p.precio)} {p.precioAnterior && <s>{precio(p.precioAnterior)}</s>}</p>
        {p.agotado ? (
          <a className="btn btn-linea btn-ancho" href={urlWhatsApp(n.whatsapp, `Hola ${n.nombre}, avísame cuando vuelva: ${p.nombre}`)} target="_blank" rel="noopener noreferrer">Avísame</a>
        ) : (
          <a className="btn btn-linea btn-ancho" href={urlWhatsApp(n.whatsapp, msg)} target="_blank" rel="noopener noreferrer">Pedir por WhatsApp</a>
        )}
      </article>
    </Reveal>
  );
}

export function Catalogo({ n, productos, filtro, setFiltro }: Props) {
  const [q, setQ] = useState("");
  const cats = useMemo(() => ["Todos", ...new Set(productos.map((p) => p.categoria))], [productos]);
  const lista = productos.filter((p) => (filtro === "Todos" || p.categoria === filtro) && p.nombre.toLowerCase().includes(q.toLowerCase()));
  return (
    <section id="catalogo" className="catalogo">
      <div className="pestanas" role="tablist" aria-label="Categorías">
        {cats.map((c) => (
          <button key={c} role="tab" aria-selected={c === filtro} className={c === filtro ? "pestana on" : "pestana"} onClick={() => setFiltro(c)}>{c}</button>
        ))}
      </div>
      <label className="buscar"><span className="sr">Buscar por nombre</span><input type="search" placeholder="Buscar por nombre" value={q} onChange={(e) => setQ(e.target.value)} /></label>
      {lista.length === 0 ? (
        <p className="vacio">No encontramos productos con esa búsqueda. Prueba con otra palabra o escríbenos por WhatsApp.</p>
      ) : (
        <div className="grilla">{lista.map((p, i) => <Tarjeta key={p.id} p={p} n={n} i={i} />)}</div>
      )}
    </section>
  );
}
