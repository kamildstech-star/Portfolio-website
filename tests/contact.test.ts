import {strict as assert} from 'node:assert';
import {test} from 'node:test';
import {handleContact} from '../lib/contact';
const valid={name:'Ada',email:'ada@example.com',message:'I would like to talk about a project.',website:''};
const request=(body:unknown)=>new Request('https://example.test/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
test('valid data returns unavailable without credentials',async()=>assert.equal((await handleContact(request(valid))).status,503));
test('invalid data returns actionable field errors',async()=>{
 const response=await handleContact(request({...valid,email:'oops',message:'Hi'}),async()=>{throw new Error('should not send');});
 assert.equal(response.status,400);const body=await response.json();
 assert.equal(body.status,'validation');assert.ok(body.fields.email[0]);assert.ok(body.fields.message[0]);
});
test('honeypot blocks delivery',async()=>{
 let called=false;const response=await handleContact(request({...valid,website:'robot'}),async()=>{called=true;return true;});
 assert.equal(response.status,400);assert.equal(called,false);
});
test('accepted provider returns 202 and receives only validated fields',async()=>{
 const response=await handleContact(request({...valid,name:'  Ada  '}),async fields=>{
  assert.deepEqual(fields,{name:'Ada',email:valid.email,message:valid.message});return true;
 });assert.equal(response.status,202);assert.equal((await response.json()).status,'accepted');
});
test('provider rejection or exception never returns success',async()=>{
 assert.equal((await handleContact(request(valid),async()=>false)).status,502);
 assert.equal((await handleContact(request(valid),async()=>{throw new Error('mock timeout');})).status,502);
});
test('malformed JSON and non-JSON are rejected',async()=>{
 assert.equal((await handleContact(new Request('https://example.test',{method:'POST',headers:{'content-type':'application/json'},body:'{'}))).status,400);
 assert.equal((await handleContact(new Request('https://example.test',{method:'POST',body:'test'}))).status,415);
});
test('oversized bodies are rejected before provider call',async()=>assert.equal((await handleContact(request({...valid,message:'x'.repeat(18000)}))).status,413));
