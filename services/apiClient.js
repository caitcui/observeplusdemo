const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;
const API_SHARED_SECRET = process.env.EXPO_PUBLIC_API_SHARED_SECRET;

if (!API_BASE_URL || !API_SHARED_SECRET) {
  throw new Error(
    'Missing required environment variables. Copy .env.example to .env and fill in values.'
  );
}

const buildHeaders = (userId, extraHeaders = {}) => ({
  'Content-Type': 'application/json',
  ...(userId ? { 'x-user-id': userId } : {}),
  ...(API_SHARED_SECRET ? { 'x-api-secret': API_SHARED_SECRET } : {}),
  ...extraHeaders,
});

const handleResponse = async (response) => {
  if (response.status === 204) return null;
  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message = body?.error || `HTTP ${response.status}`;
    throw new Error(message);
  }

  return body?.data ?? body;
};

export const apiClient = {
  async get(path, { userId, headers } = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'GET',
      headers: buildHeaders(userId, headers),
    });
    return handleResponse(response);
  },

  async post(path, payload, { userId, headers } = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: buildHeaders(userId, headers),
      body: JSON.stringify(payload),
    });
    return handleResponse(response);
  },

  async put(path, payload, { userId, headers } = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'PUT',
      headers: buildHeaders(userId, headers),
      body: JSON.stringify(payload),
    });
    return handleResponse(response);
  },

  async patch(path, payload, { userId, headers } = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'PATCH',
      headers: buildHeaders(userId, headers),
      body: JSON.stringify(payload),
    });
    return handleResponse(response);
  },

  async delete(path, { userId, headers } = {}) {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'DELETE',
      headers: buildHeaders(userId, headers),
    });
    return handleResponse(response);
  },
};
