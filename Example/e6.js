const d=(x)=>x*2;
const a=(x)=>x+5;
const s=(x)=>x*x;
const pn=(...functionlist)=>{
    let n=2;
    for (let i = 0; i < functionlist.length; i++) {
        console.log(functionlist[i](n));
        
        
    }
}
