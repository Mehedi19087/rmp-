
import Link from "@/components/common/Link";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { ApiError } from "@/lib/api-client.js";
import { useAdminAuth } from "@/lib/admin-auth.jsx";
import { Button, Input, Label } from "@/components/admin/ui.jsx";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const { login } = useAdminAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "লগইন ব্যর্থ হয়েছে");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-[#f4f7fa] px-4 font-sans text-[#0f172a]">
      <div className="w-full max-w-sm bg-white border border-[#dce3ec] rounded-xl p-8 shadow-sm">
        <div className="text-center mb-6">
          <Link href="/" className="font-serif text-2xl font-black tracking-tight text-[#0b2545] hover:text-[#007a6e] transition-colors">
            RMP <span className="text-[#007a6e]">Online News</span>
          </Link>
          <p className="mt-2 text-sm text-slate-500">আরএমপি মিডিয়া সেল ও অ্যাডমিন প্যানেল</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="email">ইমেইল</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="editor@example.com"
              required
              autoComplete="email"
            />
          </div>
          <div>
            <Label htmlFor="password">পাসওয়ার্ড</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="current-password"
            />
          </div>
          {error && <p className="text-sm text-red-600 bg-red-50 p-2 rounded border border-red-200">{error}</p>}
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? "প্রবেশ করা হচ্ছে…" : "প্রবেশ করুন"}
          </Button>
          <p className="text-sm text-center text-neutral-500 pt-2">
            নতুন এখানে?{" "}
            <Link href="/admin/signup" className="text-neutral-900 font-semibold underline">
              রেজিস্টার করুন
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
