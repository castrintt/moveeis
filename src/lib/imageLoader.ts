// Prefixes local image paths with the GitHub Pages base path.
// Without this, next/image emits "/images/..." and the files 404 on
// project pages served from https://<user>.github.io/<repo>/.
export default function imageLoader({ src }: { src: string }) {
  if (!src.startsWith("/")) return src;
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}`;
}
