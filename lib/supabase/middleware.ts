import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

type CookieToSet = { name: string; value: string; options?: CookieOptions };

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: CookieToSet[]) {
          cookiesToSet.forEach((c: CookieToSet) =>
            request.cookies.set(c.name, c.value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach((c: CookieToSet) =>
            response.cookies.set(c.name, c.value, c.options)
          );
        }
      }
    }
  );

  const {
    data: { user }
  } = await supabase.auth.getUser();

  const url = request.nextUrl;
  const isAuthPage = url.pathname.startsWith("/login") || url.pathname.startsWith("/signup");
  const isPrivate =
    url.pathname.startsWith("/dashboard") ||
    url.pathname.startsWith("/leads") ||
    url.pathname.startsWith("/pipeline") ||
    url.pathname.startsWith("/propiedades") ||
    url.pathname.startsWith("/test");

  if (!user && isPrivate) {
    const redirect = url.clone();
    redirect.pathname = "/login";
    return NextResponse.redirect(redirect);
  }
  if (user && isAuthPage) {
    const redirect = url.clone();
    redirect.pathname = "/dashboard";
    return NextResponse.redirect(redirect);
  }
  return response;
}
