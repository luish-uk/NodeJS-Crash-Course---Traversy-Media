// import fs from 'fs';

/*
This is a demonstartion of how you read and write to files

*/

// //readFile() - callback 
// fs.readFile('./test.txt', 'utf8', (err, data) => { //3rd param is callback 
//     if (err) throw err;
//     console.log(data)
// }); //Reads a file 
//readFile() - promise vers .then()
//To use these ones below, import it from the promised based api:
import fs from 'fs/promises';
// fs.readFile('./test.txt', 'utf8')
//     .then((data) => console.log(data))
//     .catch((err) => console.log(err));

// readFile() - async await
const readFile = async () => {
    try {
        const data = await fs.readFile('./test.txt', 'utf8');
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

//writeFile()
const writeFile = async () => {
    try {
        await fs.writeFile('./test.txt', 'Hello, I am writing to this file!');
        console.log('File written to...');
    } catch (error) {
        console.log(error);
    }
};

//appendFile()
const appendFile = async () => {
    try {
        await fs.appendFile('./test.txt', '\nThis is appended text');
        console.log('File appended to...');
    } catch (error) {
        console.log(error);
    }
};

writeFile();
appendFile();
readFile();

