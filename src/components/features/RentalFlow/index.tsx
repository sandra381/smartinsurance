"use client";

import { useState } from "react";
import { GearItem } from "@/lib/validation";
import { DateSelection } from "./DateSelection";
import { PriceSummary } from "./PriceSummary";
import { Confirmation } from "./Confirmation";
import { InsuranceConfig } from "./InsuranceConfig";

export type RentalFlowStep = "selecting" | "configuring" | "configuring-insurance" | "reviewing" | "confirmed";

interface RentalFlowProps {
  item: GearItem;
}

export interface RentalDates {
  startDate: Date;
  endDate: Date;
}

export function RentalFlow({ item }: RentalFlowProps) {
  const [step, setStep] = useState<RentalFlowStep>("selecting");
  const [dates, setDates] = useState<RentalDates | null>(null);
  const [confirmationId, setConfirmationId] = useState<string | null>(null);
  const [hasInsurance, setHasInsurance] = useState(false);

  const handleDateSelect = (selectedDates: RentalDates) => {
    setDates(selectedDates);
    setStep("configuring-insurance");
  };

  const handleBack = () => {
    if (step === "reviewing") {
      setStep("configuring-insurance");
    } else if (step === "configuring-insurance") {
      setStep("configuring");
    } else if (step === "configuring") {
      setStep("selecting");
    }
  };

  const handleInsuranceSelect = () => {
    setStep("reviewing");
  };

  const handleConfirm = async () => {
    if (!dates) return;

    try {
      const response = await fetch("/api/rental", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          gearId: item.id,
          startDate: dates.startDate.toISOString(),
          endDate: dates.endDate.toISOString(),
          insurance: hasInsurance,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to confirm rental");
      }

      const data = await response.json();
      setConfirmationId(data.id);
      setStep("confirmed");
    } catch (error) {
      console.error("Rental confirmation failed:", error);
      // TODO: Show error toast
    }
  };

  const handleReset = () => {
    setStep("selecting");
    setDates(null);
    setConfirmationId(null);
    setHasInsurance(false);
  };

  return (
    <div className="w-full">
      {step === "selecting" && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Rentar este equipo</h3>
          <p className="text-muted-foreground">
            Selecciona las fechas para tu renta y confirma tu reservación.
          </p>
          <button
            onClick={() => setStep("configuring")}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-6 rounded-lg font-medium transition-colors"
          >
            Seleccionar Fechas
          </button>
        </div>
      )}

      {step === "configuring" && (
        <DateSelection
          initialDates={dates}
          onSelect={handleDateSelect}
          onBack={handleBack}
        />
      )}

      {step === "configuring-insurance" && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Configurar Protección</h3>
          <p className="text-muted-foreground">
            Opcionalmente, agrega protección Smart Insurance para tu equipo.
          </p>
          <InsuranceConfig
            category={item.category}
            checked={hasInsurance}
            onChange={setHasInsurance}
          />
          <div className="flex gap-2">
            <button
              onClick={handleBack}
              className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-12 px-6 rounded-lg font-medium transition-colors"
            >
              Atrás
            </button>
            <button
              onClick={handleInsuranceSelect}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-6 rounded-lg font-medium transition-colors"
            >
              Continuar
            </button>
          </div>
        </div>
      )}

      {step === "reviewing" && dates && (
        <PriceSummary
          item={item}
          dates={dates}
          hasInsurance={hasInsurance}
          onConfirm={handleConfirm}
          onBack={handleBack}
        />
      )}

      {step === "confirmed" && dates && (
        <Confirmation
          item={item}
          dates={dates}
          confirmationId={confirmationId}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
