import { NextRequest, NextResponse } from "next/server";

import { getCurrentUser } from "@/lib/auth";

const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL;

export async function GET(request: NextRequest) {
  try {
    // Pastikan environment variable tersedia
    if (!GOOGLE_SCRIPT_URL) {
      console.error("GOOGLE_SCRIPT_URL belum dikonfigurasi");

      return NextResponse.json(
        {
          success: false,
          message: "Konfigurasi Google Script belum tersedia",
        },
        { status: 500 },
      );
    }

    // Ambil session user
    const session = await getCurrentUser();

    if (!session) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 },
      );
    }

    // Ambil query parameter
    const searchParams = request.nextUrl.searchParams;

    const startDate = searchParams.get("startDate");

    const endDate = searchParams.get("endDate");

    const page = Number(searchParams.get("page") ?? "1");

    const limit = Number(searchParams.get("limit") ?? "20");

    // Validasi pagination
    const safePage = Number.isFinite(page) && page >= 1 ? Math.floor(page) : 1;

    const safeLimit =
      Number.isFinite(limit) && limit >= 1 && limit <= 100
        ? Math.floor(limit)
        : 20;

    // Payload ke Google Apps Script
    const payload = {
      action: "attendance_history",
      username: session.username,
      startDate,
      endDate,
      page: safePage,
      limit: safeLimit,
    };

    console.log("Attendance history request:", payload);

    // Request ke Google Apps Script
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(payload),

      cache: "no-store",
    });

    // Ambil response sebagai text terlebih dahulu
    // supaya error HTML dari Google Script juga bisa diketahui
    const responseText = await response.text();

    console.log("Google Script status:", response.status);

    console.log("Google Script response:", responseText);

    let result;

    try {
      result = JSON.parse(responseText);
    } catch {
      console.error("Response Google Script bukan JSON:", responseText);

      return NextResponse.json(
        {
          success: false,
          message: "Response Google Script tidak valid",
        },
        { status: 502 },
      );
    }

    // Validasi response Apps Script
    if (!response.ok || !result.success) {
      return NextResponse.json(
        {
          success: false,
          message: result.message ?? "Gagal mengambil history absensi",

          debug: {
            status: response.status,
            action: payload.action,
          },
        },
        {
          status: response.ok ? 400 : response.status,
        },
      );
    }

    // Response berhasil
    return NextResponse.json({
      success: true,

      data: result.data ?? [],

      page: result.page ?? safePage,

      limit: result.limit ?? safeLimit,

      hasMore: result.hasMore ?? false,

      total: result.total ?? 0,
    });
  } catch (error) {
    console.error("Attendance history error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error ? error.message : "Terjadi kesalahan server",
      },
      { status: 500 },
    );
  }
}
