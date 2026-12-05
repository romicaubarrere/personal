export function euclid(a,b){
 if(!Number.isInteger(a)||!Number.isInteger(b)||a<1||b<1||a>100||b>100) return null;
 if(a<b)[a,b]=[b,a];
 const steps=[];
 while(b!==0){const q=Math.floor(a/b),r=a%b;steps.push({a,b,q,r});[a,b]=[b,r];}
 return {gcd:a,steps};
}
export function modularInverse(a,m){
 if(!Number.isInteger(a)||!Number.isInteger(m)||a<1||a>50||m<2||m>50)return null;
 for(let x=1;x<m;x++)if((a*x)%m===1)return x;
 return null;
}
