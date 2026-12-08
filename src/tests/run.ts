import test from "node:test";
import { registerTests } from "./registerTests.js";

test("package tests", (context) => registerTests(context));
