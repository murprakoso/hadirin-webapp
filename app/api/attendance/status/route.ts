import { NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth";
import { callGoogleScript } from "@/lib/google-script";

export async function GET() {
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
      action: "attendance_status",
      username: user.username,
    });

    return NextResponse.json(result, {
      status: result.success ? 200 : 400,
    });
  } catch (error) {
    console.error("Attendance status error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil status absensi",
      },
      {
        status: 500,
      },
    );
  }
}
