import test from 'node:test';
import assert from 'node:assert/strict';
import {euclid,modularInverse} from '../src/scripts/ahoramediopor/notebook-math.mjs';
test('Euclid traces divisions, swaps input, and rejects invalid numbers',()=>{
 assert.deepEqual(euclid(35,12),{gcd:1,steps:[{a:35,b:12,q:2,r:11},{a:12,b:11,q:1,r:1},{a:11,b:1,q:11,r:0}]});
 assert.equal(euclid(8,12).gcd,4);assert.equal(euclid(12,12).gcd,12);assert.equal(euclid(1,100).gcd,1);assert.equal(euclid(0,2),null);
 for(let a=1;a<=100;a++)for(let b=1;b<=100;b++){const x=euclid(a,b);assert.equal(x.gcd,Array.from({length:Math.min(a,b)},(_,i)=>i+1).filter(n=>a%n===0&&b%n===0).at(-1));}
});
test('modular inverses exist exactly for coprime positive inputs',()=>{
 assert.equal(modularInverse(4,9),7);assert.equal(modularInverse(8,12),null);assert.equal(modularInverse(1,2),1);assert.equal(modularInverse(2,1),null);
 for(let a=1;a<=50;a++)for(let m=2;m<=50;m++){const x=modularInverse(a,m);if(euclid(a,m).gcd===1){assert.ok(x>0&&x<m);assert.equal(a*x%m,1);}else assert.equal(x,null);}
});
