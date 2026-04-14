//No need to import it 

console.log(process.argv);
/*OUTPUT:
node processDemo.js import -s
[
    '/usr/bin/node',
    '/home/diego/code/courses/nodeJSCC/processDemo.js',
    'import',
    '-s'
]
*/

//process.env
console.log(process.env.LOGNAME);

// pid
console.log(process.pid);

//cwd

console.log(process.cwd())
/*OUTPUT:
/home/diego/code/courses/nodeJSCC
*/

//title
console.log(process.title);


// memoryUsage
console.log(process.memoryUsage())

// update()
console.log(process.uptime())

//
process.on('exit', (code) => {
    console.log(`About to exit: ${code}`)
})



//exit
process.exit(0);

console.log('Hello world!') //This is not logged due to the exit 


