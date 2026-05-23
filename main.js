require("./1-synchronous.js");

setTimeout(() => require("./2-timeout.js"), 50);
setTimeout(() => require("./3-promises.js"), 100);
setTimeout(() => require("./4-comparison.js"), 150);
setTimeout(() => require("./5-async-await.js"), 200);
setTimeout(() => require("./6-challenge.js"), 250);