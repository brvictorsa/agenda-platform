export type Success<T> = { 
  readonly ok: true; 
  readonly value: T 
};

export type Failure<E> = {
  readonly ok: false;
  readonly error: E;
};

export type Result<T, E> = Success<T> | Failure<E>;

export function ok(): Success<void>;
export function ok<T>(value: T): Success<T>; 
export function ok<T>(value?: T): Success<T> {
  return { ok: true, value: value as T };
}; 

export const fail = <E>(error: E): Failure<E> => ({
  ok: false,
  error,
});


