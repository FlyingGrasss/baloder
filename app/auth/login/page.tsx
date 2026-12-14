import Link from "next/link";
import { redirect } from "next/navigation";
import { safePath } from "@/lib/bal-id-oauth";
import { createClient } from "@/lib/supabase/server";

const errorMessages: Record<string, string> = {
  access_denied: "BAL ID girişi iptal edildi.",
  "invalid-state": "Giriş isteği doğrulanamadı. Lütfen tekrar deneyin.",
  "expired-attempt": "Giriş isteğinin süresi doldu. Lütfen tekrar deneyin.",
  "bal-id-config": "BAL ID bu dağıtım için yapılandırılmamış.",
  "token-exchange": "BAL ID girişi tamamlayamadı.",
  "invalid-userinfo": "BAL ID doğrulanmış bir kimlik döndürmedi.",
  "session-creation": "BALÖDER oturumu oluşturulamadı.",
  "bal-id-connection": "BAL ID'ye geçici olarak ulaşılamıyor.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string; next?: string; error?: string }> }) {
  const params = await searchParams;
  const next = safePath(params.next ?? params.callbackUrl);
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect(next);

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 pb-16 pt-28 sm:pt-32">
      <section className="w-full max-w-md rounded-3xl border border-white/10 bg-white p-7 text-center text-gray-900 shadow-2xl sm:p-9">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#851233]">Birleşik BAL hesabı</p>
        <h1 className="mt-3 text-3xl font-black">BALÖDER&apos;e giriş yapın</h1>
        <p className="mt-3 text-sm leading-6 text-gray-600">BALÖDER artık ayrı bir şifre veya Google hesabı tutmuyor. Merkezi BAL ID hesabınızla devam edin.</p>
        {params.error ? <p className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{errorMessages[params.error] ?? "Giriş yapılamadı. Lütfen tekrar deneyin."}</p> : null}
        <Link href={`/auth/bal-id?next=${encodeURIComponent(next)}`} className="mt-7 inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#851233] px-5 font-black text-white hover:bg-[#a60f3a]">BAL ID ile devam et</Link>
        <p className="mt-5 text-xs leading-5 text-gray-500">Hesabınızı oluşturun, Google ile giriş yapın veya şifrenizi BAL ID üzerinden sıfırlayın.</p>
      </section>
    </main>
  );
}
