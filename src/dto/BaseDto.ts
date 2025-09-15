import { validate, ValidationError } from 'class-validator';
import { plainToClass } from 'class-transformer';

export abstract class BaseDto {
  constructor(data?: Partial<Record<string, unknown>>) {
    if (data) {
      Object.assign(this, data);
    }
  }

  async validate(): Promise<ValidationError[]> {
    const errors = await validate(this);
    if (errors.length > 0) {
      throw { errors };
    }
    return errors;
  }

  toJSON(): Record<string, unknown> {
    return JSON.parse(JSON.stringify(this));
  }

  static fromJSON<T>(this: new (...args: unknown[]) => T, json: Record<string, unknown>): T {
    return plainToClass(this, json);
  }
}