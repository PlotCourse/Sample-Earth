export interface IMapRecord<TFrom, TTo> {
    mapRecord(from: TFrom): TTo;
    mapRecord(from: TFrom | null | undefined): TTo | null;
}
