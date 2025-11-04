"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Trash2, Info, ChevronUp, ChevronDown } from "lucide-react";
import { TemplateField } from "@/types/template";

interface FieldCardProps {
  field: TemplateField;
  isFirst: boolean;
  isLast: boolean;
  onUpdate: (updates: Partial<TemplateField>) => void;
  onRemove: () => void;
  onMove: (direction: 'up' | 'down') => void;
}

export function FieldCard({ 
  field, 
  isFirst, 
  isLast, 
  onUpdate, 
  onRemove, 
  onMove 
}: FieldCardProps) {
  const [showPromptInput, setShowPromptInput] = useState(false);

  return (
    <Card className="relative">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <Label htmlFor={`label-${field.id}`} className="text-sm font-medium">
              Nombre del Campo
            </Label>
          </div>
          
          <div className="flex items-center gap-1">
            {/* Botones de orden */}
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onMove('up')}
              disabled={isFirst}
            >
              <ChevronUp className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => onMove('down')}
              disabled={isLast}
            >
              <ChevronDown className="w-4 h-4" />
            </Button>
            
            {/* Botón eliminar */}
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-destructive hover:text-destructive"
              onClick={onRemove}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Nombre del campo */}
        <Input
          id={`label-${field.id}`}
          value={field.label}
          onChange={(e) => onUpdate({ label: e.target.value })}
          placeholder="Ej. Tema de la lección, Grado, Asignatura"
        />

        {/* Placeholder */}
        <div>
          <Label htmlFor={`placeholder-${field.id}`} className="text-sm font-medium mb-2 block">
            Texto de ayuda (placeholder)
          </Label>
          <Input
            id={`placeholder-${field.id}`}
            value={field.placeholder || ""}
            onChange={(e) => onUpdate({ placeholder: e.target.value })}
            placeholder="Ej. Introduce el tema principal..."
          />
        </div>

        {/* Campo requerido */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Label htmlFor={`required-${field.id}`} className="text-sm font-medium">
              Campo obligatorio
            </Label>
          </div>
          <Switch
            id={`required-${field.id}`}
            checked={field.required}
            onCheckedChange={(checked) => onUpdate({ required: checked })}
          />
        </div>

        {/* Indicación (Prompt Oculto) */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Label className="text-sm font-medium">
              Indicación para la IA
            </Label>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-5 w-5"
                  >
                    <Info className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="max-w-xs text-xs">
                    Proporciona información o instrucciones específicas a la IA 
                    sobre cómo usar este campo para generar contenido.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          
          {!showPromptInput ? (
            <Button
              variant="outline"
              onClick={() => setShowPromptInput(true)}
              className="w-full justify-start text-muted-foreground"
            >
              {field.hiddenPrompt ? "Editar indicación..." : "Agregar indicación para la IA..."}
            </Button>
          ) : (
            <div className="space-y-2">
              <Textarea
                value={field.hiddenPrompt}
                onChange={(e) => onUpdate({ hiddenPrompt: e.target.value })}
                placeholder="Ej. Usa este campo como el tema principal para generar el contenido educativo. Debe ser específico y apropiado para el nivel educativo."
                rows={3}
              />
              <div className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => setShowPromptInput(false)}
                >
                  Guardar
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowPromptInput(false)}
                >
                  Cancelar
                </Button>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}