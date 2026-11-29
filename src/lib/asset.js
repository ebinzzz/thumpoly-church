// Resolve a file in /public against the configured base URL (works under a sub-path like /repo/).
export const asset = path => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
