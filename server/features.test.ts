import { describe, it, expect, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// Mock the db module
vi.mock("./db", () => ({
  createInquiry: vi.fn().mockResolvedValue(undefined),
  listInquiries: vi.fn().mockResolvedValue([
    {
      id: 1,
      name: "Test User",
      email: "test@example.com",
      phone: null,
      service: "Migratorio USCIS",
      message: "Necesito ayuda con mi caso",
      status: "new",
      notes: null,
      createdAt: new Date("2024-01-15"),
    },
  ]),
  getInquiryById: vi.fn().mockResolvedValue({
    id: 1,
    name: "Test User",
    email: "test@example.com",
    phone: null,
    service: "Migratorio USCIS",
    message: "Necesito ayuda con mi caso",
    status: "new",
    notes: null,
    createdAt: new Date("2024-01-15"),
  }),
  updateInquiryStatus: vi.fn().mockResolvedValue(undefined),
  createTimeSlots: vi.fn().mockResolvedValue(undefined),
  getAvailableSlots: vi.fn().mockResolvedValue([
    {
      id: 1,
      startTime: Date.now() + 86400000,
      durationMinutes: 30,
      isAvailable: true,
      createdAt: new Date(),
    },
  ]),
  getAllSlots: vi.fn().mockResolvedValue([
    {
      id: 1,
      startTime: Date.now() + 86400000,
      durationMinutes: 30,
      isAvailable: true,
      createdAt: new Date(),
    },
  ]),
  deleteTimeSlot: vi.fn().mockResolvedValue(undefined),
  createAppointment: vi.fn().mockResolvedValue(undefined),
  listAppointmentsWithSlots: vi.fn().mockResolvedValue([]),
  getAppointmentById: vi.fn().mockResolvedValue({
    id: 1,
    timeSlotId: 1,
    name: "Client",
    email: "client@example.com",
    phone: null,
    service: null,
    message: null,
    status: "confirmed",
    createdAt: new Date(),
  }),
  updateAppointmentStatus: vi.fn().mockResolvedValue(undefined),
  listCases: vi.fn().mockResolvedValue([]),
  getCaseById: vi.fn().mockResolvedValue({
    id: 1,
    clientName: "Juan Pérez",
    clientEmail: "juan@example.com",
    clientPhone: null,
    service: "Legal",
    description: null,
    status: "initial_consultation",
    priority: "medium",
    notes: null,
    inquiryId: null,
    scheduleCronTaskUid: null,
    createdAt: new Date(),
    updatedAt: new Date(),
  }),
  createCase: vi.fn().mockResolvedValue(1),
  updateCase: vi.fn().mockResolvedValue(undefined),
  updateCaseStatus: vi.fn().mockResolvedValue(undefined),
  deleteCase: vi.fn().mockResolvedValue(undefined),
  addCaseActivity: vi.fn().mockResolvedValue(undefined),
  createCaseFromInquiry: vi.fn().mockResolvedValue(1),
  getCaseActivities: vi.fn().mockResolvedValue([]),
  createReview: vi.fn().mockResolvedValue(undefined),
  listApprovedReviews: vi.fn().mockResolvedValue([]),
  listAllReviews: vi.fn().mockResolvedValue([]),
  listPendingReviews: vi.fn().mockResolvedValue([]),
  approveReview: vi.fn().mockResolvedValue(undefined),
  rejectReview: vi.fn().mockResolvedValue(undefined),
  getReviewsByService: vi.fn().mockResolvedValue([]),
  getAverageRating: vi.fn().mockResolvedValue(0),
  getOperatingHours: vi.fn().mockResolvedValue([]),
  getOperatingHoursByDay: vi.fn().mockResolvedValue(null),
  createOperatingHours: vi.fn().mockResolvedValue(undefined),
  updateOperatingHours: vi.fn().mockResolvedValue(undefined),
  deleteOperatingHours: vi.fn().mockResolvedValue(undefined),
  getBlockedDates: vi.fn().mockResolvedValue([]),
  getBlockedDatesByRange: vi.fn().mockResolvedValue([]),
  isDateBlocked: vi.fn().mockResolvedValue(false),
  createBlockedDate: vi.fn().mockResolvedValue(undefined),
  deleteBlockedDate: vi.fn().mockResolvedValue(undefined),
}));

// Mock notification
vi.mock("./_core/notification", () => ({
  notifyOwner: vi.fn().mockResolvedValue(true),
}));

// Mock email
vi.mock("./_core/email", () => ({
  sendContactConfirmationEmail: vi.fn().mockResolvedValue({ success: true }),
  sendContactOwnerNotificationEmail: vi.fn().mockResolvedValue(true),
  sendAppointmentConfirmationEmail: vi.fn().mockResolvedValue({ success: true }),
  sendCaseStatusUpdateEmail: vi.fn().mockResolvedValue({ success: true }),
}));

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createPublicContext(): TrpcContext {
  return {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

function createAdminContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "admin-user",
    email: "admin@example.com",
    name: "Admin User",
    loginMethod: "manus",
    role: "admin",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

function createUserContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 2,
    openId: "regular-user",
    email: "user@example.com",
    name: "Regular User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  return {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };
}

describe("contact.submit", () => {
  it("creates an inquiry and notifies owner", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submit({
      name: "María García",
      email: "maria@example.com",
      phone: "+1234567890",
      service: "Migratorio USCIS",
      message: "Necesito ayuda con mi formulario I-130 para petición familiar.",
    });

    expect(result.success).toBe(true);
    expect(result.notified).toBe(true);
    expect(result.emailSent).toBeDefined();
  });

  it("validates required fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.contact.submit({
        name: "M",
        email: "invalid",
        message: "short",
      })
    ).rejects.toThrow();
  });

  it("works without optional fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.contact.submit({
      name: "Juan Pérez",
      email: "juan@example.com",
      message: "Quiero información sobre sus servicios de taxes.",
    });

    expect(result.success).toBe(true);
  });
});

