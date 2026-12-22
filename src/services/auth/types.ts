export interface TUser {
  email: string;
  name: string;
}

export interface TLoginRequest {
  email: string;
  password: string;
}

export interface TRegisterRequest extends TLoginRequest {
  name: string;
}

export interface TAuthResponse {
  success: boolean;
  user: TUser;
  accessToken: string;
  refreshToken: string;
}

export interface TRefreshResponse {
  success: boolean;
  accessToken: string;
  refreshToken: string;
}

export interface TUserResponse {
  success: boolean;
  user: TUser;
}

export interface TResetResponse {
  success: boolean;
  message: string;
}

export interface TLogoutResponse {
  success: boolean;
  message: string;
}

export interface TRequestError {
  statusCode?: number;
  status?: number;
  message?: string;
  data?: unknown;
}

export interface TCustomBaseQueryArgs {
  url: string;
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: string;
  headers?: Record<string, string>;
}

export interface TCustomBaseQueryError {
  status?: number;
  data: unknown;
}
