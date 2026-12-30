const API_URL = import.meta.env.VITE_API_URL;

// Send a request to the API and return its data
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, options);
  // Show the error message from the API if there is one
  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? "Something went wrong");
  }
  return response.json();
}

export default request;
