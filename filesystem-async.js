console.log('Start');

const {readFile, writeFile} = require('fs');

readFile('./content/first.txt', 'utf8', (error, result)=>{
    if(error){
        console.log(error);
        return
    }
    const first = result
    writeFile('./content/write-async.txt', `Here is the outcome: ${first}`,(error, result)=>{
        if(error){
            console.log(error);
            return
        }
        console.log('done with this task.');
   
    })
})
console.log('Starting the next task.');
