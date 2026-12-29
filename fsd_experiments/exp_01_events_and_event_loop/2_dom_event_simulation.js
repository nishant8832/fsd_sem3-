// Experiment 1.2: Simulate DOM-like event handling in Node.js using events
const EventEmitter = require('events');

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
    const eventObject = {
      type: eventName,
      target: { tagName: this.tagName, id: this.id },
      detail,
      timestamp: new Date().toISOString()
    };
    this.emit(eventName, eventObject);
  }
}

const submitBtn = new DOMElement('button', 'submit-btn');
const emailInput = new DOMElement('input', 'email-input');

// Attach DOM-like listeners
emailInput.addEventListener('change', (e) => {
  console.log(`[${e.type}] #${e.target.id} value changed to: "${e.detail.value}"`);
});

submitBtn.addEventListener('click', (e) => {
  console.log(`[${e.type}] #${e.target.id} clicked at ${e.timestamp}`);
});

// Simulate user interactions
emailInput.dispatchEvent('change', { value: 'student@example.com' });
submitBtn.dispatchEvent('click');
