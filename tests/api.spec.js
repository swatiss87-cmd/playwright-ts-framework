import {test, expect} from '@playwright/test';

const API ='https://restful-booker.herokuapp.com';

test.use( {extraHTTPHeaders : { Accept : 'application/json'},
           storageState :{cookies : [], origins : []},
           });

 const newBooking = {firstname : 'Swati', 
                     lastname:'Tester' , 
                     totalprice: 5000, 
                     depositpaid : true,
                     bookingdates : { checkin : '2026-12-20' , checkout : '2026-12-22'},
                     additionalneeds : 'breakfast' };

 async function getToken(request){
     
  const logindetails = { username: process.env.RB_USER, password: process.env.RB_PASSWORD };
  const response = await request.post(API + '/auth', { data: logindetails });
  expect(response.status()).toBe(200);
  const responsebody = await response.json();
  expect(responsebody).toHaveProperty('token');
  return responsebody.token;
  
 }    
 
 async function getId(request){
      const response =  await request.post( API + '/booking', { data : newBooking});
    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log(body);
    expect(body).toHaveProperty('bookingid');
    return body.bookingid;
 }

                
test('A1 get all bookings',{tag : '@api'}, async ({request})=>{
    const response = await request.get(API + '/booking');
     expect(response.status()).toBe(200);
    const bookings =  await response.json() ;
    expect(bookings.length).toBeGreaterThan(0);
    console.log(bookings.slice(0,3));
});

test('A2 Create a booking',{ tag : '@api'}, async({request}) =>{
 const newBooking = {firstname : 'Swati', 
                     lastname:'Tester' , 
                     totalprice: 5000, 
                     depositpaid : true,
                     bookingdates : { checkin : '2026-12-20' , checkout : '2026-12-22'},
                     additionalneeds : 'breakfast' };
   
    const response =  await request.post( API + '/booking', { data : newBooking});
                    
    expect(response.status()).toBe(200);

    const body = await response.json();

    console.log(body);

    expect(body).toHaveProperty('bookingid');
    expect(body.booking.firstname).toBe('Swati');

    const id = await body.bookingid;

    const newResponse = await request.get(API + '/booking/' + id);
    expect(newResponse.status()).toBe(200);
    const bookingdetails = await newResponse.json();
    console.log(bookingdetails);
    expect(bookingdetails.lastname).toBe("Tester");

});

test('A3 get a token and update a booking', { tag: '@api' }, async ({ request }) => {

 const newBooking = {firstname : 'Swati', 
                     lastname:'Tester' , 
                     totalprice: 5000, 
                     depositpaid : true,
                     bookingdates : { checkin : '2026-12-20' , checkout : '2026-12-22'},
                     additionalneeds : 'breakfast' };
 
  const token = await test.step('get token', async () => {    
  const logindetails = { username: process.env.RB_USER, password: process.env.RB_PASSWORD };
  const response = await request.post(API + '/auth', { data: logindetails });
  expect(response.status()).toBe(200);
  const responsebody = await response.json();
  expect(responsebody).toHaveProperty('token');
  return responsebody.token;  
   });                

  const id = await test.step('create booking', async () => {  
    const response =  await request.post( API + '/booking', { data : newBooking});
    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log(body);
    expect(body).toHaveProperty('bookingid');
    return body.bookingid;
  });

  await test.step('update booking', async () => {
    // the PUT from the lesson, then check status 200 and firstname 'Changed'

    const update = await request.put(API + '/booking/' + id , { 
        headers : { cookie : 'token=' + token },
        data : { ...newBooking, firstname : 'Changed' },
     });

     expect(update.status()).toBe(200);
     const updated = await update.json();
     console.log(updated);
     expect(updated.firstname).toBe('Changed');
  });
});

test('delete then prove it gone', {tag : '@api'}, async({request})=>{

    const token = await test.step('get token', async()=> getToken(request));
    const id = await test.step('get booking id', ()=> getId(request));

    await test.step('delete booking', async() =>{
    const removed =  await request.delete(API +'/booking/' + id, {headers : {cookie : 'token='+ token}} );
    expect(removed.status()).toBe(201);
    const response = await request.get(API + '/booking/' + id);
    expect(response.status()).toBe(404);
    })

    })

test('id doesnot exist', { tag : '@api'}, async({request})=>{
const wrongId = '999999999';
  const getdata = await request.get(API + '/booking/' + wrongId);
  expect(getdata.status()).toBe(404);
  
 })

 test('put without a token', { tag : '@api'}, async({request})=>{
    const token = await test.step('get the token', ()=> getToken(request));
    const id = await test.step('get booking id', ()=> getId(request));

    const erroredPut = await request.put(API + '/booking/' + id,
                                        { //headers : { cookie : 'token = ' + token },
                                        data : {...newBooking,firstname : 'champa'} })
    
     expect(erroredPut.status()).toBe(403);   
 });

 test('wrong password in PUT', { tag : '@api'}, async({request})=>{
    const response = await request.post(API + '/auth', {data: { username: process.env.RB_USER, password: '555555'}});
    expect(response.status()).toBe(200);
    const respBody = await  response.json();
    console.log(respBody);
    expect(respBody).not.toHaveProperty('token');
    console.log(respBody.reason);
 })