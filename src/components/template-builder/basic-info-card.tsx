"use client";

import { useState } from "react";
import Image from "next/image"; // ← AGREGAR esta importación
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { X } from "lucide-react";
import { TemplateIcon, TEMPLATE_ICONS, TEMPLATE_TAGS } from "@/types/template";
import { getTagColorClassesByName } from "@/lib/tag-colors";

interface BasicInfoCardProps {
  selectedIcon: TemplateIcon;
  title: string;
  description: string;
  tags: string[];
  onIconChange: (icon: TemplateIcon) => void;
  onTitleChange: (title: string) => void;
  onDescriptionChange: (description: string) => void;
  onTagsChange: (tags: string[]) => void;
}

export function BasicInfoCard({
  selectedIcon,
  title,
  description,
  tags,
  onIconChange,
  onTitleChange,
  onDescriptionChange,
  onTagsChange
}: BasicInfoCardProps) {
  const [isIconPopoverOpen, setIsIconPopoverOpen] = useState(false);
  const [tagInput, setTagInput] = useState("");

  const handleIconSelect = (icon: TemplateIcon) => {
    onIconChange(icon);
    setIsIconPopoverOpen(false);
  };

  const addTag = (tagName: string) => {
    if (tagName.trim() && !tags.includes(tagName.trim())) {
      onTagsChange([...tags, tagName.trim()]);
    }
    setTagInput("");
  };

  const removeTag = (tagToRemove: string) => {
    onTagsChange(tags.filter(tag => tag !== tagToRemove));
  };

  const handleTagInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag(tagInput);
    }
  };

  return (
    <Card className="h-fit">
      <CardHeader>
        <CardTitle>Información Básica</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Icono y Título - Layout mejorado */}
        <div className="space-y-4">
          {/* Selector de Icono - ACTUALIZADO para imágenes PNG */}
          <div className="flex flex-col items-center space-y-3">
            <Label className="text-sm font-medium">Icono</Label>
            <Popover open={isIconPopoverOpen} onOpenChange={setIsIconPopoverOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-20 h-20 p-2 border-2 border-dashed hover:border-primary/50 bg-muted/30"
                >
                  <Image
                    src={selectedIcon.src}
                    alt={selectedIcon.label}
                    width={56}
                    height={56}
                    className="object-contain"
                  />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-96 max-h-80 overflow-y-auto">
                <div className="p-2">
                  <h4 className="font-medium mb-3 text-center">Selecciona un icono</h4>
                  <div className="grid grid-cols-5 gap-3">
                    {TEMPLATE_ICONS.map((icon) => (
                      <Button
                        key={icon.id}
                        variant="ghost"
                        className="w-16 h-16 p-2 hover:bg-accent border-2 border-transparent hover:border-primary/30 transition-all"
                        onClick={() => handleIconSelect(icon)}
                        title={icon.label}
                      >
                        <Image
                          src={icon.src}
                          alt={icon.label}
                          width={48}
                          height={48}
                          className="object-contain"
                        />
                      </Button>
                    ))}
                  </div>
                </div>
              </PopoverContent>
            </Popover>
            {/* Nombre del icono seleccionado */}
            <p className="text-xs text-muted-foreground text-center">
              {selectedIcon.label}
            </p>
          </div>

          {/* Título */}
          <div>
            <Label htmlFor="title" className="text-sm font-medium mb-3 block">
              Título
            </Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              placeholder="Ej. Plan de Clase Rápido"
              className="text-base font-medium"
            />
          </div>
        </div>

        {/* Descripción */}
        <div>
          <Label htmlFor="description" className="text-sm font-medium mb-3 block">
            Descripción
          </Label>
          <Textarea
            id="description"
            value={description}
            onChange={(e) => onDescriptionChange(e.target.value)}
            placeholder="Describe lo que hará tu plantilla personalizada"
            rows={4}
            className="resize-none"
          />
        </div>

        {/* Etiquetas con colores dinámicos */}
        <div>
          <Label className="text-sm font-medium mb-3 block">
            Etiquetas
          </Label>
          
          {/* Etiquetas existentes con colores */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {tags.map((tag) => (
                <Badge
                  key={tag}
                  className={`${getTagColorClassesByName(tag)} flex items-center gap-1 text-xs font-medium px-2 py-1`}
                >
                  {tag}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-0 w-3 h-3 hover:bg-transparent opacity-70 hover:opacity-100"
                    onClick={() => removeTag(tag)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </Badge>
              ))}
            </div>
          )}

          {/* Etiquetas sugeridas */}
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              {TEMPLATE_TAGS.filter(tag => !tags.includes(tag)).slice(0, 6).map((tag) => (
                <Button
                  key={tag}
                  variant="outline"
                  size="sm"
                  onClick={() => addTag(tag)}
                  className="h-7 text-xs border-dashed hover:border-solid"
                >
                  + {tag}
                </Button>
              ))}
            </div>

            {/* Input para nueva etiqueta */}
            <Input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagInputKeyDown}
              placeholder="Escribe una etiqueta y presiona Enter..."
              className="text-sm"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}