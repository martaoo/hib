import { type NextRequest, NextResponse } from "next/server";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://muqechaa.vercel.app";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    console.log("Proxy: Fetching blog by ID:", id);

    const response = await fetch(`${API_BASE_URL}/api/blog/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      cache: "no-store",
    });

    console.log("Proxy: Response status:", response.status);

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json({ error: "Blog not found" }, { status: 404 });
      }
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
    console.log("Proxy: Successfully fetched blog:", data.id);

    return NextResponse.json(data);
  } catch (error) {
    console.error("Proxy: Error fetching blog:", error);
    return NextResponse.json(
      { error: "Failed to fetch blog from backend" },
      { status: 500 }
    );
  }
}
