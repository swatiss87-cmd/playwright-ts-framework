interface User {
name: string;
status : 'passed' | 'failed' | 'skipped' ;
}

const results1: User[]= [{ name: 'login', status: 'passed' }, 
    { name: 'cart', status: 'failed' },
    { name: 'checkout', status: 'passed' }]

function printresult(user : User)
{
    console.log(user.name , user.status)
}

results1.forEach(printresult);