const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function demo() {
  console.log('click login');
  wait(1000);              // pretend the page takes 1 second
  console.log('page loaded');
}
demo();
console.log('this prints FIRST - why?');

const items = ['Backpack', 'Bike Light'];
async function addAll() {
  for (const item of items) {
    await wait(500);
    console.log('added ' + item);
  }
  console.log('all added');
}
addAll();

async function safe() {
  try {
    await Promise.reject(new Error('API down'));
  } catch (e) {
    console.log('Caught: ' + e.message);
  }
}
safe();