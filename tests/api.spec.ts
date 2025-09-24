import{test,request,expect} from '@playwright/test'

test('api login', async ({request})=>{

    const resp1= await request.get('https://restful-booker.herokuapp.com/booking')
    console.log(await resp1.json())

    
    
    
    })
    