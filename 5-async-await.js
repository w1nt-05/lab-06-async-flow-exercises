console.log("\n--- 5. Async/Await Flow ---");

async function test() {
  console.log("1");
  await Promise.resolve();
  console.log("2");
}

console.log("3");
test();
console.log("4");