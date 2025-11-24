"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Play } from "lucide-react";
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
import { FormBuilder } from "@/components/template-builder/form-builder";
import { TemplateFormData, TemplateIcon, TEMPLATE_ICONS } from "@/types/template";
import { toast } from "sonner";

export default function NewTemplatePage() {
  // Estado inicial del formulario
  const [formData, setFormData] = useState<TemplateFormData>({
    title: "Nueva Plantilla",
    description: "Describe lo que hará tu plantilla personalizada.",
    selectedIcon: TEMPLATE_ICONS[0], // Esto ahora apuntará al primer icono PNG
    tags: [],
    fields: []
  });

  const [isSaving, setIsSaving] = useState(false);

  // Handler para actualizar los datos del formulario
  const handleFormDataChange = (newData: Partial<TemplateFormData>) => {
    setFormData(prev => ({ ...prev, ...newData }));
  };

  // Handler para guardar la plantilla
  const handleSave = async () => {
    try {
      setIsSaving(true);
      
      // Validaciones básicas
      if (!formData.title.trim()) {
        toast.error("El título es requerido");
        return;
      }
      
      if (!formData.description.trim()) {
        toast.error("La descripción es requerida");
        return;
      }

      if (formData.fields.length === 0) {
        toast.error("Debe agregar al menos un campo");
        return;
      }

      // Simular guardado (aquí iría la llamada a la API)
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simular éxito
      toast.success("Plantilla guardada exitosamente");
      
    } catch (error) {
      toast.error("Error al guardar la plantilla");
      console.error("Error:", error);
    } finally {
      setIsSaving(false);
    }
  };

  // Handler para probar la plantilla
  const handleTestTemplate = () => {
    if (formData.fields.length === 0) {
      toast.error("Agregue al menos un campo para probar la plantilla");
      return;
    }
    
    toast.success("Abriendo modo de prueba...");
    // Aquí abriríamos un modal o navegaríamos a una página de preview
  };

  return (
    <ContentLayout title="Crear Plantilla">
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
            <BreadcrumbLink asChild>
              <Link href="/templates">Templates</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Crear</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header mejorado */}
      <div className="mt-6 mb-8">
        <div className="flex items-start gap-4 mb-6">
          <Button variant="outline" size="sm" asChild>
            <Link href="/templates" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Volver
            </Link>
          </Button>
        </div>
        
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Crear Nueva Plantilla</h1>
            <p className="text-muted-foreground mt-2">
              Diseña tu propio formulario personalizado para generar contenido con IA
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              onClick={handleTestTemplate}
              disabled={formData.fields.length === 0}
              className="flex items-center gap-2"
            >
              <Play className="h-4 w-4" />
              Probar Plantilla
            </Button>
            <Button 
              onClick={handleSave} 
              disabled={isSaving}
              className="min-w-[120px]"
            >
              {isSaving ? "Guardando..." : "Guardar"}
            </Button>
          </div>
        </div>
      </div>

      {/* Contenido principal - FormBuilder */}
      <div className="pb-8">
        <FormBuilder
          formData={formData}
          onChange={handleFormDataChange}
          onSave={handleSave}
          onPreview={handleTestTemplate}
          isSaving={isSaving}
        />
      </div>
    </ContentLayout>
  );
}