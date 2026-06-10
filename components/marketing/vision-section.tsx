import { visionStatement } from "@/lib/content/legacy";

export function VisionSection() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-16 text-center">
      <h2 className="text-3xl font-semibold tracking-wide text-white">VISION</h2>
      <p className="mt-6 text-lg leading-relaxed text-muted-foreground">&ldquo;{visionStatement}&rdquo;</p>
    </section>
  );
}
