export function ok(res, data, meta) {
  return res.status(200).json({ success: true, data, meta: meta || null });
}
export function created(res, data) {
  return res.status(201).json({ success: true, data });
}
export function fail(res, status, message, details) {
  return res.status(status).json({ success: false, message, details: details || null });
}
