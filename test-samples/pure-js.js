// Test file: Pure JavaScript (sẽ chạy trong sandbox)
// Test Run Selection: Chọn đoạn code dưới và chuột phải → "Run Selection"

console.log("Hello from JavaScript Sandbox!");
let x = 10;
let y = 20;
console.log(`Sum: ${x + y}`);

// Test với array operations
let arr = [1, 2, 3, 4, 5];
let doubled = arr.map(x => x * 2);
console.log("Doubled array:", doubled);

// Test với objects
let person = {
	name: "John",
	age: 30,
	city: "New York"
};
console.log("Person:", JSON.stringify(person, null, 2));

