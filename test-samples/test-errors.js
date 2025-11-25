// Test file: Test error handling

// Test 1: Runtime error
console.log("Before error");
undefinedFunction(); // This will cause an error
console.log("After error"); // This won't run

// Test 2: Syntax error (uncomment to test)
// let x = {
//   missing closing brace

// Test 3: Try-catch
try {
	throw new Error("Test error");
} catch (error) {
	console.log("Caught error:", error.message);
}

