export default class Array<T> {
  private _array: T[];

  public constructor(array: T[]) {
    this._array = array;
  }

  public get array(): T[] {
    return this._array;
  }

  public push(value: T): void {
    const index = this._array.length;

    this._array[index] = value;
  }

  public pop(): T {
    const index = this._array.length - 1;
    const remove = this._array[index];
    this._array.length = this._array.length - 1;
    return remove;
  }

  public size(): number {
    return this._array.length;
  }

  public insert(value: T, index: number): void {
    const subArray = [];
    for (let i: number = index; i < this._array.length; i++) {
      subArray[i - index] = this._array[i];
    }

    this._array[index] = value;

    for (let i: number = index + 1; i <= this._array.length; i++) {
      const element = subArray.shift();
      if (element) {
        this._array[i] = element;
      }
    }
  }
}
