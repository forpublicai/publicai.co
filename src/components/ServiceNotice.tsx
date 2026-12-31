// Temporary outage notice. To remove it, delete this file and its two lines in src/app/layout.tsx.
import Link from "next/link";

export default function ServiceNotice() {
  return (
    <div
      role="status"
      className="border-b border-gray-300 bg-gray-50 px-6 py-2 text-center text-sm text-black"
    >
      Service disruption: chat and the API are currently down. We’re working to restore them.{" "}
      <Link href="/stories/december-30-attack" className="whitespace-nowrap underline">
        Read what happened
      </Link>
    </div>
  );
}
