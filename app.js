// const amount = 12

// if (amount <10){
//     console.log('same number');
// }
// else{
//     console.log('large number')
// }

// console.log("hey it is my first node code");

// console.log(process);

// setInterval(() => {
//     console.log("hello world");
    
// }, 1000);

require('./nameFunction')
const {name1, name2, name3} = require('./names')
const allItem = require('./list-items')

// getFunc(name1)
// getFunc(name2)
// getFunc(name3)

// console.log(allItem.specifiCourse['course 1']);
// console.log(allItem.allItems[2]);

const path = require('path');
const { log } = require('console');

const getTextPath = path.join('/content', 'subfolder', 'pathtest.txt');

// console.log(getTextPath);
const based = path.basename(getTextPath)
// console.log(based);

console.log( 'my current directory',__dirname);
console.log('my file name ', __filename);

