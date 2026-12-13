import { ANNOUNCEMENTS } from "@/lib/site";
import { AnnouncementRotator } from "./AnnouncementRotator";

/** 32px magenta bar. The first message is server-rendered; rotation is progressive enhancement. */
export function AnnouncementBar() {
  return (
    <div
      role="region"
      aria-label="Store announcements"
      className="relative z-50 flex min-h-8 w-full items-center justify-center bg-primary-magenta px-4 py-1.5 text-center text-on-primary-magenta lg:px-8"
    >
      <AnnouncementRotator messages={ANNOUNCEMENTS} />
    </div>
  );
}
