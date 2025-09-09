function op(ope,x,y) {
    return ope(x,y)
}
function a(x,y) {
    return x+y;
}
function m(x,y) {
    return x*y;
}
const r1=op(a,5,3)
const r2=op(m,5,3)
console.log(r1);
console.log(r2);


