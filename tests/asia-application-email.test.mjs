import test from 'node:test';
import assert from 'node:assert/strict';
import {validAsiaApplicationEmail} from '../src/components/asiaApplicationValidation.js';

test('accepts personal, academic, and work domains without provider allowlist',()=>{
 for(const address of ['applicant@gmail.com','applicant@yahoo.com','applicant@hotmail.com','person@outlook.com','first.last+asia@work.example.org',' A.B@University.edu ','name@company.co.za',"o'connor@company.com",'person@xn--bcher-kva.de']) assert.equal(validAsiaApplicationEmail(address),true,address);
});
test('rejects malformed email syntax and excessive lengths',()=>{
 for(const address of ['',null,'plainaddress','name@gmail','name@@gmail.com','@gmail.com','a..b@gmail.com','.name@gmail.com','name.@gmail.com','name@-example.com','name@example-.com','name@x..com','name@x.1','name@x.c','a b@x.com','x@y.com!','a'.repeat(65)+'@example.com','a@'+('x'.repeat(64))+'.com']) assert.equal(validAsiaApplicationEmail(address),false,String(address));
});
