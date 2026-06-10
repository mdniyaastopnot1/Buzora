import Image from "next/image";
import { teamMembers } from "@/lib/content/legacy";
import { Card } from "@/components/ui/card";

export function TeamSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <h2 className="mb-10 text-center text-3xl font-semibold text-white">Meet Our Team</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {teamMembers.map((member) => (
          <Card key={member.name} className="flex flex-col items-center text-center">
            <div className="relative h-32 w-32 overflow-hidden rounded-full">
              <Image src={member.photo} alt={member.name} fill className="object-cover" sizes="128px" />
            </div>
            <h3 className="mt-4 font-medium text-white">{member.name}</h3>
          </Card>
        ))}
      </div>
    </section>
  );
}
