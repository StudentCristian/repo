import { Loader2 } from "lucide-react"

interface LoadingProps {
  text?: string;
  size?: "sm" | "md" | "lg";
}

export function Loading({ text = "Loading...", size = "md" }: LoadingProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6", 
    lg: "h-8 w-8"
  }

  return (
    <div className="flex items-center justify-center min-h-[200px] flex-col gap-2">
      <Loader2 className={`animate-spin ${sizeClasses[size]}`} />
      <p className="text-sm text-muted-foreground">{text}</p>
    </div>
  )
}