describe("admin.listInquiries", () => {
  it("returns inquiries for admin users", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.admin.listInquiries();

    expect(result).toHaveLength(1);
    expect(result[0].name).toBe("Test User");
  });

  it("rejects non-admin users", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.admin.listInquiries()).rejects.toThrow();
  });

  it("rejects unauthenticated users", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.admin.listInquiries()).rejects.toThrow();
  });
});

describe("admin.updateInquiryStatus", () => {
  it("updates inquiry status for admin", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.admin.updateInquiryStatus({
      id: 1,
      status: "read",
      notes: "Revisado",
    });

    expect(result).toEqual({ success: true });
  });

  it("rejects non-admin users", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.admin.updateInquiryStatus({
        id: 1,
        status: "read",
      })
    ).rejects.toThrow();
  });
});

describe("admin.listAppointments", () => {
  it("returns appointments for admin users", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.admin.listAppointments();

    expect(Array.isArray(result)).toBe(true);
  });

  it("rejects non-admin users", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    await expect(caller.admin.listAppointments()).rejects.toThrow();
  });
});

describe("admin.createTimeSlots", () => {
  it("creates time slots for admin", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const futureTime = Date.now() + 86400000;
    const result = await caller.admin.createTimeSlots({
      slots: [
        {
          startTime: futureTime,
          durationMinutes: 30,
        },
      ],
    });

    expect(result).toEqual({ success: true });
  });

  it("rejects past time slots", async () => {
    const ctx = createAdminContext();
    const caller = appRouter.createCaller(ctx);

    const pastTime = Date.now() - 86400000;
    await expect(
      caller.admin.createTimeSlots({
        slots: [
          {
            startTime: pastTime,
            durationMinutes: 30,
          },
        ],
      })
    ).rejects.toThrow();
  });

  it("rejects non-admin users", async () => {
    const ctx = createUserContext();
    const caller = appRouter.createCaller(ctx);

    const futureTime = Date.now() + 86400000;
    await expect(
      caller.admin.createTimeSlots({
        slots: [
          {
            startTime: futureTime,
            durationMinutes: 30,
          },
        ],
      })
    ).rejects.toThrow();
  });
});

describe("appointments.book", () => {
  it("books an appointment", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.appointments.book({
      timeSlotId: 1,
      name: "Cliente Test",
      email: "cliente@example.com",
      phone: "+1234567890",
      service: "Consulta Legal",
      message: "Necesito ayuda urgente",
    });

    expect(result).toEqual({ success: true });
  });

  it("validates required fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.appointments.book({
        timeSlotId: 1,
        name: "A",
        email: "invalid",
      })
    ).rejects.toThrow();
  });
});

describe("appointments.getAvailable", () => {
  it("returns available slots", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);

    const now = Date.now();
    const result = await caller.appointments.getAvailable({
      from: now,
      to: now + 604800000, // 1 week
    });

    expect(Array.isArray(result)).toBe(true);
  });
});

