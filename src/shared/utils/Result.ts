export class Result<T, E = Error> {
  public readonly isSuccess: boolean;
  public readonly isFailure: boolean;
  private readonly value?: T;
  private readonly error?: E;

  private constructor(isSuccess: boolean, value?: T, error?: E) {
    this.isSuccess = isSuccess;
    this.isFailure = !isSuccess;
    this.value = value;
    this.error = error;

    Object.freeze(this);
  }

  public static ok<U, F = Error>(value?: U): Result<U, F> {
    return new Result<U, F>(true, value, undefined);
  }

  public static fail<U, F = Error>(error: F): Result<U, F> {
    return new Result<U, F>(false, undefined, error);
  }

  public getValue(): T {
    if (!this.isSuccess) {
      throw new Error('Cannot get value from a failed Result. Check isSuccess first.');
    }
    return this.value as T;
  }

  public getError(): E {
    if (!this.isFailure) {
      throw new Error('Cannot get error from a successful Result. Check isFailure first.');
    }
    return this.error as E;
  }
}
