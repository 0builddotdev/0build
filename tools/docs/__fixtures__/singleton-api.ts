export interface ZFixtureApi {
  (input: string): string;
  message: (input: string) => string;
  success: (input: string) => string;
  dismiss: (id?: string) => void;
  config: (options?: { duration?: number }) => { duration: number };
}