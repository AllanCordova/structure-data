"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const array_1 = __importDefault(require("./array"));
const array = new array_1.default([]);
array.push(5);
array.push(10);
array.insert(22, 1);
array.insert(10, 1);
console.log(array.array);
