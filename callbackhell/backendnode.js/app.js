// let n=5;
// for(let i=0;i<n;i++){
//     console.log("hello",i);
// }
// console.log(process.argv);
// const   somevalue=require("./math");
// console.log(somevalue);
// const sum=(a,b)=>a+b;
// const mul=(a,b)=>a*b;
// const   g =9.8;
// const   PI=3.14;
// let obj={
// sum:sum,
// mul:mul,
// g:g,
// PI:PI,
// };

// module.exports= obj; 

// const   figlet=require("figlet") ;
// figlet("RASHID",function(err,data){
//     if(err){
//         console.log("Something went wrong ");
//         console.dir(err);
//         return;
//     }
//     console.log(data);
// })
// import  {sum,PI} from   "./math.js";
// console.log(sum(1,2)) ; 

import  {generate}  from  "random-words";
console.log(generate()) ; 