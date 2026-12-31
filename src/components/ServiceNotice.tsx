"use client";

// Temporary "back up" notice, due to come down January 4, 2027. To remove it, delete this file and its two lines in src/app/layout.tsx.
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function ServiceNotice() {
  // The demo chat is a fixed panel sized to the navbar, so the notice would push the navbar under it.
  if (usePathname() === "/chat") return null;

  return (
    <div
      role="status"
      className="border-b border-gray-300 bg-gray-50 px-6 py-2 text-center text-sm text-black"
    >
      Chat and the API are back up.{" "}
      <Link href="/stories/december-30-attack" className="whitespace-nowrap underline">
        Read what happened
      </Link>
      , check the{" "}
      <a href="https://status.publicai.co" className="whitespace-nowrap underline">
        status page
      </a>
      , or{" "}
      <Link href="/contributing" className="whitespace-nowrap underline">
        help us out next time
      </Link>
      .
    </div>
  );
}
