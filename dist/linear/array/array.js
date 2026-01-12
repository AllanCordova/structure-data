"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Array {
    constructor(array) {
        this._array = array;
    }
    get array() {
        return this._array;
    }
    push(value) {
        const index = this._array.length;
        this._array[index] = value;
    }
    pop() {
        const index = this._array.length - 1;
        const remove = this._array[index];
        this._array.length = this._array.length - 1;
        return remove;
    }
    size() {
        return this._array.length;
    }
    insert(value, index) {
        const subArray = [];
        for (let i = index; i < this._array.length; i++) {
            subArray[i - index] = this._array[i];
        }
        this._array[index] = value;
        for (let i = index + 1; i <= this._array.length; i++) {
            const element = subArray.shift();
            if (element) {
                this._array[i] = element;
            }
        }
    }
}
exports.default = Array;
