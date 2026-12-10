// This is not recommended .. just for learning purpose.

declare namespace NodeJS {
  interface ProcessEnv {
    URL: string;
    USERNAME: string;
    PASSWORD: string;
  }
}
