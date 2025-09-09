import {a,m,d,s} from './module3.js';
let s1=parseInt(prompt("Enter The Number 1 : "));
let s2=parseInt(prompt("Enter The Number 2 : "));
let s3=prompt("Enter The Operator : ");
if (s3=='+') {
    console.log(s1+" + " +s2 + " = " +a(s1,s2));
}
else if(s3=='-'){
    console.log(s1+" - " +s2 + " = " +s(s1,s2));
}
else if(s3=='/'){
    console.log(s1+" / " +s2 + " = " +d(s1,s2));
}
else if(s3=='*'){
    console.log(s1+" * " +s2 + " = " +m(s1,s2));
}
else{
    console.log("Invlaid Operator" );
}

