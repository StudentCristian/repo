import { useState } from "react";
import { FileText, Bookmark, MoreHorizontal, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Template } from "@/types/template";
import { getTagColorClasses } from "@/lib/tag-colors";

interface TemplateCardProps {
  template: Template;
  onUse?: (template: Template) => void;
  onEdit?: (template: Template) => void;
  onDuplicate?: (template: Template) => void;
  onShare?: (template: Template) => void;
  onDelete?: (template: Template) => void;
  onToggleFavorite?: (template: Template) => void;
}

export function TemplateCard({ 
  template, 
  onUse,
  onEdit,
  onDuplicate,
  onShare,
  onDelete,
  onToggleFavorite
}: TemplateCardProps) {
  const [isLocalFavorite, setIsLocalFavorite] = useState(template.isFavorite);

  const handleToggleFavorite = () => {
    setIsLocalFavorite(!isLocalFavorite);
    onToggleFavorite?.(template);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  return (
    <Card className="group cursor-pointer hover:bg-accent/50 transition-colors relative h-full flex flex-col template-card-border">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base font-semibold leading-tight line-clamp-2 mb-1">
              {template.title}
            </CardTitle>
            <CardDescription className="text-sm line-clamp-2">
              {template.description}
            </CardDescription>
          </div>
          
          {/* Acciones en la esquina superior derecha */}
          <div className="flex items-center gap-1 shrink-0">
            <Button
              variant="ghost"
              size="icon"
              className={`h-8 w-8 transition-opacity ${
                isLocalFavorite 
                  ? 'opacity-100' // ← Siempre visible si es favorito
                  : 'opacity-0 group-hover:opacity-100' // ← Solo visible en hover si no es favorito
              }`}
              onClick={(e) => {
                e.stopPropagation();
                handleToggleFavorite();
              }}
            >
              <Star 
                className={`h-4 w-4 ${
                  isLocalFavorite 
                    ? 'fill-yellow-400 text-yellow-400' 
                    : 'text-muted-foreground hover:text-foreground'
                }`} 
              />
              <span className="sr-only">
                {isLocalFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
              </span>
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreHorizontal className="h-4 w-4" />
                  <span className="sr-only">Más opciones</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => onEdit?.(template)}>
                  Editar
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onDuplicate?.(template)}>
                  Duplicar
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onShare?.(template)}>
                  Compartir
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="text-destructive focus:text-destructive"
                  onClick={() => onDelete?.(template)}
                >
                  Eliminar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-4 flex-1">
        <div className="space-y-4">
          {/* Información de campos */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <FileText className="h-4 w-4" />
            <span>{template.fieldsCount} campos</span>
            <span className="text-xs">•</span>
            <span>Actualizado {formatDate(template.updatedAt)}</span>
          </div>

          {/* Etiquetas */}
          {template.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {template.tags.map((tag, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className={getTagColorClasses(tag.color)}
                >
                  {tag.name}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="pt-0">
        <Button 
          className="w-full" 
          variant="secondary"
          onClick={(e) => {
            e.stopPropagation();
            onUse?.(template);
          }}
        >
          Usar Plantilla
        </Button>
      </CardFooter>
    </Card>
  );
}