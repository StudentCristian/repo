import { Template, TagOption } from '@/types/template';

export const mockTags: TagOption[] = [
  { name: 'Planificación', color: 'blue', count: 8 },
  { name: 'Rápido', color: 'green', count: 12 },
  { name: 'Evaluación', color: 'red', count: 6 },
  { name: 'Química', color: 'purple', count: 4 },
  { name: 'Comunicación', color: 'orange', count: 7 },
  { name: 'Actividades', color: 'red', count: 5 },
  { name: 'Creatividad', color: 'orange', count: 3 },
];

export const mockTemplates: Template[] = [
  {
    id: '1',
    title: 'Plan de Clase Rápido',
    description: 'Genera un plan de clase básico en 30 segundos.',
    fieldsCount: 2,
    tags: [
      { name: 'Planificación', color: 'blue' },
      { name: 'Rápido', color: 'green' }
    ],
    isFavorite: false,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    title: 'Generador de Preguntas',
    description: 'Crea preguntas de opción múltiple sobre un tema.',
    fieldsCount: 3,
    tags: [
      { name: 'Evaluación', color: 'red' },
      { name: 'Química', color: 'purple' }
    ],
    isFavorite: true,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-20')
  },
  {
    id: '3',
    title: 'Cuentacuentos Interactivo',
    description: 'Genera historias personalizadas para tus alumnos.',
    fieldsCount: 1,
    tags: [
      { name: 'Actividades', color: 'red' },
      { name: 'Creatividad', color: 'orange' }
    ],
    isFavorite: false,
    createdAt: new Date('2024-01-08'),
    updatedAt: new Date('2024-01-18')
  },
  {
    id: '4',
    title: 'Rúbrica de Evaluación',
    description: 'Genera rúbricas detalladas para calificar proyectos.',
    fieldsCount: 4,
    tags: [
      { name: 'Evaluación', color: 'red' }
    ],
    isFavorite: false,
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-22')
  },
  {
    id: '5',
    title: 'Boletín para Padres',
    description: 'Redacta comunicados y boletines de forma rápida.',
    fieldsCount: 3,
    tags: [
      { name: 'Comunicación', color: 'orange' }
    ],
    isFavorite: false,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-25')
  },
  {
    id: '6',
    title: 'Idea de Actividad Diaria',
    description: 'Genera actividades creativas para cada día.',
    fieldsCount: 2,
    tags: [
      { name: 'Actividades', color: 'red' },
      { name: 'Creatividad', color: 'orange' }
    ],
    isFavorite: true,
    createdAt: new Date('2024-01-03'),
    updatedAt: new Date('2024-01-28')
  }
];

// Función helper para filtrar plantillas (MEJORADA)
export const filterTemplates = (
  templates: Template[],
  search: string,
  showFavorites: boolean,
  selectedTags: string[]
): Template[] => {
  return templates.filter(template => {
    // Filtro de búsqueda (búsqueda en título y descripción, insensible a mayúsculas/minúsculas)
    const searchLower = search.toLowerCase().trim();
    const matchesSearch = searchLower === '' || 
      template.title.toLowerCase().includes(searchLower) ||
      template.description.toLowerCase().includes(searchLower) ||
      template.tags.some(tag => tag.name.toLowerCase().includes(searchLower));

    // Filtro de favoritos
    const matchesFavorites = !showFavorites || template.isFavorite;

    // Filtro de etiquetas (si hay etiquetas seleccionadas, la plantilla debe tener al menos una)
    const matchesTags = selectedTags.length === 0 || 
      selectedTags.some(selectedTag => 
        template.tags.some(tag => tag.name === selectedTag)
      );

    return matchesSearch && matchesFavorites && matchesTags;
  });
};

// Nueva función para obtener estadísticas de filtrado
export const getFilterStats = (
  templates: Template[],
  filters: { search: string; showFavorites: boolean; selectedTags: string[] }
) => {
  const filtered = filterTemplates(templates, filters.search, filters.showFavorites, filters.selectedTags);
  return {
    total: templates.length,
    filtered: filtered.length,
    favorites: templates.filter(t => t.isFavorite).length,
    hasActiveFilters: filters.search !== '' || filters.showFavorites || filters.selectedTags.length > 0
  };
};