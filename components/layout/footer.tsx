import { contactInfo } from "@/lib/content/legacy";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 text-sm text-muted-foreground md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-medium text-foreground">Buzora by Fallix</p>
          <p>We are dedicated to providing the best services and support for young entrepreneurs.</p>
          <p className="mt-1">Join us in making ideas a reality.</p>
        </div>
        <div>
          <p className="font-medium text-foreground">Contact Us</p>
          <p>{contactInfo.phone}</p>
          <p>{contactInfo.email}</p>
        </div>
        <div className="flex gap-4">
          <span>© {new Date().getFullYear()} Fallix</span>
          <span>Privacy</span>
          <span>Terms</span>
        </div>
      </div>
    </footer>
  );
}
