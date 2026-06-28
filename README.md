# @youram470-art/seedmusicai-org

JSR TypeScript metadata package for [seedmusicai.org](https://seedmusicai.org).

This package exposes typed metadata for SeedMusic AI, including homepage, documentation URL, source repository, local content path, and Next.js app path. It is designed for Deno, Node.js, Bun, Cloudflare Workers, and other ESM-capable JavaScript runtimes.

## Install

```bash
npx jsr add @youram470-art/seedmusicai-org
```

## Usage

```ts
import { getSiteInfo, hello, metadata } from "@youram470-art/seedmusicai-org";

console.log(hello());
console.log(metadata.homepage);
console.log(getSiteInfo());
```

## Links

- Website: https://seedmusicai.org
- Source: https://github.com/youram470-art/seedmusicai-org-jsr
- JSR: https://jsr.io/@youram470-art/seedmusicai-org

## License

MIT
