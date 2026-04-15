import { describe, it, expect } from "vitest";
import {
  rentalRequestSchema,
  rentalConfirmationSchema,
} from "./validation";

describe("validation - insurance", () => {
  describe("rentalRequestSchema - insurance field", () => {
    it("should accept insurance: true", () => {
      const validRequest = {
        gearId: "camera-1",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-16T10:00:00.000Z",
        customerName: "Juan Pérez",
        customerEmail: "juan@example.com",
        insurance: true,
      };

      const result = rentalRequestSchema.safeParse(validRequest);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.insurance).toBe(true);
      }
    });

    it("should accept insurance: false", () => {
      const validRequest = {
        gearId: "camera-1",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-16T10:00:00.000Z",
        customerName: "Juan Pérez",
        customerEmail: "juan@example.com",
        insurance: false,
      };

      const result = rentalRequestSchema.safeParse(validRequest);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.insurance).toBe(false);
      }
    });

    it("should make insurance optional and default to false", () => {
      const requestWithoutInsurance = {
        gearId: "camera-1",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-16T10:00:00.000Z",
        customerName: "Juan Pérez",
        customerEmail: "juan@example.com",
      };

      const result = rentalRequestSchema.safeParse(requestWithoutInsurance);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.insurance).toBe(false);
      }
    });

    it("should reject non-boolean insurance values", () => {
      const invalidRequest = {
        gearId: "camera-1",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-16T10:00:00.000Z",
        customerName: "Juan Pérez",
        customerEmail: "juan@example.com",
        insurance: "yes", // string instead of boolean
      };

      const result = rentalRequestSchema.safeParse(invalidRequest);
      expect(result.success).toBe(false);
    });

    it("should reject invalid insurance values like numbers", () => {
      const invalidRequest = {
        gearId: "camera-1",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-16T10:00:00.000Z",
        customerName: "Juan Pérez",
        customerEmail: "juan@example.com",
        insurance: 1, // number instead of boolean
      };

      const result = rentalRequestSchema.safeParse(invalidRequest);
      expect(result.success).toBe(false);
    });
  });

  describe("rentalConfirmationSchema - insuranceCost field", () => {
    it("should accept insuranceCost as optional number", () => {
      const validConfirmation = {
        id: "RMG-123456-ABCD",
        gearId: "camera-1",
        gearName: "Canon EOS R5",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-16T10:00:00.000Z",
        totalDays: 1,
        dailyRate: 100,
        totalPrice: 120,
        insuranceCost: 20,
        status: "confirmed" as const,
        createdAt: "2024-01-15T09:00:00.000Z",
      };

      const result = rentalConfirmationSchema.safeParse(validConfirmation);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.insuranceCost).toBe(20);
      }
    });

    it("should accept confirmation without insuranceCost", () => {
      const confirmationWithoutInsurance = {
        id: "RMG-123456-ABCD",
        gearId: "camera-1",
        gearName: "Canon EOS R5",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-16T10:00:00.000Z",
        totalDays: 1,
        dailyRate: 100,
        totalPrice: 100,
        status: "confirmed" as const,
        createdAt: "2024-01-15T09:00:00.000Z",
      };

      const result = rentalConfirmationSchema.safeParse(confirmationWithoutInsurance);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.insuranceCost).toBeUndefined();
      }
    });

    it("should accept insuranceCost as zero", () => {
      const confirmationWithZeroInsurance = {
        id: "RMG-123456-ABCD",
        gearId: "camera-1",
        gearName: "Canon EOS R5",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-16T10:00:00.000Z",
        totalDays: 1,
        dailyRate: 100,
        totalPrice: 100,
        insuranceCost: 0,
        status: "confirmed" as const,
        createdAt: "2024-01-15T09:00:00.000Z",
      };

      const result = rentalConfirmationSchema.safeParse(confirmationWithZeroInsurance);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.insuranceCost).toBe(0);
      }
    });

    it("should reject non-number insuranceCost", () => {
      const invalidConfirmation = {
        id: "RMG-123456-ABCD",
        gearId: "camera-1",
        gearName: "Canon EOS R5",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-16T10:00:00.000Z",
        totalDays: 1,
        dailyRate: 100,
        totalPrice: 120,
        insuranceCost: "20", // string instead of number
        status: "confirmed" as const,
        createdAt: "2024-01-15T09:00:00.000Z",
      };

      const result = rentalConfirmationSchema.safeParse(invalidConfirmation);
      expect(result.success).toBe(false);
    });
  });
});