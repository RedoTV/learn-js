"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Simple function to test
function add(a, b) {
    return a + b;
}
// Tests
console.log("Running tests...");
console.assert(add(1, 2) === 3, "Test 1 Failed: add(1, 2) should equal 3");
console.assert(add(-1, 1) === 0, "Test 2 Failed: add(-1, 1) should equal 0");
console.assert(add(0, 0) === 0, "Test 3 Failed: add(0, 0) should equal 0");
console.assert(add(2.5, 3.5) === 6, "Test 4 Failed: add(2.5, 3.5) should equal 6");
console.log("All tests passed!");
//# sourceMappingURL=test.js.map

add(1, 2) === 3