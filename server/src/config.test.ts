import { jest } from '@jest/globals';
import { loadConfig, validateConfig } from './config.js';
import type { Config } from './config.js';

describe('config', () => {
  const OLD_ENV = process.env;

  beforeEach(() => {
    process.env = { ...OLD_ENV };
    delete process.env.RATE_LIMIT_WINDOW_MS;
    delete process.env.RATE_LIMIT_MAX;
  });

  afterAll(() => {
    process.env = OLD_ENV;
  });

  it('uses default values when no env vars are set', () => {
    const config = loadConfig();
    expect(config.RATE_LIMIT.WINDOW_MS).toBe(15 * 60 * 1000);
    expect(config.RATE_LIMIT.MAX).toBe(100);
  });

  it('uses env var overrides when set', () => {
    process.env.RATE_LIMIT_WINDOW_MS = '60000';
    process.env.RATE_LIMIT_MAX = '50';
    const config = loadConfig();
    expect(config.RATE_LIMIT.WINDOW_MS).toBe(60000);
    expect(config.RATE_LIMIT.MAX).toBe(50);
  });

  it('uses partial env var overrides', () => {
    process.env.RATE_LIMIT_WINDOW_MS = '30000';
    const config = loadConfig();
    expect(config.RATE_LIMIT.WINDOW_MS).toBe(30000);
    expect(config.RATE_LIMIT.MAX).toBe(100);
  });

  it('warns and uses default on non-numeric RATE_LIMIT_WINDOW_MS', () => {
    process.env.RATE_LIMIT_WINDOW_MS = 'not-a-number';
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation();
    const config = loadConfig();
    expect(config.RATE_LIMIT.WINDOW_MS).toBe(15 * 60 * 1000);
    expect(warnSpy).toHaveBeenCalledWith(
      'Warning: Invalid RATE_LIMIT_WINDOW_MS "not-a-number", must be an integer. Using default: 900000',
    );
    warnSpy.mockRestore();
  });

  it('warns and uses default on non-numeric RATE_LIMIT_MAX', () => {
    process.env.RATE_LIMIT_MAX = 'abc';
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation();
    const config = loadConfig();
    expect(config.RATE_LIMIT.MAX).toBe(100);
    expect(warnSpy).toHaveBeenCalledWith(
      'Warning: Invalid RATE_LIMIT_MAX "abc", must be an integer. Using default: 100',
    );
    warnSpy.mockRestore();
  });

  it('accepts empty string as default', () => {
    process.env.RATE_LIMIT_WINDOW_MS = '';
    const config = loadConfig();
    expect(config.RATE_LIMIT.WINDOW_MS).toBe(15 * 60 * 1000);
  });

  it('validateConfig does not throw with valid config', () => {
    const config: Config = {
      RATE_LIMIT: { WINDOW_MS: 60000, MAX: 50 },
    };
    expect(() => validateConfig(config)).not.toThrow();
  });

  it('validateConfig warns when WINDOW_MS is NaN', () => {
    const warnSpy = jest.spyOn(console, 'warn').mockImplementation();
    const config: Config = {
      RATE_LIMIT: { WINDOW_MS: NaN, MAX: 50 },
    };
    validateConfig(config);
    expect(warnSpy).toHaveBeenCalledWith(
      'Warning: Config RATE_LIMIT.WINDOW_MS is not properly configured',
    );
    warnSpy.mockRestore();
  });
});
