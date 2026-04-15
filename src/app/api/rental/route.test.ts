import { describe, it, expect, vi, beforeEach } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "./route";
import { getGearById } from "@/services/inventoryService";

// Mock the inventory service
vi.mock("@/services/inventoryService", () => ({
  getGearById: vi.fn(),
}));

// Mock setTimeout for the delay
vi.mock("timers", () => ({
  setTimeout: vi.fn(),
}));

describe("/api/rental", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("POST", () => {
    it("should create a rental with insurance", async () => {
      const mockGear = {
        id: "camera-1",
        name: "Canon EOS R5",
        category: "fotografia-video",
        description: "Cámara profesional",
        specs: {},
        dailyRate: 100,
        imageURL: null,
      };

      (getGearById as any).mockResolvedValue(mockGear);

      const requestBody = {
        gearId: "camera-1",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-16T10:00:00.000Z",
        customerName: "Juan Pérez",
        customerEmail: "juan@example.com",
        insurance: true,
      };

      const request = new NextRequest("http://localhost:3000/api/rental", {
        method: "POST",
        body: JSON.stringify(requestBody),
        headers: {
          "content-type": "application/json",
        },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data.gearId).toBe("camera-1");
      expect(data.gearName).toBe("Canon EOS R5");
      expect(data.totalDays).toBe(1);
      expect(data.dailyRate).toBe(100);
      expect(data.totalPrice).toBe(120); // 100 + 20% insurance
      expect(data.insuranceCost).toBe(20);
      expect(data.status).toBe("confirmed");
      expect(data.id).toMatch(/^RMG-/);
    });

    it("should create a rental without insurance", async () => {
      const mockGear = {
        id: "tent-1",
        name: "Tienda de campaña",
        category: "montana-camping",
        description: "Tienda para 4 personas",
        specs: {},
        dailyRate: 50,
        imageURL: null,
      };

      (getGearById as any).mockResolvedValue(mockGear);

      const requestBody = {
        gearId: "tent-1",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-17T10:00:00.000Z",
        customerName: "María García",
        customerEmail: "maria@example.com",
        insurance: false,
      };

      const request = new NextRequest("http://localhost:3000/api/rental", {
        method: "POST",
        body: JSON.stringify(requestBody),
        headers: {
          "content-type": "application/json",
        },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data.totalDays).toBe(2);
      expect(data.totalPrice).toBe(100); // 50 * 2 days, no insurance
      expect(data.insuranceCost).toBeUndefined();
    });

    it("should create a rental with default insurance false", async () => {
      const mockGear = {
        id: "kayak-1",
        name: "Kayak",
        category: "deportes-acuaticos",
        description: "Kayak individual",
        specs: {},
        dailyRate: 75,
        imageURL: null,
      };

      (getGearById as any).mockResolvedValue(mockGear);

      const requestBody = {
        gearId: "kayak-1",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-16T10:00:00.000Z",
        customerName: "Carlos López",
        customerEmail: "carlos@example.com",
        // insurance not specified, should default to false
      };

      const request = new NextRequest("http://localhost:3000/api/rental", {
        method: "POST",
        body: JSON.stringify(requestBody),
        headers: {
          "content-type": "application/json",
        },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data.totalPrice).toBe(75); // No insurance
      expect(data.insuranceCost).toBeUndefined();
    });

    it("should calculate insurance for montana-camping category", async () => {
      const mockGear = {
        id: "backpack-1",
        name: "Mochila",
        category: "montana-camping",
        description: "Mochila de trekking",
        specs: {},
        dailyRate: 25,
        imageURL: null,
      };

      (getGearById as any).mockResolvedValue(mockGear);

      const requestBody = {
        gearId: "backpack-1",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-18T10:00:00.000Z",
        customerName: "Ana Rodríguez",
        customerEmail: "ana@example.com",
        insurance: true,
      };

      const request = new NextRequest("http://localhost:3000/api/rental", {
        method: "POST",
        body: JSON.stringify(requestBody),
        headers: {
          "content-type": "application/json",
        },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(201);
      expect(data.totalDays).toBe(3);
      expect(data.subtotal).toBe(75); // 25 * 3
      expect(data.insuranceCost).toBe(8); // 10% of 75, rounded
      expect(data.totalPrice).toBe(83);
    });

    it("should return 400 for invalid request", async () => {
      const invalidRequestBody = {
        gearId: "",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-16T10:00:00.000Z",
        customerName: "Juan Pérez",
        customerEmail: "invalid-email",
        insurance: true,
      };

      const request = new NextRequest("http://localhost:3000/api/rental", {
        method: "POST",
        body: JSON.stringify(invalidRequestBody),
        headers: {
          "content-type": "application/json",
        },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(400);
      expect(data.error).toBe("Invalid request");
      expect(data.details).toBeDefined();
    });

    it("should return 404 for non-existent gear", async () => {
      (getGearById as any).mockResolvedValue(null);

      const requestBody = {
        gearId: "non-existent",
        startDate: "2024-01-15T10:00:00.000Z",
        endDate: "2024-01-16T10:00:00.000Z",
        customerName: "Juan Pérez",
        customerEmail: "juan@example.com",
        insurance: false,
      };

      const request = new NextRequest("http://localhost:3000/api/rental", {
        method: "POST",
        body: JSON.stringify(requestBody),
        headers: {
          "content-type": "application/json",
        },
      });

      const response = await POST(request);
      const data = await response.json();

      expect(response.status).toBe(404);
      expect(data.error).toBe("Gear item not found");
    });
  });
});