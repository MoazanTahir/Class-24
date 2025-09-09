function create(factor) {
    return function (num) {
        return num*factor;
    }
}
const don=create(2);
const don1=create(3);
const r1=don(4);
const r2=don1(4);
console.log(r1);
console.log(r2);





