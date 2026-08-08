interface GoogleScriptResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
}


export async function callGoogleScript<T = unknown>(
  body: Record<string, unknown>,
): Promise<GoogleScriptResponse<T>> {

  const url = process.env.GOOGLE_SCRIPT_URL;


  if (!url) {
    throw new Error(
      "GOOGLE_SCRIPT_URL belum dikonfigurasi",
    );
  }


  const response = await fetch(url, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(body),

    cache: "no-store",
  });


  if (!response.ok) {
    throw new Error(
      `Google Apps Script error: ${response.status}`,
    );
  }


  return response.json();
}