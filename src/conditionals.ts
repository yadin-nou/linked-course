/* Conditionls*/

type IsString<T> = T extends string ? "yes" : "no";

type A = IsString<string>;
type B = IsString<number>;

type ButtonLabel<T> = T extends "delete" ? "Remove" : "Submit";

type btnDelete = ButtonLabel<"delete">;
type btnSave = ButtonLabel<"save">;
