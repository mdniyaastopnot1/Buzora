import * as AvatarPrimitive from "@radix-ui/react-avatar";

export function Avatar({ src, fallback }: { src?: string | null; fallback: string }) {
  return (
    <AvatarPrimitive.Root className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-primary/15">
      <AvatarPrimitive.Image src={src ?? undefined} className="h-full w-full object-cover" />
      <AvatarPrimitive.Fallback className="text-sm font-semibold text-primary">{fallback}</AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  );
}
