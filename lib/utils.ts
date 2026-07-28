/** Prepend the Next.js basePath so public-folder assets resolve correctly. */
export const asset = (src: string) => `/nextjs${src}`;
