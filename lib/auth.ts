import { cookies } from "next/headers";

interface AuthUser {
  username: string;
  name: string;
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();

  const cookie = cookieStore.get("attendance_user");

  if (!cookie) {
    return null;
  }

  try {
    return JSON.parse(cookie.value) as AuthUser;
  } catch {
    return null;
  }
}
