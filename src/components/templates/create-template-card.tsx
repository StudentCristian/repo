import { Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface CreateTemplateCardProps {
  onClick?: () => void;
}

export function CreateTemplateCard({ onClick }: CreateTemplateCardProps) {
  return (
    <Card 
      className="group cursor-pointer template-card-dashed-border transition-colors"
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex flex-col items-center justify-center text-center space-y-4 min-h-[200px]">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
            <Plus className="w-6 h-6 text-primary" />
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-base">Crear Nueva Plantilla</h3>
            <p className="text-sm text-muted-foreground">
              Diseña tu propio formulario personalizado
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}