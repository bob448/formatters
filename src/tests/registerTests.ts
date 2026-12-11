import { type TestContext } from "node:test";
import { format } from "../format.js";
import { LuaFormatter } from "../builtin/lua.js";

export function registerTests(context: TestContext) {
    context.test("formatters", (context) => {
        const testObj = {
            str: "hello, world!",
            num: -0.412,
            nestedObj: {
                bool: false,
            },
            arr: [
                "hello",
                {
                    key: "value",
                },
                true,
                0.41323,
                -1,
                2,
            ],
            bool: true,
        };

        context.test("lua formatter", (context) => {
            context.assert.doesNotThrow(() =>
                format(testObj, new LuaFormatter()),
            );
            context.log(
                `lua formatted: ${format(testObj, new LuaFormatter())}`,
            );
        });
    });
}
