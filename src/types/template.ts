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
  id: string;
  label: string;
  src: string; // ← Cambiar de 'emoji' a 'src' para la ruta de la imagen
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

// Actualizar la lista de iconos con las imágenes PNG
export const TEMPLATE_ICONS: TemplateIcon[] = [
  { id: "code", label: "Code", src: "/icon-form/icon-code.png" },
  { id: "language", label: "Language", src: "/icon-form/icon-language.png" },
  { id: "math", label: "Math", src: "/icon-form/icon-math.png" },
  { id: "memo", label: "Memo", src: "/icon-form/icon-memo.png" },
  { id: "science", label: "Science", src: "/icon-form/icon-science.png" },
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