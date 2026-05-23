// a class
const EventEmitter = require('events');

// instance of events class
const customEmitter = new EventEmitter();

customEmitter.on('response', (name, age)=>{
    console.log(`data recieved, name: ${name}, age: ${age}`);
})

customEmitter.on('response', ()=>{
    console.log(`some other logic here`);
})

customEmitter.emit('response', 'john', 34);

// doesn't make sense to keep on listening when the event has already been emitted
customEmitter.on('response', ()=>{
    console.log(`data after emit`);
})