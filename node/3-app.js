// CommonJS, every file is module (by default)
// Modules - Encapsulated code (only share minimum)
const {john, peter}= require('./3-names');
const { sayHi } = require('./3-utils');
const data = require('./3-alternate');

sayHi("Susan");
sayHi(john);
sayHi(peter);

console.log(data.singlePerson);

require('./3-file');