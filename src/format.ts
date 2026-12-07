import type { Formatter } from "./types/formatter.js";

/**
 * Returns the final output of a `Formatter`.
 * @param value Any value to be formatted.
 * @param formatter The `Formatter` that will accept `value`.
 * @returns A string which includes all aspects of the formatter's output (prefix, suffix, outer body, etc.).
 */
export function format(value: any, formatter: Formatter): string {
    let formatted = formatter.transform(value);

    if (formatter.prefix) formatted = formatter.prefix + formatted;
    if (formatter.suffix) formatted = formatted + formatter.suffix;

    if (formatter.outer)
        formatted = formatter.outer.replace(formatter.outerToken, formatted);

    return formatted;
}
