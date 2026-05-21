// API = Application Programming Interface
// It acts as a bridge between Front End and Back End

// Data is usually sent in JSON format
// JSON = JavaScript Object Notation
// Data is stored as key-value pairs

// Request = Sent by client
// Response = Received from server

// HTTP Methods:
// GET    -> Fetch data
// POST   -> Create new data
// PUT    -> Full update / full replacement
// PATCH  -> Partial update / small correction
// DELETE -> Remove data

// Common Status Codes:
//
// | Status Code | Meaning               | Example                                |
// |------------|----------------------|----------------------------------------|
// | 200        | OK                   | Request successful                     |
// | 201        | Created              | New user created successfully          |
// | 204        | No Content           | Delete successful, no response body    |
// | 400        | Bad Request          | Invalid input / missing required field |
// | 401        | Unauthorized         | Invalid login / missing token          |
// | 403        | Forbidden            | No permission to access resource       |
// | 404        | Not Found            | Wrong API endpoint / data not found    |
// | 405        | Method Not Allowed   | Wrong HTTP method used                 |
// | 409        | Conflict             | Duplicate email / duplicate record     |
// | 500        | Internal Server Error| Server-side issue / backend crash      |
// | 503        | Service Unavailable  | Server down / maintenance mode         |

import { test, expect } from '@playwright/test';

test('API Testing - GET Request', async ({ request }) => {
    // request is the fixture provided by Playwright for API testing

    const response = await request.get(
        'https://jsonplaceholder.typicode.com/users'
    );

    // Validate status is successful
    expect(response.ok()).toBeTruthy() //if repose is from 200 to 219 then the response will be true (OK)

    // Convert response to JSON
    const body = await response.json()
    console.log(body);

    // Validate response contains data verify respose is not empty this is not mandatory
    expect(body.length).toBeGreaterThan(0)
})
test('API Testing - POSt Request', async ({ request }) => {
    const response = await request.post(
        'https://jsonplaceholder.typicode.com/users',{data:{
            name:'Anupama',
            email:'test@gmail.com'
        }
    } )

    expect(response.status()).toBe(201) 
    const responsebody = await response.json()
    console.log(responsebody);
    expect(responsebody.name).toBe('Anupama')
})
test('API Testing - PATCH Request', async ({ request }) => {
    const Pastchresponse = await request.patch(
        'https://jsonplaceholder.typicode.com/users/11',{data:{
            name:'Anupama Shaji',
        }
    } )

    expect(Pastchresponse.status()).toBe(200) 
    
})
test('API Testing - PUT Request', async ({ request }) => {
    const putresponse = await request.put(
        'https://jsonplaceholder.typicode.com/users/10',{data:{
            "id": 10,
  "name": "Clementina DuBuque",
  "username": "Moriah.Stanton",
  "email": "Rey.Padberg@karina.biz",
  "address": {
    "street": "Kattie Turnpike",
    "suite": "Suite 198",
    "city": "Lebsackbury",
    "zipcode": "31428-2261",
    "geo": {
      "lat": "-38.2386",
      "lng": "57.2232"
    }
  },
   phone: "9876543210",
                website: "anupama.com",
                company: {
                    name: "QA Solutions",
                    catchPhrase: "Testing with Quality",
                    bs: "end-to-end automation"
  }
        }
    } )

    expect(putresponse.status()).toBe(200) 
    
})
test.only('API Testing - DELETE Request', async ({ request }) => {
    const deleteRresponse = await request.delete(
        'https://jsonplaceholder.typicode.com/users/10',{
        }
    )

    expect(deleteRresponse.status()).toBe(200) 
    
})