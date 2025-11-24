"use client";

import { Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FieldCard } from "./field-card";
import { TemplateField } from "@/types/template";

interface FormFieldsProps {
  fields: TemplateField[];
  onFieldsChange: (fields: TemplateField[]) => void;
}

export function FormFields({ fields, onFieldsChange }: FormFieldsProps) {
  const addField = () => {
    const newField: TemplateField = {
      id: `field-${Date.now()}`,
      label: "",
      hiddenPrompt: "",
      placeholder: "",
      required: false,
      order: fields.length
    };
    onFieldsChange([...fields, newField]);
  };

  const updateField = (fieldId: string, updates: Partial<TemplateField>) => {
    onFieldsChange(
      fields.map(field => 
        field.id === fieldId ? { ...field, ...updates } : field
      )
    );
  };

  const removeField = (fieldId: string) => {
    onFieldsChange(fields.filter(field => field.id !== fieldId));
  };

  const moveField = (fieldId: string, direction: 'up' | 'down') => {
    const currentIndex = fields.findIndex(field => field.id === fieldId);
    if (currentIndex === -1) return;

    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= fields.length) return;

    const newFields = [...fields];
    [newFields[currentIndex], newFields[newIndex]] = [newFields[newIndex], newFields[currentIndex]];
    
    // Actualizar el orden
    newFields.forEach((field, index) => {
      field.order = index;
    });

    onFieldsChange(newFields);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Campos de la Plantilla</CardTitle>
          <Button onClick={addField} size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Añadir Campo
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {fields.length === 0 ? (
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
            <div className="text-muted-foreground">
              <Plus className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No hay campos aún.</p>
              <p className="text-xs">Haz clic en &quot;Añadir Campo&quot; para comenzar.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {fields.map((field, index) => (
              <FieldCard
                key={field.id}
                field={field}
                isFirst={index === 0}
                isLast={index === fields.length - 1}
                onUpdate={(updates) => updateField(field.id, updates)}
                onRemove={() => removeField(field.id)}
                onMove={(direction) => moveField(field.id, direction)}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}