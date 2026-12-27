export class OrderNotCancelableError extends Error {
  constructor(code: string) {
    super(`Order ${code} can no longer be cancelled`);
    this.name = 'OrderNotCancelableError';
  }
}
