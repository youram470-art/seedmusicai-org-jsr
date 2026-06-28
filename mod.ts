/** Metadata for seedmusicai.org.
 *
 * @module
 */
export interface SiteInfo {
  name: string;
  domain: string;
  homepage: string;
  documentation: string;
  packageName: string;
  repository: string;
  localRepository: string;
  contentPath: string;
  appPath: string;
  focus: string;
}

export const metadata: SiteInfo = {
  name: "SeedMusic AI",
  domain: "seedmusicai.org",
  homepage: "https://seedmusicai.org",
  documentation: "https://seedmusicai.org/docs",
  packageName: "@youram470-art/seedmusicai-org",
  repository: "https://github.com/youram470-art/seedmusicai-org-jsr",
  localRepository: "/Users/mac/Documents/code/seedmusic",
  contentPath: "content/blog",
  appPath: "src/app",
  focus: "AI music generation, lyrics-to-song creation, voice cloning, and melody editing workflows",
};

export function hello(): string {
  return "hello from seedmusicai.org";
}

export function getSiteInfo(): SiteInfo {
  return { ...metadata };
}
