import { isAdminAuthorized } from "@/lib/admin-auth";

// LinkedIn yetkilendirmesini (OAuth 2.0) başlatır. Erişim tokeninin süresi
// yaklaşık 60 günde doluyor; süre dolunca yönetim paneline giriş yapıp bu
// adresi tarayıcıda açmak yeterli. İzin verilince LinkedIn /api/linkedin/callback
// adresine döner ve yeni token veritabanına yazılır. Yalnızca giriş yapmış
// yönetici kullanabilir (aksi halde başkası bağlantıyı kendi hesabına çevirebilirdi).
export async function GET(request: Request) {
  if (!(await isAdminAuthorized())) {
    return new Response("Yetkisiz. Önce /yonetim paneline giriş yap.", { status: 401 });
  }

  const clientId = process.env.LINKEDIN_CLIENT_ID;
  if (!clientId) {
    return new Response("Sunucuda LINKEDIN_CLIENT_ID tanımlı değil.", { status: 500 });
  }

  const { origin } = new URL(request.url);
  const params = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    redirect_uri: `${origin}/api/linkedin/callback`,
    scope: "openid profile w_member_social",
  });

  return Response.redirect(
    `https://www.linkedin.com/oauth/v2/authorization?${params.toString()}`,
    302
  );
}
