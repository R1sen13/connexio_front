const API_URL = import.meta.env.VITE_API_URL;

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
};

export async function httpClient<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });

  const contentType = response.headers.get('content-type');

  const result = contentType?.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    throw new Error(result?.message ?? 'Request failed with status ' + response.status);
  }

  return result as T;
}
