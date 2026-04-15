import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { InsuranceConfig } from "./InsuranceConfig";

describe("InsuranceConfig", () => {
  it("should render checkbox with Smart Insurance label", () => {
    render(
      <InsuranceConfig
        category="fotografia-video"
        checked={false}
        onChange={() => {}}
      />
    );

    const checkbox = screen.getByRole("checkbox", { name: /smart insurance/i });
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).not.toBeChecked();
  });

  it("should render checkbox with Protección de Equipo label", () => {
    render(
      <InsuranceConfig
        category="montana-camping"
        checked={false}
        onChange={() => {}}
      />
    );

    const checkbox = screen.getByRole("checkbox", { name: /smart insurance/i });
    expect(checkbox).toBeInTheDocument();
  });

  it("should show 20% for fotografia-video category", () => {
    render(
      <InsuranceConfig
        category="fotografia-video"
        checked={false}
        onChange={() => {}}
      />
    );

    expect(screen.getByText("20%")).toBeInTheDocument();
  });

  it("should show 10% for montana-camping category", () => {
    render(
      <InsuranceConfig
        category="montana-camping"
        checked={false}
        onChange={() => {}}
      />
    );

    expect(screen.getByText("10%")).toBeInTheDocument();
  });

  it("should show 10% for deportes-acuaticos category", () => {
    render(
      <InsuranceConfig
        category="deportes-acuaticos"
        checked={false}
        onChange={() => {}}
      />
    );

    expect(screen.getByText("10%")).toBeInTheDocument();
  });

  it("should show 10% for unknown category", () => {
    render(
      <InsuranceConfig
        category="unknown-category"
        checked={false}
        onChange={() => {}}
      />
    );

    expect(screen.getByText("10%")).toBeInTheDocument();
  });

  it("should have checkbox checked when hasInsurance is true", () => {
    render(
      <InsuranceConfig
        category="fotografia-video"
        checked={true}
        onChange={() => {}}
      />
    );

    const checkbox = screen.getByRole("checkbox", { name: /smart insurance/i });
    expect(checkbox).toBeChecked();
  });

  it("should call onChange with true when checkbox is clicked and was false", () => {
    const mockOnChange = vi.fn();
    render(
      <InsuranceConfig
        category="fotografia-video"
        checked={false}
        onChange={mockOnChange}
      />
    );

    const checkbox = screen.getByRole("checkbox", { name: /smart insurance/i });
    fireEvent.click(checkbox);

    expect(mockOnChange).toHaveBeenCalledWith(true);
    expect(mockOnChange).toHaveBeenCalledTimes(1);
  });

  it("should call onChange with false when checkbox is clicked and was true", () => {
    const mockOnChange = vi.fn();
    render(
      <InsuranceConfig
        category="fotografia-video"
        checked={true}
        onChange={mockOnChange}
      />
    );

    const checkbox = screen.getByRole("checkbox", { name: /smart insurance/i });
    fireEvent.click(checkbox);

    expect(mockOnChange).toHaveBeenCalledWith(false);
    expect(mockOnChange).toHaveBeenCalledTimes(1);
  });

  it("should display descriptive text about insurance coverage", () => {
    render(
      <InsuranceConfig
        category="fotografia-video"
        checked={false}
        onChange={() => {}}
      />
    );

    expect(
      screen.getByText(/cubre daños accidentales, pérdida o robo del equipo/i)
    ).toBeInTheDocument();
  });

  it("should display cost information with percentage", () => {
    render(
      <InsuranceConfig
        category="fotografia-video"
        checked={false}
        onChange={() => {}}
      />
    );

    expect(
      screen.getByText(/cuesta 20% del subtotal del alquiler/i)
    ).toBeInTheDocument();
  });

  it("should be accessible with proper aria-label", () => {
    render(
      <InsuranceConfig
        category="fotografia-video"
        hasInsurance={false}
        onChange={() => {}}
      />
    );

    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toHaveAttribute("aria-label", "Activar protección Smart Insurance");
  });

  it("should handle keyboard interaction", () => {
    const mockOnChange = vi.fn();
    render(
      <InsuranceConfig
        category="fotografia-video"
        hasInsurance={false}
        onChange={mockOnChange}
      />
    );

    const checkbox = screen.getByRole("checkbox", { name: /smart insurance/i });
    fireEvent.keyDown(checkbox, { key: " ", code: "Space" });

    expect(mockOnChange).toHaveBeenCalledWith(true);
  });
});