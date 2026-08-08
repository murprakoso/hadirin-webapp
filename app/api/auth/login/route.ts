import { NextRequest, NextResponse } from "next/server";
import { callGoogleScript } from "@/lib/google-script";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const username = String(body.username ?? "").trim();

    if (!username) {
      return NextResponse.json(
        {
          success: false,
          message: "Username wajib diisi",
        },
        {
          status: 400,
        },
      );
    }

    const result = await callGoogleScript<{
      username: string;
      name: string;
    }>({
      action: "login",
      username,
    });

    if (!result.success) {
      return NextResponse.json(result, {
        status: 401,
      });
    }

    const response = NextResponse.json({
      success: true,
      message: "Login berhasil",
      data: result.data,
    });

    response.cookies.set("attendance_user", JSON.stringify(result.data), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server",
      },
      {
        status: 500,
      },
    );
  }
}
