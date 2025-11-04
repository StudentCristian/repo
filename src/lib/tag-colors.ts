import { TagColor } from '@/types/template';

// Función para generar color basado en el nombre de la etiqueta
export const getTagColorByName = (tagName: string): TagColor => {
  const colors: TagColor[] = ['blue', 'green', 'red', 'orange', 'purple'];
  
  // Crear un hash simple del nombre para consistencia
  let hash = 0;
  for (let i = 0; i < tagName.length; i++) {
    const char = tagName.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convertir a entero de 32bit
  }
  
  // Usar el hash para seleccionar un color
  const colorIndex = Math.abs(hash) % colors.length;
  return colors[colorIndex];
};

// Versión mejorada que funciona tanto en modo oscuro como claro
export const tagColorVariants: Record<TagColor, string> = {
  blue: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700',
  green: 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-300 dark:border-green-700',
  red: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700',
  orange: 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-700',
  purple: 'bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-700',
};

export const getTagColorClasses = (color: TagColor): string => {
  return tagColorVariants[color] || tagColorVariants.blue;
};

// Nueva función para obtener color automático por nombre
export const getTagColorClassesByName = (tagName: string): string => {
  const color = getTagColorByName(tagName);
  return getTagColorClasses(color);
};

// Función helper para obtener clases de colores para checkboxes en el filtro
export const getTagColorForFilter = (color: TagColor): string => {
  const filterColors: Record<TagColor, string> = {
    blue: 'text-blue-600 dark:text-blue-400',
    green: 'text-green-600 dark:text-green-400',
    red: 'text-red-600 dark:text-red-400',
    orange: 'text-orange-600 dark:text-orange-400',
    purple: 'text-purple-600 dark:text-purple-400',
  };
  return filterColors[color] || filterColors.blue;
};