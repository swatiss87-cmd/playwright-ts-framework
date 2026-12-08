console.log('Hello Swati')

function add(a, b)
 { 
    return a + b;
 }

console.log(add(4,6));

const multiply = (a,b) => a*b;

console.log(multiply(3,5));

//madam -- reverse a string using for loop
function reverseloop(s){ 
let out=''
    for(let i=s.length-1; i>=0; i--){
     out=out+s[i];
    }
return out;
}

console.log(reverseloop("swati"));

//reverse a string using async function
 const stg = input => input.split('').reverse().join('');
 console.log(stg('Honey'));

 //check a palindrome

 function isPalindrome(s){
  let  inpuString = s.toLowerCase();
 const reverse_s =  inpuString.split('').reverse('').join('');
 if(inpuString===reverse_s)
 {
    console.log(s+" is palindrome");
 }
 else 
 {
    console.log(s + " is not a plaindrome");
 }
 }

 isPalindrome("honey");

 //Character count: 'banana' gives { b: 1, a: 3, n: 2 }.

 function charcount(s){
 const counts ={};
 for (const ch of s)
{
    counts[ch]= (counts[ch] || 0) + 1 ;

}
return counts;
}

 console.log(charcount("banana"));


 //Remove duplicates from an array

const numbers = [4,1,77,4,31,31,77,5]
 
const uniquenumbers = [...new Set(numbers)]

console.log("set if unique numbers is : " +uniquenumbers)

//Remove duplicates from an array using filter and chaining

const inputArray = [4,1,77,4,31,31,77,5]

const result = [];
for(let n=0; n<inputArray.length; n++ ){
   if(!result.includes(inputArray[n]))
   {
      result.push(inputArray[n])
      
   }
  
}
console.log(result)

// const newArray = inputArray.filter((item,index)=> {return inputArray.indexOf(item)===index})

// console.log(newArray)

// //Remove duplicates from an array of strings using filter and chaining 

// const colors = ["pink", "purple","yellow","pink","red","yellow","red"]

// const newColrs = colors.filter((item,index)=>{return colors.indexOf(item)===index})

// console.log("new string of colors without duplicates is : " + (newColrs))

// // sort number array in ascending order

// num = [10, 45, 32, 45, 8]

// const newNumArray = num.sort((n1,n2) => n1-n2)

// console.log("ascending order array : " +newNumArray)

// const desc_array = newNumArray.reverse()

// console.log("descending order array : " +desc_array)
//  // sort number array in descending order

// const newNumArray1 = num.sort((n1,n2) => n2-n1)
// console.log(newNumArray1)

// //find second larget numver in an array

function secondLargestNum(arr){

   const uniqueArr = [...new Set(arr)]
   console.log(uniqueArr)

   if(uniqueArr.length <2)
   {
      return null
   }
   else 
   {
      descSort = uniqueArr.sort((n1,n2)=>n2-n1)

   }
  return descSort[1]

}

console.log(secondLargestNum([10, 45, 32, 45, 98,99]))

// //count vowels in a string

// function countVowels(strg){

//    const vowelstr = strg.split('').filter(ch=>'aeiouAEIOU'.includes(ch));

//    console.log(vowelstr.length)

// }

// countVowels("Playwright Automation is good")

// E6

const results = [
  { name: 'login',    status: 'passed' },
  { name: 'cart',     status: 'failed' },
  { name: 'checkout', status: 'passed' }
];
const total = results.length;
const passed = results.filter( r => r.status==='passed')
const pass_rate = passed.length /total *100
console.log("pass_rate : " + pass_rate.toFixed(2)) 

const failed_item = results.filter(r =>r.status==='failed').map(r => r.name)
console.log("Failed Tests : " +failed_item)

const rawUsernames = ['  Swati_QA ', 'ADMIN_User', '  testUser01  '];

// Expected output: ['swati_qa', 'admin_user', 'testuser01']

console.log(rawUsernames.map(r=>r.trim().toLowerCase()))

//Find Broken or Slow API Responses
//Scenario: Given a list of API response logs, extract only the requests that failed (status >= 400) or took longer than 1000 ms.

const apiLogs = [
  { endpoint: '/login', status: 200, timeMs: 320 },
  { endpoint: '/profile', status: 500, timeMs: 450 },
  { endpoint: '/search', status: 200, timeMs: 1450 },
  { endpoint: '/logout', status: 401, timeMs: 120 }
];

const failedApiLogs = apiLogs.filter(r => r.status>=400 || r.timeMs>1000)

console.log(failedApiLogs)

//filter() + .map() Chaining — Extract Active Admin Emails
//Scenario: From a list of user objects, get an array containing only the email addresses
//  of users who are both active: true and have role: 'admin'.

const users = [
  { name: 'Aarav', email: 'aarav@test.com', role: 'admin', active: true },
  { name: 'Meera', email: 'meera@test.com', role: 'user', active: true },
  { name: 'Rohan', email: 'rohan@test.com', role: 'admin', active: false },
  { name: 'Priya', email: 'priya@test.com', role: 'admin', active: true }
];

const newUers = users.filter(r => r.role === 'admin' && r.active === true).map(r => r.email)

console.log(newUers)

//Calculate Final Cart Prices (With Tax)
// Scenario: You are validating an e-commerce checkout table. 
// Transform this list of products into a new array of strings 
// showing "Item: $finalPrice" after adding 10% tax (price * 1.10), rounded to 2 decimal places.

const cart = [
  { item: 'Laptop Stand', price: 40 },
  { item: 'USB-C Hub', price: 25 },
  { item: 'Wireless Mouse', price: 30 }
];
 newCart = cart.map(r => `${r.item}:${(r.price*1.1).toFixed(2)}`)
console.log(newCart);