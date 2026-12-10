function getRequiredEnv(key: string): string {
  const value = process.env[key];

  if (value == undefined || value == '') {
    throw new Error('Missing environment variables: ${key}');
  }
  return value;
}

export class Env {
  public static readonly BASE_URL = getRequiredEnv('SAUCE_URL');
  public static readonly BASE_USERNAME = getRequiredEnv('SAUCE_USERNAME');
  public static readonly BASE_PASSWORD = getRequiredEnv('SAUCE_PASSWORD');
}
