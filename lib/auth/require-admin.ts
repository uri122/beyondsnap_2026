import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_SESSION_COOKIE, verifySessionToken } from "@/lib/auth/session";

export const UNAUTHORIZED_RESULT = {
  success: false,
  error: "관리자 로그인이 필요합니다.",
} as const;

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  return verifySessionToken(cookieStore.get(ADMIN_SESSION_COOKIE)?.value);
}

// 관리자 화면용 읽기 함수에서 호출. 세션이 없으면 로그인 페이지로 이동
// layout은 화면 이동 때 다시 실행되지 않으므로, 데이터를 읽는 곳에서 검증
export async function requireAdminPage() {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
}
