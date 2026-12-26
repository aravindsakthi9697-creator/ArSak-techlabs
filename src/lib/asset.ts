/** Resolves files in /public. The base is overridden for the static preview build. */
export const asset = (path: string) => (process.env.NEXT_PUBLIC_ASSET_BASE || "/") + path.replace(/^\//, "");
