import { sprintf, titleCase } from '@/lib/utils';
import { IFormValues, TInputValue } from '@/store/form-store/types';

type ObjectValidatorShape<T> = {
  [K in keyof T]: StringSchema | NumberSchema | ArraySchema<T> | ObjectSchema<T>;
};

export class StringSchema {
  private _label?: string;
  private _message?: string;
  private _min?: number;
  private _max?: number;
  private _optional = false;
  private _regex?: RegExp;
  private _email = false;
  private _email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  label(l: string): this {
    this._label = l;
    return this;
  }

  min(n: number, errMsg?: string): this {
    this._min = n;
    this._message = errMsg;
    return this;
  }

  max(n: number, errMsg?: string): this {
    this._max = n;
    this._message = errMsg;
    return this;
  }

  regex(r: RegExp, errMsg?: string): this {
    this._regex = r;
    this._message = errMsg;
    return this;
  }

  email(errMsg?: string): this {
    this._email = true;
    this._message = errMsg;
    return this;
  }

  optional(errMsg?: string): this {
    this._optional = true;
    this._message = errMsg;
    return this;
  }

  validate(value: TInputValue, label?: string): string | undefined {
    this._label = this._label || label || '%label%';
    if (value === undefined || value === null || value === '') {
      return this._optional ? undefined : (this._message ?? sprintf('%v harus diisi', titleCase(this._label)));
    }

    if (typeof value !== 'string') {
      return this._message ?? sprintf('%v harus berupa string', titleCase(this._label));
    }

    if (this._min !== undefined && value.length < this._min) {
      return this._message ?? sprintf('%v minimal %v karakter', titleCase(this._label), this._min);
    }

    if (this._max !== undefined && value.length > this._max) {
      return this._message ?? sprintf('%v maksimal %v karakter', titleCase(this._label), this._max);
    }

    if (this._regex && !this._regex.test(value)) {
      return this._message ?? sprintf('Format %v tidak valid', this._label?.toLowerCase());
    }

    if (this._email && !this._email_regex.test(value)) {
      return this._message ?? sprintf('Format %v tidak valid', this._label?.toLowerCase());
    }

    return undefined;
  }
}

export class NumberSchema {
  private _label?: string;
  private _message?: string;
  private _min?: number;
  private _max?: number;
  private _optional = false;

  label(l: string): this {
    this._label = l;
    return this;
  }

  min(n: number, errMsg?: string): this {
    this._min = n;
    this._message = errMsg;
    return this;
  }

  max(n: number, errMsg?: string): this {
    this._max = n;
    this._message = errMsg;
    return this;
  }

  optional(errMsg?: string): this {
    this._optional = true;
    this._message = errMsg;
    return this;
  }

  validate(value: TInputValue, label?: string): string | undefined {
    this._label = this._label || label || '%label%';
    if (value === undefined || value === null) {
      return this._optional ? undefined : (this._message ?? sprintf('%v nilai wajib diisi', titleCase(this._label)));
    }

    if (typeof value !== 'number' || isNaN(value)) {
      return this._message ?? sprintf('%v harus berupa angka', titleCase(this._label));
    }

    if (this._min !== undefined && value < this._min) {
      return this._message ?? sprintf('%v minimal %v', titleCase(this._label), this._min);
    }

    if (this._max !== undefined && value > this._max) {
      return this._message ?? sprintf('%v maksimal %v', titleCase(this._label), this._max);
    }

    return undefined;
  }
}

export class ArraySchema<T = IFormValues> {
  constructor(private shape: StringSchema | NumberSchema | ObjectSchema<T>) {}

  private _label?: string;
  private _message?: string;
  private _min?: number;
  private _max?: number;
  private _optional = false;

  min(n: number, errMsg?: string): this {
    this._min = n;
    this._message = errMsg;
    return this;
  }

  max(n: number, errMsg?: string): this {
    this._max = n;
    this._message = errMsg;
    return this;
  }

  optional(errMsg?: string): this {
    this._optional = true;
    this._message = errMsg;
    return this;
  }

  validate(value: Array<TInputValue>, label?: string): string | undefined {
    this._label = this._label || label || '%label%';
    if (value === undefined || value === null) {
      return this._optional ? undefined : (this._message ?? sprintf('%v harus diisi', titleCase(this._label)));
    }

    if (!Array.isArray(value)) {
      return this._message ?? sprintf('%v harus berupa array', titleCase(this._label));
    }

    if (this._min !== undefined && value.length < this._min) {
      return this._message ?? sprintf('%v minimal %v', titleCase(this._label), this._min);
    }

    if (this._max !== undefined && value.length > this._max) {
      return this._message ?? sprintf('%v maksimal %v', titleCase(this._label), this._max);
    }

    for (let i = 0; i < value.length; i++) {
      const error = this.shape.validate(value[i]);
      if (error) {
        return `Item ke-${i + 1}: ${error}`;
      }
    }

    return undefined;
  }
}

export class ObjectSchema<T = IFormValues> {
  constructor(private shape: ObjectValidatorShape<T>) {}

  public getShape() {
    return this.shape;
  }

  validate(value: Any, label?: string): Record<string, string | undefined> {
    if (typeof value !== 'object' || value === null) {
      throw new Error('Schema must be object');
    }

    const errors: Record<string, Any> = {};
    for (const key in this.shape) {
      const schema = this.shape[key];
      const error = schema.validate(value[key], label || key);
      if (error) {
        errors[key] = error;
      }
    }

    return errors;
  }
}

class SchemaBuilder {
  string() {
    return new StringSchema();
  }

  number() {
    return new NumberSchema();
  }

  object<T extends IFormValues>(shape: ObjectValidatorShape<T>) {
    return new ObjectSchema<T>(shape);
  }

  array<T = IFormValues>(shape: StringSchema | NumberSchema | ObjectSchema<T>) {
    return new ArraySchema<T>(shape);
  }
}

export const schema = new SchemaBuilder();
