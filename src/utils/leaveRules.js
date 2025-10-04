export function calculateLeaveDays(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const ms = Math.abs(end - start) + 24*3600*1000;
  return Math.ceil(ms / (24*3600*1000));
}

export function decideLeaveStatus(days) {
  return days <= 2 ? "APPROVED" : "PENDING";
}
