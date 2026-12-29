// Experiment 1.3: Visualize the Node.js Event Loop
// Order of execution:
// 1. Synchronous code
// 2. process.nextTick() (microtask queue - highest priority)
// 3. Promise microtasks
// 4. Timers phase (setTimeout 0ms) & Check phase (setImmediate)

console.log('1. [Sync] Start');

setTimeout(() => {
  console.log('5. [Timers] setTimeout (0ms)');
}, 0);

setImmediate(() => {
  console.log('6. [Check] setImmediate');
});

Promise.resolve().then(() => {
  console.log('4. [Microtask] Promise.then');
});

process.nextTick(() => {
  console.log('3. [nextTick] process.nextTick');
});

console.log('2. [Sync] End');
