export const urlWhatsApp = (numero: string, mensaje: string) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

export const SALUDO = '¡Hola Bocattopy! Quiero hacer un pedido.';
