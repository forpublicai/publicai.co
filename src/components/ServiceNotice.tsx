// Temporary outage notice. To remove it, delete this file and its two lines in src/app/layout.tsx.
export default function ServiceNotice() {
  return (
    <div
      role="status"
      className="border-b border-gray-300 bg-gray-50 px-6 py-2 text-center text-sm text-black"
    >
      Service disruption: chat and the API are currently down. We’re working to restore them.
    </div>
  );
}
