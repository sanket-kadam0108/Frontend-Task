import type { User } from '../interfaces/interface';
import { MESSAGES } from '../constants/messages';

const API_URL = import.meta.env.VITE_API_URL || '';

export async function fetchUsers(): Promise<User[]> {
  if (!API_URL) {
    throw new Error('API URL is not defined in the environment.');
  }

  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(MESSAGES.ERR_FETCH_FAILED(response.status, response.statusText));
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error(MESSAGES.ERR_UNEXPECTED_FORMAT);
  }

  return data as User[];
}
