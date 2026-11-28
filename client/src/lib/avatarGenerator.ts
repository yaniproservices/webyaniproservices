/**
 * Avatar Generator - Genera avatares con iniciales basados en nombre
 */

// Colores vibrantes para los avatares
const COLORS = [
  "#FF6B6B", // Rojo
  "#4ECDC4", // Turquesa
  "#45B7D1", // Azul
  "#FFA07A", // Salmón
  "#98D8C8", // Menta
  "#F7DC6F", // Amarillo
  "#BB8FCE", // Púrpura
  "#85C1E2", // Azul claro
  "#F8B88B", // Naranja
  "#52C4A1", // Verde
];

/**
 * Genera un color consistente basado en el nombre
 */
function getColorFromName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % COLORS.length;
  return COLORS[index];
}

/**
 * Obtiene las iniciales del nombre
 */
function getInitials(name: string): string {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

/**
 * Genera un SVG de avatar con iniciales
 */
export function generateAvatarSVG(name: string): string {
  const initials = getInitials(name);
  const color = getColorFromName(name);

  const svg = `
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="24" fill="${color}"/>
      <text x="24" y="24" font-size="20" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="central" font-family="system-ui, -apple-system, sans-serif">
        ${initials}
      </text>
    </svg>
  `;

  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

/**
 * Genera un avatar en formato data URL
 */
export function getAvatarUrl(name: string): string {
  return generateAvatarSVG(name);
}
