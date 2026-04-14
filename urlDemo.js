import url from "url";

const urlString = "https://www.google.com/search?q=hello+world";

//URL object
const urlObj = new URL(urlString);

console.log(urlObj);
/*OUTPUT:
URL {
    href: 'https://www.google.com/search?q=hello+world',
    origin: 'https://www.google.com',
    protocol: 'https:',
    username: '',
    password: '',
    host: 'www.google.com',
    hostname: 'www.google.com',
    port: '',
    pathname: '/search',
    search: '?q=hello+world',
    searchParams: URLSearchParams { 'q' => 'hello world' },
    hash: ''
}
*/

//format()
console.log(url.format(urlObj));
/*OUTPUT:
https://www.google.com/search?q=hello+world
*/


//import.meta.url - provides meta data about the url module, for this lets do the file url
console.log(import.meta.url);
/*OUTPUT:
file:///home/diego/code/courses/nodeJSCC/urlDemo.js
*/

//fileURLToPath()
console.log(url.fileURLToPath(import.meta.url));
/*OUTPUT:
/home/diego/code/courses/nodeJSCC/urlDemo.js
*/

console.log(urlObj.search);
/*OUTPUT:
?q=hello+world
*/

const params = new URLSearchParams(urlObj.search);

console.log(params);
/*OUTPUT:
URLSearchParams { 'q' => 'hello world' }
*/

console.log(params.get('q'));
/*OUTPUT:
hello world
*/

params.append('limit', '5');
console.log(params);
/*OUTPUT:
URLSearchParams { 'q' => 'hello world', 'limit' => '5' }
*/
params.delete('limit');
console.log(params);
/*OUTPUT:
URLSearchParams { 'q' => 'hello world' }
*/