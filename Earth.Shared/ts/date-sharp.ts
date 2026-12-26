import { BaseDateSharp, DateSharpKind } from "./base/base-date-sharp.g";

export { DateSharpKind }

export class DateSharp extends BaseDateSharp {
    static now(kind: DateSharpKind): DateSharp {
        const d = new DateSharp("");
        d.kind = kind;        
        return d;
    }

    static strictParse(serialized: string, ...expectedKind: DateSharpKind[]): DateSharp {
        const builder = (s: string) => {
            return new DateSharp(s);
        };

        return BaseDateSharp.strictParseImpl(serialized, builder, ...expectedKind);
    }
}
