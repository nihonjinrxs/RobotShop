export interface Config {
  RATE_LIMIT: {
    WINDOW_MS: number;
    MAX: number;
  };
}

function envInt(name: string, defaultVal: number): number {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return defaultVal;
  const parsed = parseInt(raw, 10);
  if (!Number.isFinite(parsed)) {
    console.warn(`Warning: Invalid ${name} "${raw}", must be an integer. Using default: ${defaultVal}`);
    return defaultVal;
  }
  return parsed;
}

export function loadConfig(): Config {
  const config: Config = {
    RATE_LIMIT: {
      WINDOW_MS: envInt('RATE_LIMIT_WINDOW_MS', 15 * 60 * 1000),
      MAX: envInt('RATE_LIMIT_MAX', 100),
    },
  };

  validateConfig(config);

  return config;
}

export function validateConfig(config: Config): void {
  for (const [key, value] of Object.entries(config.RATE_LIMIT)) {
    if (value === undefined || value === null || !Number.isFinite(value)) {
      console.warn(`Warning: Config RATE_LIMIT.${key} is not properly configured`);
    }
  }
}
