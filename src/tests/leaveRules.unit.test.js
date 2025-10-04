import { calculateLeaveDays, decideLeaveStatus } from "../utils/leaveRules.js";

test("calculateLeaveDays counts inclusive days", () => {
  expect(calculateLeaveDays("2025-01-01", "2025-01-02")).toBe(2);
  expect(calculateLeaveDays("2025-01-01", "2025-01-01")).toBe(1);
});

test("decideLeaveStatus auto-approves 2 days or less", () => {
  expect(decideLeaveStatus(1)).toBe("APPROVED");
  expect(decideLeaveStatus(2)).toBe("APPROVED");
  expect(decideLeaveStatus(3)).toBe("PENDING");
});
