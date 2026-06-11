export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface Column<T> {
  key: keyof T;
  label: string;
  editable?: boolean;
}

export interface ApiError {
  message: string;
  status?: number;
}
