console.log("\n--- 2. setTimeout (Macrotask) ---");

console.log("Start");

setTimeout(() => {
  console.log("Timeout");
}, 0);

console.log("End");