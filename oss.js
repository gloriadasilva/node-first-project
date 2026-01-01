const os = require('os')

const user = os.userInfo()
// console.log(user);
// console.log(`The system uptime in seconds ${os.uptime()} seconds`);


const osinfo = {
    name: os.type(),
    release: os.release(),
    totalMem: os.totalmem(),
    freeMem: os.freemem()
}

console.log(osinfo);
