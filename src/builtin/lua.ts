import { type Formatter } from "../types/formatter.js";

/**
 * Implements transforming any value into `lua` compatible code.
 *
 * Does not support types like `function` or `symbol`.
 */
export class LuaFormatter implements Formatter {
    array(arr: unknown[], indent: number = 0): string {
        let buf: string[] = [];

        for (const item in arr) {
            buf.push(this.unknown(item));
        }

        return `{${buf.join(", ")}}`;
    }
    any(value: any): string {
        return new String(value).toString();
    }
    string(value: any): string {
        return `"${value}"`;
    }
    object(obj: any): string {
        if (typeof obj != "object")
            throw new Error("typeof `obj` is not `object`");

        let buf: string[] = [];

        for (const key in obj) {
            const value = obj[key];

            buf.push(`[${this.string(key)}] = ${this.unknown(value)}`);
        }

        return `{${buf.join(", ")}}`;
    }

    unknown(value: unknown): string {
        if (Array.isArray(value)) return this.array(value);

        let output: string;

        switch (typeof value) {
            case "bigint":
            case "number":
            case "boolean":
                output = this.any(value);
            case "object":
                output = this.object(value);
            case "string":
                output = this.string(value);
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
