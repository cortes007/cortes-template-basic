import { useState } from "react";
import type { Negocio } from "../types";
import { urlWhatsApp } from "../utils/format";
import { IconoWA } from "./Iconos";

export function Header({ n }: { n: Negocio }) {
  const [aviso, setAviso] = useState(true);
  return (
    <>
      {n.avisoSuperior && aviso && (
        <div className="aviso">
          <span>{n.avisoSuperior}</span>
          <button aria-label="Cerrar aviso" onClick={() => setAviso(false)}>×</button>
        </div>
      )}
      <header className="header">
        <a className="logo" href="#inicio">{n.nombre}</a>
        <nav className="nav" aria-label="Principal">
          <a href="#categorias">Colección</a>
          <a href="#catalogo">Catálogo</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <a className="wa-link" href={urlWhatsApp(n.whatsapp, `Hola ${n.nombre}, quiero información.`)} target="_blank" rel="noopener noreferrer">
          <IconoWA /> <span>WhatsApp</span>
        </a>
      </header>
    </>
  );
}
