/**
 * The admin area (/admin and /api/admin) is switched off unless ADMIN_ENABLED
 * is exactly "true". While it is off, every admin URL returns 404 and no one
 * can sign in, even with a valid session cookie.
 */
export const adminEnabled = () => process.env.ADMIN_ENABLED === "true";
