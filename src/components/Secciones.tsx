import type { Banda, Banner, CategoriaVisual, Confianza, Negocio } from "../types";
import { urlWhatsApp } from "../utils/format";
import { Img } from "./Img";
import { Reveal } from "./Reveal";
import { IconoCambio, IconoChat, IconoEnvio, IconoFlecha, IconoPago, IconoWA } from "./Iconos";

type Filtrar = (f: string) => void;

export function Hero({ n }: { n: Negocio }) {
  return (
    <section id="inicio" className="hero" style={n.heroImagen ? { backgroundImage: `url(${n.heroImagen})` } : undefined}>
      <div className="hero-texto">
        <h1>{n.heroTitulo ?? n.nombre} <em>{n.heroTituloCursiva}</em></h1>
        <a className="btn btn-linea btn-claro" href="#catalogo">{n.heroBoton ?? "Ver colección"}</a>
      </div>
      <a className="hero-flecha" href="#categorias" aria-label="Bajar"><IconoFlecha /></a>
    </section>
  );
}

export function Categorias({ titulo, items, filtrar }: { titulo?: string; items: CategoriaVisual[]; filtrar: Filtrar }) {
  if (!items.length) return null;
  return (
    <section id="categorias" className="seccion centrado">
      <Reveal><h2 className="titulo">{titulo ?? "Compra la colección"}</h2></Reveal>
      <div className="cats">
        {items.map((c, i) => (
          <Reveal key={c.nombre} delay={i * 90}>
            <a href="#catalogo" className="cat" onClick={() => filtrar(c.filtro)}>
              <Img src={c.imagen} alt={c.nombre} tono={i} />
              <span className="etiqueta">{c.nombre}</span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Bandas({ items, filtrar }: { items: Banda[]; filtrar: Filtrar }) {
  return (
    <>
      {items.map((b, i) => (
        <section key={b.titulo} className={`banda ${b.lado === "izquierda" ? "inv" : ""}`}>
          <Reveal className="banda-fotos">
            <Img src={b.imagen1} alt={b.titulo} tono={i} className="f1" />
            <Reveal delay={160} className="f2"><Img src={b.imagen2} alt={b.enlaceTexto} tono={i + 2} /></Reveal>
          </Reveal>
          <Reveal delay={120} className="banda-texto">
            <span className="etiqueta">{b.etiqueta}</span>
            <h2 className="titulo">{b.titulo}</h2>
            <p>{b.texto}</p>
            <a className="enlace" href="#catalogo" onClick={() => filtrar(b.filtro)}>{b.enlaceTexto}</a>
          </Reveal>
        </section>
      ))}
    </>
  );
}

export function Marquee({ frase }: { frase: string }) {
  return (
    <div className="marquee" aria-label={frase}>
      <div className="marquee-pista" aria-hidden="true">
        {[0, 1, 2, 3].map((k) => <span key={k}>{frase}</span>)}
      </div>
    </div>
  );
}

export function BannerEspecial({ b, filtrar }: { b: Banner; filtrar: Filtrar }) {
  return (
    <section className="banner" style={b.imagen ? { backgroundImage: `url(${b.imagen})` } : undefined}>
      <Reveal className="banner-texto">
        <span className="etiqueta">{b.etiqueta}</span>
        <h2 className="titulo">{b.titulo}</h2>
        <p>{b.texto}</p>
        <a className="btn" href="#catalogo" onClick={() => filtrar(b.filtro)}>{b.boton}</a>
      </Reveal>
    </section>
  );
}

export function Marca({ n }: { n: Negocio }) {
  if (!n.marcaTitulo) return null;
  return (
    <section className="seccion centrado marca">
      <Reveal>
        <span className="etiqueta">Sobre nosotros</span>
        <h2 className="titulo">{n.marcaTitulo}</h2>
        <p>{n.marcaTexto}</p>
        <div className="botones">
          <a className="btn btn-linea" href="#contacto">Conoce más</a>
          <a className="btn" href="#catalogo">Ver lo nuevo</a>
        </div>
      </Reveal>
    </section>
  );
}

const ICONOS = { envio: IconoEnvio, cambio: IconoCambio, chat: IconoChat, pago: IconoPago };

export function Confianzas({ items }: { items: Confianza[] }) {
  if (!items.length) return null;
  return (
    <section className="confianza">
      {items.map((c) => {
        const I = ICONOS[c.icono] ?? IconoChat;
        return (
          <div key={c.titulo}><I /><strong>{c.titulo}</strong><span>{c.texto}</span></div>
        );
      })}
    </section>
  );
}

export function Footer({ n }: { n: Negocio }) {
  const wa = urlWhatsApp(n.whatsapp, `Hola ${n.nombre}, quiero información.`);
  return (
    <>
      <footer id="contacto" className="footer">
        <div>
          <strong className="logo">{n.nombre}</strong>
          <p>{n.eslogan}</p>
        </div>
        <div>
          <strong>Atención</strong>
          <p>{n.horario}</p>
          <p>{n.ubicacion}</p>
        </div>
        <div>
          <strong>Contacto</strong>
          <p><a href={wa} target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a></p>
          {n.instagram && <p><a href={`https://instagram.com/${n.instagram}`} target="_blank" rel="noopener noreferrer">Instagram @{n.instagram}</a></p>}
        </div>
        <p className="legal">© {new Date().getFullYear()} {n.nombre}. Todos los derechos reservados.</p>
      </footer>
      <a className="wa-flotante" href={wa} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp"><IconoWA /></a>
    </>
  );
}
