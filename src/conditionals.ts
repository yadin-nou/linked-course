/* Conditionls*/

type IsString<T> = T extends string ? "yes" : "no";

type A = IsString<string>;
type B = IsString<number>;

type ButtonLabel<T> = T extends "delete" ? "Remove" : "Submit";

type btnDelete = ButtonLabel<"delete">;
type btnSave = ButtonLabel<"save">;

type IsArray<T> = T extends any[] ? "Yes" : "No";
type C = IsArray<string[]>;
type D = IsArray<number>;

type ElementType<T> = T extends (infer U)[] ? U : T;
type E = ElementType<string[]>;
type F = ElementType<number[]>;
type G = ElementType<boolean>;

// Read it as: "if T is an array of something, call that something U and return U. Otherwise, return T unchanged."
// ElementType<string[]>: string[] matches (infer U)[], so U is captured as string, and the result is string.
// ElementType<number[]>: the same match gives U = number, so the result is number.
// ElementType<boolean>: boolean isn't an array, so the check fails and you get the else branch, T, which is boolean.

/*unwrap array */

type UnpackArray<T> = T extends (infer U)[] ? U : T;
type AA = UnpackArray<string[]>;
type BB = UnpackArray<number>;

//type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;
type UnwrapPromise<T> = T extends infer U ? U : T;
type CC = UnwrapPromise<Promise<string>>;
type DD = UnwrapPromise<boolean>;

type GetReturn<T> = T extends (...args: any[]) => infer R ? R : never;
type EE = GetReturn<() => number>;
type FF = GetReturn<(x: string) => void>;
