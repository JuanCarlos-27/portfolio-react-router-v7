import { VITE_API_URL } from '~/config/env';

// app/utils/http.ts
export async function appFetch<T>(
  path: `/${string}`,
  options?: RequestInit,
): Promise<[T, Error | null]> {
  try {
    const response = await fetch(`${VITE_API_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = (await response.json()) as T;
    return [data, null];
  } catch (error: unknown) {
    console.error('Error fetching data:', error?.toString());
    return [[] as T, error as Error];
  }
}
