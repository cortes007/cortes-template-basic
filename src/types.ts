export interface Colores { fondo: string; superficie: string; texto: string; acento: string; acentoTexto: string }
export interface CategoriaVisual { nombre: string; imagen?: string; filtro: string }
export interface Banda { etiqueta: string; titulo: string; texto: string; enlaceTexto: string; filtro: string; imagen1?: string; imagen2?: string; lado?: "izquierda" | "derecha" }
export interface Banner { etiqueta: string; titulo: string; texto: string; boton: string; filtro: string; imagen?: string }
export interface Confianza { icono: "envio" | "cambio" | "chat" | "pago"; titulo: string; texto: string }
export interface Negocio {
  nombre: string; eslogan: string; whatsapp: string; instagram?: string; horario: string; ubicacion: string; colores: Colores;
  avisoSuperior?: string; heroImagen?: string; heroTitulo?: string; heroTituloCursiva?: string; heroBoton?: string;
  categoriasTitulo?: string; categoriasVisuales?: CategoriaVisual[]; bandas?: Banda[]; frase?: string; bannerEspecial?: Banner;
  marcaTitulo?: string; marcaTexto?: string; confianza?: Confianza[];
}
export interface Producto { id: string; nombre: string; precio: number; categoria: string; descripcion?: string; foto?: string; nuevo?: boolean; precioAnterior?: number; agotado?: boolean }
