export type ApiResponse<T = unknown> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};

export type PaginationParams = {
  page: number;
  limit: number;
};

export type ApiError = {
  message: string;
  code: string;
  statusCode: number;
};
