"use client";
import Link from "next/link";
import { useState } from "react";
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
    console.log("Crear nueva plantilla");
    toast.success("Redirigiendo al editor de plantillas...");
    // Aquí navegarías al editor de plantillas
    // router.push('/templates/create');
  };

  const handleUseTemplate = (template: Template) => {
    console.log("Usar plantilla:", template.title);
    toast.success(`Usando plantilla: ${template.title}`);
    // Aquí navegarías al uso de la plantilla
    // router.push(`/templates/${template.id}/use`);
  };

  const handleEditTemplate = (template: Template) => {
    console.log("Editar plantilla:", template.title);
    toast.success(`Editando plantilla: ${template.title}`);
    // Aquí navegarías al editor con la plantilla cargada
    // router.push(`/templates/${template.id}/edit`);
  };

  const handleDuplicateTemplate = (template: Template) => {
    const newTemplate = duplicateTemplate(template.id);
    if (newTemplate) {
      toast.success(`Plantilla duplicada: ${newTemplate.title}`);
    }
  };

  const handleShareTemplate = (template: Template) => {
    // Simular copia al portapapeles
    const shareUrl = `${window.location.origin}/templates/${template.id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      toast.success("Enlace copiado al portapapeles");
    }).catch(() => {
      toast.error("Error al copiar el enlace");
    });
  };

  const handleDeleteTemplate = (template: Template) => {
    setDeleteDialog({
      open: true,
      template
    });
  };

  const confirmDeleteTemplate = (template: Template) => {
    deleteTemplate(template.id);
    toast.success(`Plantilla eliminada: ${template.title}`);
  };

  const handleToggleFavorite = (template: Template) => {
    toggleFavorite(template.id);
    const message = template.isFavorite 
      ? `Removido de favoritos: ${template.title}`
      : `Agregado a favoritos: ${template.title}`;
    toast.success(message);
  };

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

      {/* Contenido principal */}
      <div className="space-y-6 mt-6">
        {/* 1. Cabecera con estadísticas */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Plantillas</h1>
              <p className="text-muted-foreground">
                Elige una plantilla o crea la tuya personalizada.
              </p>
            </div>
            {/* Estadísticas */}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Badge variant="secondary">
                {stats.filtered} de {stats.total}
              </Badge>
              {stats.hasActiveFilters && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={clearFilters}
                  className="h-auto p-1 text-xs"
                >
                  Limpiar filtros
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* 2. Barra de Filtros */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Buscador - Ocupa la mayoría del espacio */}
          <div className="flex-1 min-w-0"> {/* ← min-w-0 previene overflow en flex */}
            <SearchInput
              value={filters.search}
              onChange={updateSearch}
              placeholder="Buscar por título, descripción o etiqueta..."
            />
          </div>

          {/* Filtro de Etiquetas - Tamaño fijo */}
          <div className="flex-shrink-0"> {/* ← flex-shrink-0 mantiene el tamaño del botón */}
            <TagsFilter 
              filters={filters}
              onFiltersChange={updateFilters}
            />
          </div>
        </div>

        {/* 3. Cuadrícula de Plantillas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Tarjeta "Crear Nueva Plantilla" */}
          <CreateTemplateCard onClick={handleCreateTemplate} />

          {/* Plantillas existentes */}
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

        {/* Mensaje cuando no hay resultados */}
        {templates.length === 0 && (
          <div className="text-center py-12 space-y-4">
            <div className="text-6xl opacity-20">🔍</div>
            <div className="space-y-2">
              <p className="text-lg font-medium">No se encontraron plantillas</p>
              <p className="text-muted-foreground">
                {stats.hasActiveFilters 
                  ? "Intenta ajustar los filtros de búsqueda"
                  : "Crea tu primera plantilla para empezar"
                }
              </p>
            </div>
            {stats.hasActiveFilters && (
              <Button onClick={clearFilters} variant="outline">
                Limpiar todos los filtros
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Dialog de confirmación para eliminar */}
      <DeleteConfirmDialog
        template={deleteDialog.template}
        open={deleteDialog.open}
        onOpenChange={(open) => setDeleteDialog({ ...deleteDialog, open })}
        onConfirm={confirmDeleteTemplate}
      />
    </ContentLayout>
  );
}