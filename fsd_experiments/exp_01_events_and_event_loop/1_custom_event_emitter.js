// Experiment 1.1: Custom EventEmitter that triggers "greet" and "exit"
const EventEmitter = require('events');

class CustomEmitter extends EventEmitter {}
const emitter = new CustomEmitter();

// Register listeners
emitter.on('greet', (name) => {
  console.log(`Hello, ${name}! Welcome to Node.js Event-Driven Programming.`);
});

emitter.on('exit', (code = 0) => {
  console.log(`Exiting application gracefully with code: ${code}`);
});

// Trigger events
emitter.emit('greet', 'Nishant');
emitter.emit('greet', 'Student');
emitter.emit('exit', 0);
