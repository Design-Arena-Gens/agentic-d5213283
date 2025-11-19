import { auth } from "@/lib/auth";

export default async function SettingsPage() {
  const session = await auth();
  const user = session?.user;
  return (
    <div className="space-y-6">
      <div className="rounded-lg border bg-white p-4">
        <h2 className="mb-3 text-lg font-semibold">Profile</h2>
        <div className="text-sm text-neutral-700">Name: {user?.name}</div>
        <div className="text-sm text-neutral-700">Email: {user?.email}</div>
      </div>
      <div className="rounded-lg border bg-white p-4">
        <h2 className="mb-3 text-lg font-semibold">Preferences</h2>
        <p className="text-sm text-neutral-600">Preferences editing is not available in the demo.</p>
      </div>
    </div>
  );
}
