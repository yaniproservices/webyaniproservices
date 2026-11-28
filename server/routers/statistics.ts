import { router, adminProcedure } from "../_core/trpc";
import {
  getInquiriesStats,
  getAppointmentsStats,
  getCasesStats,
  getConversionMetrics,
  getAverageResolutionTime,
} from "../db";

export const statisticsRouter = router({
  /**Get inquiries statistics */
  inquiries: adminProcedure.query(async () => {
    return getInquiriesStats();
  }),

  /** Get appointments statistics */
  appointments: adminProcedure.query(async () => {
    return getAppointmentsStats();
  }),

  /** Get cases statistics */
  cases: adminProcedure.query(async () => {
    return getCasesStats();
  }),

  /** Get conversion metrics (inquiries to cases) */
  conversion: adminProcedure.query(async () => {
    return getConversionMetrics();
  }),

  /** Get average case resolution time in days */
  resolutionTime: adminProcedure.query(async () => {
    return getAverageResolutionTime();
  }),

  /** Get all statistics at once */
  dashboard: adminProcedure.query(async () => {
    const [inquiries, appointments, cases_, conversion, resolutionTime] =
      await Promise.all([
        getInquiriesStats(),
        getAppointmentsStats(),
        getCasesStats(),
        getConversionMetrics(),
        getAverageResolutionTime(),
      ]);

    return {
      inquiries,
      appointments,
      cases: cases_,
      conversion,
      resolutionTime,
    };
  }),
});