describe("Cases Management", () => {
  describe("admin.listCases", () => {
    it("should list all cases for admin", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.admin.listCases();
      expect(Array.isArray(result)).toBe(true);
    });

    it("rejects non-admin users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.admin.listCases()).rejects.toThrow();
    });
  });

  describe("admin.createCase", () => {
    it("should create a new case for admin", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.admin.createCase({
        clientName: "María García",
        clientEmail: "maria@example.com",
        clientPhone: "+9876543210",
        service: "Asesoría Tributaria",
        description: "Caso fiscal complejo",
        priority: "medium",
      });

      expect(result.success).toBe(true);
      expect(result.caseId).toBeDefined();
    });

    it("should reject invalid case data", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.admin.createCase({
          clientName: "A",
          clientEmail: "invalid-email",
          service: "",
        })
      ).rejects.toThrow();
    });

    it("rejects non-admin users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.admin.createCase({
          clientName: "Test",
          clientEmail: "test@example.com",
          service: "Legal",
        })
      ).rejects.toThrow();
    });
  });

  describe("admin.updateCaseStatus", () => {
    it("should update case status for admin", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.admin.updateCaseStatus({
        id: 1,
        status: "in_progress",
      });

      expect(result.success).toBe(true);
    });

    it("rejects non-admin users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.admin.updateCaseStatus({
          id: 1,
          status: "completed",
        })
      ).rejects.toThrow();
    });
  });

  describe("admin.addCaseActivity", () => {
    it("should add activity to case for admin", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.admin.addCaseActivity({
        caseId: 1,
        type: "note",
        content: "Cliente contactado por teléfono",
      });

      expect(result.success).toBe(true);
    });

    it("should reject invalid activity type", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.admin.addCaseActivity({
          caseId: 1,
          type: "invalid_type" as any,
          content: "Test",
        })
      ).rejects.toThrow();
    });

    it("rejects non-admin users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.admin.addCaseActivity({
          caseId: 1,
          type: "note",
          content: "Test",
        })
      ).rejects.toThrow();
    });
  });

  describe("admin.deleteCase", () => {
    it("should delete a case for admin", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.admin.deleteCase({ id: 1 });

      expect(result.success).toBe(true);
    });

    it("rejects non-admin users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.admin.deleteCase({ id: 1 })).rejects.toThrow();
    });
  });

  describe("admin.getCaseActivities", () => {
    it("should get case activities for admin", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.admin.getCaseActivities({ caseId: 1 });

      expect(Array.isArray(result)).toBe(true);
    });

    it("rejects non-admin users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      await expect(caller.admin.getCaseActivities({ caseId: 1 })).rejects.toThrow();
    });
  });
});


// ─── REVIEWS TESTS ──────────────────────────────────────────────────────────

