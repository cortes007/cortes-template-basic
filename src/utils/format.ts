export const urlWhatsApp = (n: string, m: string) => `https://wa.me/${n}?text=${encodeURIComponent(m)}`;
export const precio = (v: number) => new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(v);
export const descuento = (a: number, b?: number) => (b && b > a ? Math.round((1 - a / b) * 100) : 0);
