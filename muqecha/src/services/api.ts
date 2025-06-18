// Updated interfaces to match backend response structure
interface Author {
  id: number;
  username: string;
  email: string;
}

interface Blog {
  id: number;
  title: string;
  content: string;
  image?: string;
  adminId: number;
  createdAt: string;
  updatedAt: string;
  author?: Author;
}

interface BlogsResponse {
  blogs: Blog[];
  totalPages?: number;
  currentPage?: number;
  total?: number;
}

interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

interface ContactResponse {
  id?: number;
  fname?: string;
  lname?: string;
  email?: string;
  message?: string;
  createdAt?: string;
  success?: boolean;
}

interface SubscribeResponse {
  message: string;
}

// 1. FETCH all blogs via proxy API route with pagination support
export async function fetchBlogs(
  page = 1,
  limit = 10
): Promise<{
  blogs: Blog[];
  total: number;
  totalPages: number;
  currentPage: number;
}> {
  try {
    console.log(
      `Fetching blogs via proxy API route... Page: ${page}, Limit: ${limit}`
    );

    const response = await fetch(`/api/blogs?page=${page}&limit=${limit}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      cache: "no-store", // Disable caching to ensure fresh data
    });

    console.log("Proxy API response status:", response.status);
    console.log("Proxy API response ok:", response.ok);

    if (!response.ok) {
      const errorData = await response
        .json()
        .catch(() => ({ error: "Unknown error" }));
      console.log("Proxy API error response:", errorData);
      throw new Error(
        errorData.error || `HTTP ${response.status}: ${response.statusText}`
      );
    }

    const data = await response.json();
    console.log("Proxy API raw response data:", data);
    console.log("Data type:", typeof data);
    console.log("Is array:", Array.isArray(data));
    console.log("Data length:", data?.length);

    // The proxy API returns an array of blogs directly
    if (Array.isArray(data)) {
      console.log(
        "Successfully parsed blogs via proxy:",
        data.length,
        "blogs found"
      );

      // Calculate pagination info
      const total = data.length;
      const totalPages = Math.ceil(total / limit);
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedBlogs = data.slice(startIndex, endIndex);

      return {
        blogs: paginatedBlogs,
        total,
        totalPages,
        currentPage: page,
      };
    } else {
      console.warn(
        "Unexpected response format from proxy - not an array:",
        data
      );
      return {
        blogs: [],
        total: 0,
        totalPages: 0,
        currentPage: 1,
      };
    }
  } catch (error) {
    console.error("Detailed error fetching blogs via proxy:", error);

    if (error instanceof Error) {
      console.error("Error name:", error?.name);
      console.error("Error message:", error?.message);
      throw error;
    } else {
      throw new Error("An unexpected error occurred while fetching blogs.");
    }
  }
}

// FETCH single blog by ID via proxy API route
export async function fetchBlogById(id: number): Promise<Blog | null> {
  try {
    console.log("Fetching blog by ID via proxy:", id);

    const response = await fetch(`/api/blogs/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      cache: "no-store",
    });

    console.log(
      `Proxy API fetching blog ${id} - Response status:`,
      response.status
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Blog not found");
      }
      const errorData = await response
        .json()
        .catch(() => ({ error: "Unknown error" }));
      throw new Error(
        errorData.error || `HTTP ${response.status}: ${response.statusText}`
      );
    }

    const blog = await response.json();
    console.log("Fetched blog via proxy:", blog);

    return blog;
  } catch (error) {
    console.error("Error fetching blog via proxy:", error);

    if (error instanceof Error) {
      throw error;
    } else {
      throw new Error("An unexpected error occurred while fetching the blog.");
    }
  }
}

// 2. SUBMIT contact form via proxy API route
export async function submitContactForm(
  formData: ContactFormData
): Promise<ContactResponse> {
  try {
    console.log("Submitting contact form via proxy:", formData);

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(formData),
    });

    console.log("Contact form response status:", response.status);

    if (!response.ok) {
      const errorData = await response
        .json()
        .catch(() => ({ error: "Unknown error" }));
      console.error("Contact form error:", errorData);
      throw new Error(
        errorData.error || `HTTP ${response.status}: ${response.statusText}`
      );
    }

    const result = await response.json();
    console.log("Contact form submitted successfully via proxy:", result);
    return result;
  } catch (error) {
    console.error("Error submitting contact form via proxy:", error);

    if (error instanceof Error) {
      throw error;
    } else {
      throw new Error(
        "An unexpected error occurred while submitting the form."
      );
    }
  }
}

// 3. SEND email subscription via proxy API route
export async function subscribeToNewsletter(
  email: string
): Promise<SubscribeResponse> {
  try {
    console.log("Subscribing to newsletter via proxy:", email);

    const response = await fetch("/api/subscribe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      const errorData = await response
        .json()
        .catch(() => ({ error: "Unknown error" }));
      throw new Error(
        errorData.error || `HTTP ${response.status}: ${response.statusText}`
      );
    }

    const result = await response.json();
    console.log("Email subscribed successfully via proxy");
    return result;
  } catch (error) {
    console.error("Error subscribing to newsletter via proxy:", error);

    if (error instanceof Error) {
      throw error;
    } else {
      throw new Error("An unexpected error occurred while subscribing.");
    }
  }
}

// Export types for use in components
export type {
  Blog,
  BlogsResponse,
  ContactFormData,
  ContactResponse,
  SubscribeResponse,
  Author,
};
