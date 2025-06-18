import { NextResponse } from "next/server";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://muqechaa.vercel.app";

export async function GET() {
  try {
    console.log(
      "Proxy: Fetching blogs from:",
      `${API_BASE_URL}/api/blog/create`
    );

    const response = await fetch(`${API_BASE_URL}/api/blog/create`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      cache: "no-store", // Disable caching for fresh data
    });

    console.log("Proxy: Response status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Proxy: Error response:", errorText);
      return NextResponse.json(
        {
          error: `Backend responded with ${response.status}: ${response.statusText}`,
        },
        { status: response.status }
      );
    }

    const data = await response.json();
    console.log("Proxy: Successfully fetched", data.length, "blogs");

    return NextResponse.json(data);
  } catch (error) {
    console.error("Proxy: Error fetching blogs:", error);
    return NextResponse.json(
      { error: "Failed to fetch blogs from backend" },
      { status: 500 }
    );
  }
}
