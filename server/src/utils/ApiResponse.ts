export class ApiResponse<T = any> {
  success: boolean;
  message: string;
  data: T;
  meta?: Record<string, any>;

  constructor(message: string, data: T, meta?: Record<string, any>) {
    this.success = true;
    this.message = message;
    this.data = data;
    this.meta = meta;
  }
}
