"use client";

import { Card } from "@/components/ui/card";
import { BasicInfoCard } from "./basic-info-card";
import { FormFields } from "./form-fields";
import { TemplateFormData } from "@/types/template";

interface FormBuilderProps {
  formData: TemplateFormData;
  onChange: (data: Partial<TemplateFormData>) => void;
  onSave: () => void;
  onPreview: () => void;
  isSaving: boolean;
}

export function FormBuilder({
  formData,
  onChange,
  onSave,
  onPreview,
  isSaving
}: FormBuilderProps) {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
      {/* Columna izquierda: Información básica - Más estrecha */}
      <div className="xl:col-span-4 space-y-6">
        <BasicInfoCard
          selectedIcon={formData.selectedIcon}
          title={formData.title}
          description={formData.description}
          tags={formData.tags}
          onIconChange={(selectedIcon) => onChange({ selectedIcon })}
          onTitleChange={(title) => onChange({ title })}
          onDescriptionChange={(description) => onChange({ description })}
          onTagsChange={(tags) => onChange({ tags })}
        />
      </div>

      {/* Columna derecha: Campos del formulario - Más ancha */}
      <div className="xl:col-span-8 space-y-6">
        <FormFields
          fields={formData.fields}
          onFieldsChange={(fields) => onChange({ fields })}
        />
      </div>
    </div>
  );
}