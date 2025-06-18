import { type NextRequest, NextResponse } from "next/server";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://muqechaa.vercel.app";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log("Proxy: Submitting contact form:", body);

    // Map the form data to match the backend API expectations
    const mappedData = {
      fname: body.firstName || body.fname,
      lname: body.lastName || body.lname,
      email: body.email,
      message: body.message,
    };

    console.log("Proxy: Mapped contact data:", mappedData);

    const response = await fetch(`${API_BASE_URL}/api/inboxMessage`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(mappedData),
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
    console.log("Proxy: Contact form submitted successfully");

    return NextResponse.json(data);
  } catch (error) {
    console.error("Proxy: Error submitting contact form:", error);
    return NextResponse.json(
      { error: "Failed to submit contact form" },
      { status: 500 }
    );
  }
}
