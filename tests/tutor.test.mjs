import { makeServer } from '../tutor/server.mjs';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { randomBytes } from 'node:crypto';
const accessCode=randomBytes(24).toString('hex');
let seen,failed=false;
const server=makeServer({apiKey:'test-fixture',accessCode,request:async(url,opts)=>{
  assert.equal(url,'https://api.openai.com/v1/responses');
  seen=JSON.parse(opts.body);
  if(failed)return new Response('private error',{status:500});
  return Response.json({status:'completed',output:[{type:'message',content:[
    {type:'output_text',text:'A practice reply.'}]}]});
}});
server.listen(0,'127.0.0.1');
await once(server,'listening');
async function ask(body,key=accessCode){
 return fetch('http://127.0.0.1:'+server.address().port+'/tutor',{method:'POST',
 headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},body:JSON.stringify(body)});
}
try {
 const body={year:1,messages:[{role:'user',content:'Explain dentine'}]};
 assert.equal((await ask(body,'bad')).status,401);
 assert.equal((await ask({...body,year:77})).status,400);
 assert.equal((await ask({...body,messages:[{role:'system',content:'bad'}]})).status,400);
 assert.equal((await ask({...body,photo:'data:'})).status,400);
 const first=await ask(body);
 assert.equal((await first.json()).answer,'A practice reply.');
 assert.equal(seen.store,false);
 assert.equal(seen.input[0].content,'Explain dentine');
 const photo=await ask({...body,photo:'/9j/AA=='});
 assert.equal(photo.status,200);
 assert.equal(seen.input[0].content[1].type,'input_image');
 failed=true;
 assert.equal((await ask(body)).status,502);
 for(let i=0;i<3;i++)await ask(body);
 assert.equal((await ask(body)).status,429);
 console.log('Tutor checks passed using simulated replies, including photo format, authentication and usage limits.');
}finally{server.close()}
