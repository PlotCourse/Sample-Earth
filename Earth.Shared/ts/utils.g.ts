import { utilsImpl } from "./utils-impl";
import { ReadOnlyDictionary } from "./interfaces/read-only-dictionary.g";

export function mapUint8ArrayFromBase64(source: string): Uint8Array {
    return utilsImpl.mapUint8ArrayFromBase64(source);
}

export function mapBase64FromUint8Array(source: Uint8Array): string {
    return utilsImpl.mapBase64FromUint8Array(source);
}

// Each of the next four has two signatures so that a value that cannot be null maps to one that cannot be null,
// while a value that might be null (or undefined) maps to one that might be null.
export function toIndexSignature<TKey extends string | number, TValue>(
    from: ReadOnlyDictionary<TKey, TValue>): { [key: string | number]: TValue };
export function toIndexSignature<TKey extends string | number, TValue>(
    from: ReadOnlyDictionary<TKey, TValue> | null | undefined): { [key: string | number]: TValue } | null;
export function toIndexSignature<TKey extends string | number, TValue>(
    from: ReadOnlyDictionary<TKey, TValue> | null | undefined): { [key: string | number]: TValue } | null {

    return utilsImpl.toIndexSignature(from);
}

export function toIndexSignatureWithMap<TKey extends string | number, TFromValue, TToValue>(
    from: ReadOnlyDictionary<TKey, TFromValue>,
    mapper: (val: TFromValue) => TToValue): { [key: string | number]: TToValue };
export function toIndexSignatureWithMap<TKey extends string | number, TFromValue, TToValue>(
    from: ReadOnlyDictionary<TKey, TFromValue> | null | undefined,
    mapper: (val: TFromValue) => TToValue): { [key: string | number]: TToValue } | null;
export function toIndexSignatureWithMap<TKey extends string | number, TFromValue, TToValue>(
    from: ReadOnlyDictionary<TKey, TFromValue> | null | undefined,
    mapper: (val: TFromValue) => TToValue): { [key: string | number]: TToValue } | null {

    return utilsImpl.toIndexSignatureWithMap(from, mapper);
}

export function toReadOnlyDictionary<TKey extends string | number, TValue>(
    from: { [key: string | number]: TValue }): ReadOnlyDictionary<TKey, TValue>;
export function toReadOnlyDictionary<TKey extends string | number, TValue>(
    from: { [key: string | number]: TValue } | null | undefined): ReadOnlyDictionary<TKey, TValue> | null;
export function toReadOnlyDictionary<TKey extends string | number, TValue>(
    from: { [key: string | number]: TValue } | null | undefined): ReadOnlyDictionary<TKey, TValue> | null {

    return utilsImpl.toReadOnlyDictionary(from);
}

export function toReadOnlyDictionaryWithMap<TKey extends string | number, TFromValue, TToValue>(
    from: { [key: string | number]: TFromValue },
    mapper: (val: TFromValue) => TToValue): ReadOnlyDictionary<TKey, TToValue>;
export function toReadOnlyDictionaryWithMap<TKey extends string | number, TFromValue, TToValue>(
    from: { [key: string | number]: TFromValue } | null | undefined,
    mapper: (val: TFromValue) => TToValue): ReadOnlyDictionary<TKey, TToValue> | null;
export function toReadOnlyDictionaryWithMap<TKey extends string | number, TFromValue, TToValue>(
    from: { [key: string | number]: TFromValue } | null | undefined,
    mapper: (val: TFromValue) => TToValue): ReadOnlyDictionary<TKey, TToValue> | null {

    return utilsImpl.toReadOnlyDictionaryWithMap(from, mapper);
}

export function keysOf<TValue>(indexSignature: { [key: string | number]: TValue }, keyType: string): string[] | number[] {
    return utilsImpl.keysOf(indexSignature, keyType);
}

export function stringKeysOf<TValue>(indexSignature: { [key: string]: TValue }): string[] {
    return utilsImpl.stringKeysOf(indexSignature);
}

export function numberKeysOf<TValue>(indexSignature: { [key: number]: TValue }): number[] {
    return utilsImpl.numberKeysOf(indexSignature);
}
