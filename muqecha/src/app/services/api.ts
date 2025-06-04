const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://admin-dashboard.com/api"; // Default to a placeholder URL if the environment variable is not set

export async function fetchBlogs(page = 1, limit = 10) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/blogs?page=${page}&limit=${limit}`
    );
    if (!response.ok) throw new Error("Failed to fetch blogs");
    return await response.json();
  } catch (error) {
    console.error("Error fetching blogs:", error);
    throw error;
  }
}

export async function fetchBlogBySlug(slug: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/blogs/${slug}`);
    if (!response.ok) throw new Error("Failed to fetch blog");
    return await response.json();
  } catch (error) {
    console.error("Error fetching blog:", error);
    throw error;
  }
}

export async function submitContactForm(formData: {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}) {
  try {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    if (!response.ok) throw new Error("Failed to submit contact form");
    return await response.json();
  } catch (error) {
    console.error("Error submitting contact form:", error);
    throw error;
  }
}

export async function subscribeToNewsletter(email: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/subscribe`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!response.ok) throw new Error("Failed to subscribe");
    return await response.json();
  } catch (error) {
    console.error("Error subscribing to newsletter:", error);
    throw error;
  }
}
