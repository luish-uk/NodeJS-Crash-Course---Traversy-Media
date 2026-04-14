import crypto from 'crypto';

//createHash()

// const hash = crypto.createHash('sha256');

// hash.update('password');
// console.log(hash.digest('hex'));
// /*OUTPUT:
// 5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8
// */

// crypto.randomBytes(16, (err, buf) => {
//     if (err) throw err;
//     console.log(buf.toString('hex'));
//     /*OUTPUT:
//     e7dd5749a01a8e426c8b455849d3e666
//     */
// });


//Creating cypher text 
// createCipheriv & createDecipheriv
const algorithm = 'aes-256-cbc'; 
const key = crypto.randomBytes(32); //Random string
const iv = crypto.randomBytes(16); //Random string

//To encrypt 
const cipher = crypto.createCipheriv(algorithm, key, iv);
let encrypted = cipher.update('Hello, this is a secret message', 'utf8', 'hex'); //Pass in whatever you want to encrypt
encrypted += cipher.final('hex'); //To encrypt it 
console.log(encrypted);
/*OUTPUT:
df2d92354d46786afe82a832358fa2068ecf6f0876983ced6525b553fe5c929b
*/

//To decrypt 
const decipher = crypto.createDecipheriv(algorithm, key, iv);
let decrypted = decipher.update(encrypted, 'hex', 'utf8');
decrypted += decipher.final('utf8');
console.log(decrypted);
/*OUTPUT:
Hello, this is a secret message
*/




