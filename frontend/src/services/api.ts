const API_BASE_URL = 'http://localhost:3000';

export async function fetchHello(): Promise<string> {
  const response = await fetch(`${API_BASE_URL}/api/hello`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.text();
}
