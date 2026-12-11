"use strict";
const results1 = [{ name: 'login', status: 'passed' },
    { name: 'cart', status: 'failed' },
    { name: 'checkout', status: 'passed' }];
function printresult(user) {
    console.log(user.name, user.status);
}
results1.forEach(printresult);