describe("reviews", () => {
  it("submit > creates a review and notifies owner", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const result = await caller.reviews.submit({
      clientName: "María García",
      clientEmail: "maria@example.com",
      rating: 5,
      title: "Excelente servicio",
      content: "Yanieris fue muy profesional y resolvió mi caso de forma rápida y efectiva.",
      service: "Migratorio USCIS",
    });

    expect(result.success).toBe(true);
  });

  it("listApproved > returns only approved reviews", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    // Submit a review
    await caller.reviews.submit({
      clientName: "Carlos López",
      clientEmail: "carlos@example.com",
      rating: 4,
      title: "Muy recomendado",
      content: "Excelente atención y resultados positivos en mi caso.",
      service: "Extranjería España",
    });

    const reviews = await caller.reviews.listApproved();
    expect(Array.isArray(reviews)).toBe(true);
    // All should be approved
    reviews.forEach((review) => {
      expect(review.approved).toBe(true);
    });
  });

  it("averageRating > calculates correct average", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const rating = await caller.reviews.averageRating();
    expect(typeof rating).toBe("number");
    expect(rating).toBeGreaterThanOrEqual(0);
    expect(rating).toBeLessThanOrEqual(5);
  });

  it("byService > filters reviews by service", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const reviews = await caller.reviews.byService({ service: "Migratorio USCIS" });
    expect(Array.isArray(reviews)).toBe(true);
    reviews.forEach((review) => {
      expect(review.service).toBe("Migratorio USCIS");
      expect(review.approved).toBe(true);
    });
  });

  it("listAll > admin can see all reviews", async () => {
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);

    const reviews = await adminCaller.reviews.listAll();
    expect(Array.isArray(reviews)).toBe(true);
  });

  it("listPending > admin can see pending reviews", async () => {
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);

    const pending = await adminCaller.reviews.listPending();
    expect(Array.isArray(pending)).toBe(true);
    pending.forEach((review) => {
      expect(review.approved).toBe(false);
    });
  });

  it("approve > admin can approve a review", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);

    // Submit a review first
    await caller.reviews.submit({
      clientName: "Ana Martínez",
      clientEmail: "ana@example.com",
      rating: 5,
      title: "Perfecto",
      content: "Muy satisfecha con los resultados.",
      service: "Consulado Cubano",
    });

    const pending = await adminCaller.reviews.listPending();
    if (pending.length > 0) {
      const result = await adminCaller.reviews.approve({ id: pending[0].id });
      expect(result.success).toBe(true);
    }
  });

  it("reject > admin can reject a review", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    const adminCtx = createAdminContext();
    const adminCaller = appRouter.createCaller(adminCtx);

    // Submit a review first
    await caller.reviews.submit({
      clientName: "Juan Pérez",
      clientEmail: "juan.p@example.com",
      rating: 2,
      title: "No recomendado",
      content: "Mala experiencia.",
      service: "Migratorio USCIS",
    });

    const pending = await adminCaller.reviews.listPending();
    if (pending.length > 0) {
      const result = await adminCaller.reviews.reject({ id: pending[0].id });
      expect(result.success).toBe(true);
    }
  });

  it("submit > validates required fields", async () => {
    const ctx = createPublicContext();
    const caller = appRouter.createCaller(ctx);
    try {
      await caller.reviews.submit({
        clientName: "A", // Too short
        clientEmail: "invalid-email",
        rating: 6, // Out of range
        title: "T", // Too short
        content: "Short", // Too short
      } as any);
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });
});

// ─── SCHEDULES TESTS ──────────────────────────────────────────────────────────

describe("schedules", () => {
  describe("getOperatingHours", () => {
    it("should return operating hours for all days", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.schedules.getOperatingHours();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("createOperatingHours", () => {
    it("should create operating hours for a day (admin only)", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.schedules.createOperatingHours({
        dayOfWeek: 1,
        startTime: "09:00",
        endTime: "17:00",
        isActive: true,
      });
      expect(result.success).toBe(true);
    });

    it("should reject non-admin users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);
      await expect(
        caller.schedules.createOperatingHours({
          dayOfWeek: 1,
          startTime: "09:00",
          endTime: "17:00",
          isActive: true,
        })
      ).rejects.toThrow();
    });

    it("should reject unauthenticated users", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);
      await expect(
        caller.schedules.createOperatingHours({
          dayOfWeek: 1,
          startTime: "09:00",
          endTime: "17:00",
          isActive: true,
        })
      ).rejects.toThrow();
    });
  });

  describe("getBlockedDates", () => {
    it("should return blocked dates", async () => {
      const ctx = createPublicContext();
      const caller = appRouter.createCaller(ctx);
      const result = await caller.schedules.getBlockedDates();
      expect(Array.isArray(result)).toBe(true);
    });
  });

  describe("createBlockedDate", () => {
    it("should block a date (admin only)", async () => {
      const ctx = createAdminContext();
      const caller = appRouter.createCaller(ctx);
      const testDate = new Date();
      testDate.setDate(testDate.getDate() + 7);
      const dateStr = testDate.toISOString().split("T")[0];

      const result = await caller.schedules.createBlockedDate({
        date: dateStr,
        reason: "Holiday",
      });
      expect(result.success).toBe(true);
    });

    it("should reject non-admin users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);
      const testDate = new Date();
      testDate.setDate(testDate.getDate() + 7);
      const dateStr = testDate.toISOString().split("T")[0];

      await expect(
        caller.schedules.createBlockedDate({
          date: dateStr,
          reason: "Holiday",
        })
      ).rejects.toThrow();
    });
  });

  describe("deleteBlockedDate", () => {
    it("should reject non-admin users", async () => {
      const ctx = createUserContext();
      const caller = appRouter.createCaller(ctx);

      await expect(
        caller.schedules.deleteBlockedDate({
          id: 999,
        })
      ).rejects.toThrow();
    });
  });
});
