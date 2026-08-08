import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth";
import { callGoogleScript } from "@/lib/google-script";

export async function POST() {
  try {
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        {
          status: 401,
        },
      );
    }

    const result = await callGoogleScript({
      action: "check_out",
      username: user.username,
    });

    return NextResponse.json(result, {
      status: result.success ? 200 : 400,
    });
  } catch (error) {
    console.error("Check-out error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal melakukan absen keluar",
      },
      {
        status: 500,
      },
    );
  }
}
