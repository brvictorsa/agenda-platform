export abstract class ValueObject<T> {
  protected constructor(protected readonly props: Readonly<T>) {}

  equals(other?: ValueObject<T>): boolean {
    if (!other) return false;
    return JSON.stringify(this.props) === JSON.stringify(other.props);
  }
}
