import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { tmdbServerClient } from "@/lib/axios";

const ALLOWED_PATH_PREFIXES = [
  "trending/",
  "movie/",
  "tv/",
  "genre/",
  "search/",
  "discover/",
];

function isAllowedEndpoint(endpoint: string): boolean {
  return ALLOWED_PATH_PREFIXES.some((prefix) => endpoint.startsWith(prefix));
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  const apiKey = process.env.TMDB_API_KEY?.trim();

  if (!apiKey || apiKey === "your_tmdb_api_key") {
    return NextResponse.json(
      {
        error: "TMDB_API_KEY_MISSING",
        message:
          "TMDB_API_KEY is not configured. Add your TMDB API key to .env.local to load live movie and TV data.",
      },
      { status: 503 }
    );
  }

  const { path } = await context.params;
  const endpoint = path.join("/");

  if (!endpoint || !isAllowedEndpoint(endpoint)) {
    return NextResponse.json(
      { error: "FORBIDDEN_ENDPOINT", message: "Unsupported TMDB endpoint." },
      { status: 400 }
    );
  }

  const queryParams: Record<string, string> = {};
  request.nextUrl.searchParams.forEach((value, key) => {
    queryParams[key] = value;
  });

  // Support both TMDB v4 Read Access Token (JWT) and v3 API Key
  const isBearerToken = apiKey.startsWith("eyJ");

  try {
    const response = await tmdbServerClient.get(`/${endpoint}`, {
      params: isBearerToken ? queryParams : { ...queryParams, api_key: apiKey },
      headers: isBearerToken ? { Authorization: `Bearer ${apiKey}` } : undefined,
    });

    return NextResponse.json(response.data, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status ?? 502;
      const tmdbMessage =
        (error.response?.data as { status_message?: string } | undefined)
          ?.status_message ?? error.message;

      return NextResponse.json(
        {
          error: "TMDB_REQUEST_FAILED",
          message: tmdbMessage,
        },
        { status }
      );
    }

    return NextResponse.json(
      {
        error: "INTERNAL_ERROR",
        message: "Unexpected error communicating with TMDB.",
      },
      { status: 500 }
    );
  }
}
