import path from 'path';
import url from 'url';

const filePath = './dir1/dir2/text.txt';

//basename()
console.log(path.basename(filePath));
/* OUTPUT:
text.txt
*/
// dirname()
console.log(path.dirname(filePath));
/* OUTPUT:
./dir1/dir2
*/

// extname()
console.log(path.extname(filePath));
/* OUTPUT:
.txt
*/


// parse()
console.log(path.parse(filePath));
/* OUTPUT
{
    root: '',
    dir: './dir1/dir2',
    base: 'text.txt',
    ext: '.txt',
    name: 'text'
}
*/

const __filename__  = url.fileURLToPath(import.meta.url);
console.log(__filename__)
/* OUTPUT
/home/diego/code/courses/nodeJSCC/pathDemo.js
*/


const __dirname__ = path.dirname(__filename__);
console.log(__dirname__);
/* OUTPUT
/home/diego/code/courses/nodeJSCC
*/



//join ()
//On different os' you have different delimeters so example:
// windows: users\brad\documents
// linux: users/brad/documents
// So join gets the arguments passed in and corrects the delimeters for you

const filePath2 = path.join(__dirname__, 'dir1', 'dir2', 'test.txt');
console.log(filePath2);
/* OUTPUT:
/home/diego/code/courses/nodeJSCC/dir1/dir2/test.txt
*/

//resolve()
const filePath3 = path.resolve(__dirname__, 'dir1', 'dir2', 'test.txt');
console.log(filePath3);
/* OUTPUT: (returns the same thing)
/home/diego/code/courses/nodeJSCC/dir1/dir2/test.txt
*/