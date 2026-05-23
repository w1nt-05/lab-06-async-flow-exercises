console.log("\n--- 3. Promises (Microtask) ---");

console.log("Start");

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");