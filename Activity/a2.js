function a(...b) {
    let count=parseInt(0);
    let c=parseInt(0);
    for (let i = 0; i < arguments.length; i++) {
       count++;
       c=c+arguments[i];

    }
    if (count>3) {
        
        console.log("Your Arguments Are More Than 3");
        
    }
    else{
        console.log(c);

    }
}
let d=parseInt(prompt("Enter The Number : "));
let b=parseInt(prompt("Enter The Number : "));
let c=parseInt(prompt("Enter The Number : "));

a(d,b,c)

