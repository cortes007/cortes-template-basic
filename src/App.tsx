import { useEffect, useState } from "react";
import negocioData from "./config/negocio.json";
import productosData from "./config/productos.json";
import type { Negocio, Producto } from "./types";
import { Header } from "./components/Header";
import { Hero, Categorias, Bandas, Marquee, BannerEspecial, Marca, Confianzas, Footer } from "./components/Secciones";
import { Catalogo } from "./components/Catalogo";

const n = negocioData as Negocio;
const productos = productosData as Producto[];

export default function App() {
  const [filtro, setFiltro] = useState("Todos");
  useEffect(() => {
    const c = n.colores, r = document.documentElement.style;
    r.setProperty("--fondo", c.fondo); r.setProperty("--superficie", c.superficie); r.setProperty("--texto", c.texto);
    r.setProperty("--acento", c.acento); r.setProperty("--acento-texto", c.acentoTexto);
    document.title = `${n.nombre} | Catálogo`;
  }, []);
  return (
    <>
      <Header n={n} />
      <main>
        <Hero n={n} />
        <Categorias titulo={n.categoriasTitulo} items={n.categoriasVisuales ?? []} filtrar={setFiltro} />
        <Catalogo n={n} productos={productos} filtro={filtro} setFiltro={setFiltro} />
        <Bandas items={n.bandas ?? []} filtrar={setFiltro} />
        {n.frase && <Marquee frase={n.frase} />}
        {n.bannerEspecial && <BannerEspecial b={n.bannerEspecial} filtrar={setFiltro} />}
        <Marca n={n} />
        <Confianzas items={n.confianza ?? []} />
      </main>
      <Footer n={n} />
    </>
  );
}
