import { useState, useMemo, useCallback } from 'react';
import { Template, FilterState } from '@/types/template';
import { mockTemplates, filterTemplates, getFilterStats } from '@/data/mock-templates';

export function useTemplates() {
  const [templates, setTemplates] = useState<Template[]>(mockTemplates);
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    showFavorites: false,
    selectedTags: []
  });

  // Plantillas filtradas memoizadas
  const filteredTemplates = useMemo(() => {
    return filterTemplates(templates, filters.search, filters.showFavorites, filters.selectedTags);
  }, [templates, filters]);

  // Estadísticas memoizadas
  const stats = useMemo(() => {
    return getFilterStats(templates, filters);
  }, [templates, filters]);

  // Handlers de filtros
  const updateSearch = useCallback((search: string) => {
    setFilters(prev => ({ ...prev, search }));
  }, []);

  const updateFilters = useCallback((newFilters: FilterState) => {
    setFilters(newFilters);
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({
      search: "",
      showFavorites: false,
      selectedTags: []
    });
  }, []);

  // Handlers de plantillas
  const toggleFavorite = useCallback((templateId: string) => {
    setTemplates(prev => 
      prev.map(template => 
        template.id === templateId 
          ? { ...template, isFavorite: !template.isFavorite }
          : template
      )
    );
  }, []);

  const duplicateTemplate = useCallback((templateId: string) => {
    const template = templates.find(t => t.id === templateId);
    if (!template) return;

    const newTemplate: Template = {
      ...template,
      id: `${template.id}_copy_${Date.now()}`,
      title: `${template.title} (Copia)`,
      isFavorite: false,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    setTemplates(prev => [newTemplate, ...prev]);
    return newTemplate;
  }, [templates]);

  const deleteTemplate = useCallback((templateId: string) => {
    setTemplates(prev => prev.filter(t => t.id !== templateId));
  }, []);

  return {
    // Estado
    templates: filteredTemplates,
    allTemplates: templates,
    filters,
    stats,
    
    // Acciones de filtros
    updateSearch,
    updateFilters,
    clearFilters,
    
    // Acciones de plantillas
    toggleFavorite,
    duplicateTemplate,
    deleteTemplate
  };
}