import { IMapRecord } from "../../../../../../../Earth.Shared/ts/interfaces/map-record.g";
import * as ContractData from "../../../../../../../Earth.Ocean.Contract/ts/data/definitions.g";
import * as InternalData from "../../../../../data/definitions.g";

export class BaseHurricaneCoordinatePutMapper implements IMapRecord<ContractData.HurricaneCoordinatePut, InternalData.HurricaneCoordinatePut> {
    mapRecord(from: ContractData.HurricaneCoordinatePut): InternalData.HurricaneCoordinatePut;
    mapRecord(from: ContractData.HurricaneCoordinatePut | null | undefined): InternalData.HurricaneCoordinatePut | null;
    mapRecord(from: ContractData.HurricaneCoordinatePut | null | undefined): InternalData.HurricaneCoordinatePut | null {
        return from ?? null;
    }
}
