import { defaultOptions, API_URL } from './constants.js';

class ServerError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.name = 'ServerError';
    this.statusCode = statusCode;
  }
}

export async function checkResponse(response: Response) {
  const res = await response.json();

  if (response.ok) {
    return res;
  }

  throw new ServerError(res.message, res.status);
}

export async function request(endpoint: string, options: RequestInit = {}) {
  const response = await fetch(`${API_URL}/${endpoint}`, {
    ...defaultOptions,
    ...options,
  });

  return await checkResponse(response);
}
