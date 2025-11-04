"use client";

import { useState } from "react";
import { ChevronDown, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { mockTags } from "@/data/mock-templates";
import { FilterState } from "@/types/template";
import { getTagColorForFilter } from "@/lib/tag-colors";

interface TagsFilterProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export function TagsFilter({ filters, onFiltersChange }: TagsFilterProps) {
  const [open, setOpen] = useState(false);

  const handleShowFavoritesChange = (value: string) => {
    onFiltersChange({
      ...filters,
      showFavorites: value === "favorites"
    });
  };

  const handleTagToggle = (tagName: string, checked: boolean) => {
    const newSelectedTags = checked 
      ? [...filters.selectedTags, tagName]
      : filters.selectedTags.filter(tag => tag !== tagName);
    
    onFiltersChange({
      ...filters,
      selectedTags: newSelectedTags
    });
  };

  const clearAllTags = () => {
    onFiltersChange({
      ...filters,
      selectedTags: [],
      showFavorites: false
    });
  };

  const selectedCount = filters.selectedTags.length + (filters.showFavorites ? 1 : 0);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button 
          variant="outline" 
          className="relative whitespace-nowrap h-10"
        >
          <Tag className="mr-2 h-4 w-4" />
          Etiquetas
          {selectedCount > 0 && (
            <span className="ml-2 px-2 py-0.5 text-xs bg-primary text-primary-foreground rounded-full">
              {selectedCount}
            </span>
          )}
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-0" align="end">
        <div className="p-4 space-y-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <h4 className="font-medium">Filtrar plantillas</h4>
            {selectedCount > 0 && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={clearAllTags}
                className="h-auto p-1 text-xs text-muted-foreground hover:text-foreground"
              >
                Limpiar
              </Button>
            )}
          </div>

          {/* Filtro Favoritas */}
          <div className="space-y-3">
            <h5 className="text-sm font-medium">Tipo</h5>
            <RadioGroup 
              value={filters.showFavorites ? "favorites" : "all"} 
              onValueChange={handleShowFavoritesChange}
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="all" id="all" />
                <Label htmlFor="all" className="text-sm cursor-pointer">
                  Todas las plantillas
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="favorites" id="favorites" />
                <Label htmlFor="favorites" className="text-sm cursor-pointer">
                  Solo favoritas
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          {/* Filtro por Etiquetas */}
          <div className="space-y-3">
            <h5 className="text-sm font-medium">Etiquetas</h5>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {mockTags.map((tag) => (
                <div key={tag.name} className="flex items-center space-x-2">
                  <Checkbox
                    id={tag.name}
                    checked={filters.selectedTags.includes(tag.name)}
                    onCheckedChange={(checked) => 
                      handleTagToggle(tag.name, checked as boolean)
                    }
                  />
                  {/* Indicador de color */}
                  <div 
                    className={`w-3 h-3 rounded-full border-2 ${getTagColorForFilter(tag.color)}`}
                    style={{
                      backgroundColor: `var(--${tag.color}-500, #3b82f6)`, // Fallback color
                    }}
                  />
                  <Label 
                    htmlFor={tag.name} 
                    className="flex-1 text-sm cursor-pointer flex items-center justify-between"
                  >
                    <span>{tag.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {tag.count}
                    </span>
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}