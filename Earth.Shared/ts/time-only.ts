import { BaseTimeOnly } from "./base/base-time-only.g";

export class TimeOnly extends BaseTimeOnly {
    static now(): TimeOnly {
        return new TimeOnly(BaseTimeOnly.serializedNow());
    }

    static strictParse(serialized: string): TimeOnly {
        const builder = (serialized: string) => {
            return new TimeOnly(serialized);
        };
        return BaseTimeOnly.strictParseImpl(serialized, builder);
    }
}
