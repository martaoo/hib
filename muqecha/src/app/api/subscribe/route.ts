import { type NextRequest, NextResponse } from "next/server";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://muqechaa.vercel.app";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log("Proxy: Subscribing email:", body.email);

    const response = await fetch(`${API_BASE_URL}/api/subscribe`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(body),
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
    console.log("Proxy: Email subscribed successfully");

    return NextResponse.json(data);
  } catch (error) {
    console.error("Proxy: Error subscribing email:", error);
    return NextResponse.json(
      { error: "Failed to subscribe email" },
      { status: 500 }
    );
  }
}
