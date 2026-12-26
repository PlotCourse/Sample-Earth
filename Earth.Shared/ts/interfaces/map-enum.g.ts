export interface IMapEnum<TFrom, TTo> {
    mapEnum(from: TFrom): TTo;
    mapEnum(from: TFrom | null | undefined): TTo | null;
}
