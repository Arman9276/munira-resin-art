import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { adminConfigured, isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!adminConfigured()) {
    return (
      <div className="grid min-h-screen place-items-center p-6">
        <div className="max-w-md rounded-3xl bg-white p-8 shadow-xl">
          <h1 className="font-display text-3xl">Admin not configured</h1>
          <p className="mt-3 text-ink/70">
            Set <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD</code> and <code>ADMIN_SECRET</code> (16+ characters) in your <code>.env</code> file, then restart the server.
          </p>
        </div>
      </div>
    );
  }
  if (!(await isAdmin())) return <AdminLogin />;
  return (
    <AdminDashboard
      status={{
        email: Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD),
        whatsappApi: Boolean(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID),
        whatsappNumber: Boolean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
      }}
    />
  );
}
