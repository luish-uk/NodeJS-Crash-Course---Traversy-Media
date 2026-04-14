import { EventEmitter } from 'events';

const myEmitter = new EventEmitter();

function greetHandler(name) {
    console.log('Hello ' + name );
}

function goodbyeHandler (name) {
    console.log('Goodbye ' + name );
}

myEmitter.on('greet', greetHandler);
myEmitter.on('goodbye', goodbyeHandler);

myEmitter.emit('greet', 'Luis');
myEmitter.emit('goodbye', 'Luis');

//Error handling 
myEmitter.on('error', (err) => {
    console.log('An error occurred', err);
});

//Simulate error
myEmitter.emit('error', new Error('Something went wrong'));
/*OUTPUT:
Hello Luis
Goodbye Luis
An error occurred Error: Something went wrong
    at file:///home/diego/code/courses/nodeJSCC/eventsDemo.js:25:25
    at ModuleJob.run (node:internal/modules/esm/module_job:263:25)
    at async ModuleLoader.import (node:internal/modules/esm/loader:540:24)
    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:117:5)
*/