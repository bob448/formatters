import { type Formatter } from "../types/formatter.js";

/**
 * Implements transforming any value into `lua` compatible code.
 *
 * Does not support types like `function` or `symbol`.
 */
export class LuaFormatter implements Formatter {
    array(arr: unknown[], indent: number = 0): string {
        let buf: string[] = [];

        for (const item of arr) {
            buf.push(this.unknown(item));
        }

        return `{${buf.join(", ")}}`;
    }
    any(value: any): string {
        return new String(value).toString();
    }
    string(value: unknown): string {
        return `"${value}"`;
    }
    object(obj: any): string {
        if (typeof obj != "object")
            throw new Error("typeof `obj` is not `object`");

        let buf: string[] = [];

        let key: keyof typeof obj;

        for (key in obj) {
            const value = obj[key];

            buf.push(`[${this.unknown(key)}] = ${this.unknown(value)}`);
        }

        return `{${buf.join(", ")}}`;
    }

    unknown(value: unknown): string {
        if (Array.isArray(value)) return this.array(value);

        let output: string;

        switch (typeof value) {
            case "number":
            case "boolean":
                output = this.any(value);
                break;
            case "string":
            case "bigint":
                output = this.string(value);
                break;
            case "object":
                output = this.object(value);
                break;
            default:
                output = "";
        }

        return output;
    }

    transform(value: any): string {
        return this.unknown(value);
    }
    readonly outerToken = "";
    readonly outer = undefined;
    readonly prefix = "local transformed = ";
    readonly suffix = ";";

    constructor() {}
}
