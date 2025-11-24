"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SearchInput } from "@/components/templates/search-input";
import { TagsFilter } from "@/components/templates/tags-filter";
import { CreateTemplateCard } from "@/components/templates/create-template-card";
import { TemplateCard } from "@/components/templates/template-card";
import { DeleteConfirmDialog } from "@/components/templates/delete-confirm-dialog";
import { useTemplates } from "@/hooks/use-templates";
import { Template } from "@/types/template";
import { toast } from "sonner";

export default function TemplatesPage() {
  const router = useRouter();
  
  const {
    templates,
    filters,
    stats,
    updateSearch,
    updateFilters,
    clearFilters,
    toggleFavorite,
    duplicateTemplate,
    deleteTemplate
  } = useTemplates();

  // Estado para diálogos
  const [deleteDialog, setDeleteDialog] = useState<{
    open: boolean;
    template: Template | null;
  }>({
    open: false,
    template: null
  });

  // Handlers para las acciones de las plantillas
  const handleCreateTemplate = () => {
    console.log("Navegando al constructor de plantillas");
    router.push('/templates/new');
  };

  const handleUseTemplate = (template: Template) => {
    console.log("Usar plantilla:", template);
    toast.success(`Usando plantilla: ${template.title}`);
  };

  const handleEditTemplate = (template: Template) => {
    console.log("Editar plantilla:", template);
    router.push(`/templates/${template.id}/edit`);
  };

  const handleDuplicateTemplate = (template: Template) => {
    console.log("Duplicar plantilla:", template);
    duplicateTemplate(template.id);
    toast.success(`Plantilla duplicada: ${template.title}`);
  };

  const handleShareTemplate = (template: Template) => {
    console.log("Compartir plantilla:", template);
    navigator.clipboard.writeText(`${window.location.origin}/templates/${template.id}`);
    toast.success("Enlace copiado al portapapeles");
  };

  const handleDeleteTemplate = (template: Template) => {
    setDeleteDialog({
      open: true,
      template
    });
  };

  const handleConfirmDelete = (template: Template) => {
    deleteTemplate(template.id);
    toast.success(`Plantilla eliminada: ${template.title}`);
    setDeleteDialog({ open: false, template: null });
  };

  const handleToggleFavorite = (template: Template) => {
    toggleFavorite(template.id);
    const action = template.isFavorite ? "eliminada de" : "agregada a";
    toast.success(`Plantilla ${action} favoritos`);
  };

  const hasActiveFilters = filters.search || filters.selectedTags.length > 0 || filters.showFavorites;

  return (
    <ContentLayout title="Templates">
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Templates</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-6 mb-6">
        <div>
          <h1 className="text-2xl font-bold">Plantillas</h1>
          <p className="text-muted-foreground">
            Elige una plantilla o crea la tuya personalizada.
          </p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold">{stats.filtered} de {stats.total}</p>
          <p className="text-sm text-muted-foreground">plantillas</p>
        </div>
      </div>

      {/* 2. Barra de Filtros */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-6">
        <div className="flex-1 min-w-0">
          <SearchInput
            value={filters.search}
            onChange={updateSearch}
            placeholder="Buscar por título, descripción o etiqueta..."
          />
        </div>
        <div className="flex-shrink-0">
          <TagsFilter 
            filters={filters}
            onFiltersChange={updateFilters}
          />
        </div>
      </div>

      {/* Filtros activos */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2 mb-6">
          <span className="text-sm text-muted-foreground">Filtros activos:</span>
          
          {filters.search && (
            <Badge variant="secondary" className="gap-1">
              Búsqueda: &ldquo;{filters.search}&rdquo;
              <button
                onClick={() => updateSearch("")}
                className="ml-1 hover:bg-destructive/10 rounded-full"
              >
                ×
              </button>
            </Badge>
          )}
          
          {filters.showFavorites && (
            <Badge variant="secondary" className="gap-1">
              Solo favoritos
              <button
                onClick={() => updateFilters({ ...filters, showFavorites: false })}
                className="ml-1 hover:bg-destructive/10 rounded-full"
              >
                ×
              </button>
            </Badge>
          )}
          
          {filters.selectedTags.map(tag => (
            <Badge key={tag} variant="secondary" className="gap-1">
              {tag}
              <button
                onClick={() => updateFilters({
                  ...filters,
                  selectedTags: filters.selectedTags.filter(t => t !== tag)
                })}
                className="ml-1 hover:bg-destructive/10 rounded-full"
              >
                ×
              </button>
            </Badge>
          ))}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            Limpiar todos
          </Button>
        </div>
      )}

      {/* 3. Cuadrícula de Plantillas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <CreateTemplateCard onClick={handleCreateTemplate} />

        {templates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            onUse={handleUseTemplate}
            onEdit={handleEditTemplate}
            onDuplicate={handleDuplicateTemplate}
            onShare={handleShareTemplate}
            onDelete={handleDeleteTemplate}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </div>

      {/* No hay resultados */}
      {templates.length === 0 && hasActiveFilters && (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground mb-2">
            No se encontraron plantillas
          </p>
          <p className="text-sm text-muted-foreground mb-4">
            Intenta ajustar los filtros de búsqueda
          </p>
          <Button onClick={clearFilters} variant="outline">
            Limpiar filtros
          </Button>
        </div>
      )}

      {/* Diálogo de confirmación de eliminación - CORREGIDO */}
      <DeleteConfirmDialog
        template={deleteDialog.template}
        open={deleteDialog.open}
        onOpenChange={(open) => setDeleteDialog(prev => ({ ...prev, open }))}
        onConfirm={handleConfirmDelete}
      />
    </ContentLayout>
  );
}