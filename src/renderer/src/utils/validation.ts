import { ValidationError, createValidationError } from './errorHandler';

/**
 * Validation rule interface
 */
export interface ValidationRule {
  validator: (value: any) => boolean;
  message: string;
  field?: string;
}

/**
 * Validates a value against a set of rules
 */
export function validateValue(
  value: any,
  rules: ValidationRule[],
  field?: string
): ValidationError | null {
  for (const rule of rules) {
    if (!rule.validator(value)) {
      return createValidationError(
        rule.message,
        rule.field || field,
        value
      );
    }
  }
  return null;
}

/**
 * Validates that a value is not empty
 */
export function required(value: any): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

/**
 * Validates that a string has a minimum length
 */
export function minLength(min: number) {
  return (value: string): boolean => {
    if (value === null || value === undefined) return true;
    return typeof value === 'string' && value.length >= min;
  };
}

/**
 * Validates that a string has a maximum length
 */
export function maxLength(max: number) {
  return (value: string): boolean => {
    if (value === null || value === undefined) return true;
    return typeof value === 'string' && value.length <= max;
  };
}

/**
 * Validates that a value matches a regex pattern
 */
export function pattern(regex: RegExp) {
  return (value: string): boolean => {
    if (value === null || value === undefined) return true;
    return typeof value === 'string' && regex.test(value);
  };
}

/**
 * Validates that a number is within a range
 */
export function range(min: number, max: number) {
  return (value: number): boolean => {
    if (value === null || value === undefined) return true;
    return typeof value === 'number' && value >= min && value <= max;
  };
}

/**
 * Validates that a value is an email
 */
export function isEmail(value: string): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value !== 'string') return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value);
}

/**
 * Validates that a value is a URL
 */
export function isUrl(value: string): boolean {
  if (value === null || value === undefined) return true;
  if (typeof value !== 'string') return false;
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

/**
 * Composes multiple validation rules
 */
export function composeValidators(...validators: ((value: any) => boolean)[]) {
  return (value: any): boolean => {
    return validators.every(validator => validator(value));
  };
}
