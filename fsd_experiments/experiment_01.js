/**
 * Experiment 1:
 * 1. Create a custom EventEmitter that triggers "greet" or "exit"
 * 2. Simulate DOM-like event handling in Node.js using events
 * 3. Visualize the event loop using setTimeout, setImmediate, and process.nextTick
 */

const EventEmitter = require('events');

// --- Part 1: Custom EventEmitter ("greet" and "exit") ---
console.log('=== Part 1: Custom EventEmitter ===');
class CustomEmitter extends EventEmitter {}
const emitter = new CustomEmitter();

emitter.on('greet', (name) => {
  console.log(`Hello, ${name}! Welcome to Node.js Event-Driven Programming.`);
});

emitter.on('exit', (code = 0) => {
  console.log(`Exiting application gracefully with code: ${code}`);
});

emitter.emit('greet', 'Nishant');
emitter.emit('greet', 'Student');
emitter.emit('exit', 0);

// --- Part 2: DOM-like Event Handling Simulation ---
console.log('\n=== Part 2: DOM-like Event Handling ===');
class DOMElement extends EventEmitter {
  constructor(tagName, id) {
    super();
    this.tagName = tagName;
    this.id = id;
  }

  addEventListener(eventName, handler) {
    this.on(eventName, handler);
  }

  dispatchEvent(eventName, detail = {}) {
    this.emit(eventName, {
      type: eventName,
      target: { tagName: this.tagName, id: this.id },
      detail,
      timestamp: new Date().toISOString()
    });
  }
}

const submitBtn = new DOMElement('button', 'submit-btn');
const emailInput = new DOMElement('input', 'email-input');

emailInput.addEventListener('change', (e) => {
  console.log(`[${e.type}] #${e.target.id} value changed to: "${e.detail.value}"`);
});

submitBtn.addEventListener('click', (e) => {
  console.log(`[${e.type}] #${e.target.id} clicked at ${e.timestamp}`);
});

emailInput.dispatchEvent('change', { value: 'student@example.com' });
submitBtn.dispatchEvent('click');

// --- Part 3: Event Loop Visualization ---
console.log('\n=== Part 3: Event Loop Visualization ===');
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
