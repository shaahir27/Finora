import { PushSettingsToggle } from "@/components/PushSettingsToggle";
import { auth } from "@/auth";

export default async function SettingsPage() {
  const session = await auth();
  const adminId = session?.user?.id || "seed-admin-01";

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Admin Settings</h1>
        <p className="text-gray-500 dark:text-gray-400">Manage your preferences and notification settings.</p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">Notifications</h2>
        <PushSettingsToggle userId={adminId} />
      </div>
    </div>
  );
}
