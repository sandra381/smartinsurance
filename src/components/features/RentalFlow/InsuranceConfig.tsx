"use client";

import { Checkbox } from "@/components/ui/checkbox";

interface InsuranceConfigProps {
  category: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function InsuranceConfig({ category, checked, onChange }: InsuranceConfigProps) {
  // Calcular el porcentaje según la categoría
  const percentage = category === "fotografia-video" ? 20 : 10;

  return (
    <div className="space-y-3 p-4 border rounded-lg bg-muted/50">
      <div className="flex items-center space-x-2">
        <Checkbox
          id="insurance"
          checked={checked}
          onCheckedChange={onChange}
          aria-label="Activar protección Smart Insurance"
        />
        <label
          htmlFor="insurance"
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
        >
          Smart Insurance
        </label>
      </div>

      <div className="text-sm text-muted-foreground space-y-1">
        <p>
          <strong>Smart Insurance:</strong> cubre daños accidentales, pérdida o robo del equipo.
        </p>
        <p>
          Cuesta <strong>{percentage}%</strong> del subtotal del alquiler.
        </p>
      </div>
    </div>
  );
}