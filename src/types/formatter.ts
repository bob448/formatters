/**
 * Transforms a value into a string depending on the implementation.
 * @see format() This function allows you to combine all of the `Formatter`'s outputs, making the final result.
 */
export interface Formatter {
    /**
     * Formats any value into a string depending on the implementation.
     * @param value the value to format
     */
    transform(value: any): string;

    /**
     * This is what represents the result of `transform`. Is used in `outer()`.
     */
    get outerToken(): string;
    /**
     * returns a string which contains 'outerToken' which will be replaced
     * by what `transform()` returns. This is used in the `format` function.
     */
    get outer(): string | undefined;
    /**
     * This is what is prepended to the result of `transform()`.
     */
    get prefix(): string | undefined;
    /**
     * This is what is appended to the result of `transform()`.
     */
    get suffix(): string | undefined;
}

/**
 * Configures `PrettyFormatter` indentation.
 */
export interface IndentOptions {
    /**
     * Whether or not indentation is enabled
     */
    enabled: boolean;
    /**
     * The symbols (tabs, spaces, etc.) to use to indent the output.
     */
    symbols: string;
}

/**
 * The default indent options use 4 spaces.
 */
export const defaultIndentOptions: IndentOptions = {
    enabled: true,
    symbols: "    ",
};

/**
 * A formatter that supports indentation.
 */
export interface PrettyFormatter extends Formatter {
    /**
     * Configures the indentation of the `PrettyFormatter`.
     */
    indentOptions: IndentOptions;
}
