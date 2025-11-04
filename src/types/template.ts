export interface Template {
  id: string;
  title: string;
  description: string;
  fieldsCount: number;
  tags: Array<{
    name: string;
    color: TagColor;
  }>;
  isFavorite: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface FilterState {
  search: string;
  showFavorites: boolean;
  selectedTags: string[];
}

export type TagColor = 'blue' | 'green' | 'red' | 'orange' | 'purple';

export interface TagOption {
  name: string;
  color: TagColor;
  count: number; // Para mostrar cuántas plantillas tienen esta etiqueta
}

export interface TemplateField {
  id: string;
  label: string;
  hiddenPrompt: string;
  placeholder?: string;
  required: boolean;
  order: number;
}

export interface TemplateIcon {
  emoji: string;
  label: string;
}

export interface TemplateBuilder {
  selectedIcon: TemplateIcon;
  title: string;
  description: string;
  tags: string[];
  fields: TemplateField[];
}

export interface TemplateFormData {
  title: string;
  description: string;
  selectedIcon: TemplateIcon;
  tags: string[];
  fields: TemplateField[];
}

// Lista de iconos disponibles
export const TEMPLATE_ICONS: TemplateIcon[] = [
  { emoji: '📚', label: 'Libro' },
  { emoji: '🎯', label: 'Objetivo' },
  { emoji: '✏️', label: 'Lápiz' },
  { emoji: '🧪', label: 'Química' },
  { emoji: '📝', label: 'Nota' },
  { emoji: '🎨', label: 'Arte' },
  { emoji: '🔬', label: 'Ciencia' },
  { emoji: '📊', label: 'Gráfico' },
  { emoji: '🏆', label: 'Premio' },
  { emoji: '💡', label: 'Idea' },
  { emoji: '📋', label: 'Formulario' },
  { emoji: '🎪', label: 'Entretenimiento' },
  { emoji: '📖', label: 'Lectura' },
  { emoji: '🎵', label: 'Música' },
  { emoji: '🌟', label: 'Estrella' },
  { emoji: '🔥', label: 'Popular' },
  { emoji: '⚡', label: 'Rápido' },
  { emoji: '🚀', label: 'Avanzado' },
  { emoji: '💬', label: 'Comunicación' },
  { emoji: '🎭', label: 'Teatro' }
];

// Lista de etiquetas predefinidas
export const TEMPLATE_TAGS = [
  'Planificación',
  'Rápido',
  'Evaluación',
  'Química',
  'Comunicación',
  'Actividades',
  'Creatividad',
  'Matemáticas',
  'Historia',
  'Ciencias',
  'Literatura',
  'Idiomas'
];