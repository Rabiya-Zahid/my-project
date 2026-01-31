// h1=document.querySelector("h1");
// function  changeColor(color,delay) {
//   return  new Promise((resolve, reject) => {

//     setTimeout(()=>{
//       let num=Math.floor(Math.random()*5)+1;
//       if(num>3){
//         reject("promise rejected");
//       }
//       h1.style.color=color;
//       resolve("color  changed!");
//     },delay);
//   });
// }

// async function demo(){
//   try{
//     await changeColor("red",1000);
//   await changeColor("orange",1000);
//   await changeColor("green",1000);
//   await changeColor("blue",1000);
//   }
//   catch(err){
//     console.log("error  caught");
//     console.log(err);
//   }
//    let  a=5;
//     console.log(a);
//     console.log("new  number=",a+3);
// }
// changeColor("red",1000)
// .then(()=>{
// console.log("red  color was completed");
// return  changeColor("orange",1000);
// })
// .then(()=>{
//   console.log("orange color was completed");
//   return  changeColor("green",1000);
// })
// .then(()=>{
//   console.log("green  color was completed");
//   return  changeColor("blue",1000);
// })
// .then(()=>{
//   console.log("blue color was completed");
// })

// changeColor("red",1000,()=>{
//     changeColor("orange",1000,()=>{
//       changeColor("green",1000,()=>{
//         changeColor("yellow",1000);
//       }) ; 
//     });
// });

//SAVE  TO  DB  Callback,,,setting  up  for promises
// function  savetoDb(data,success,failure){
//   let internetSpeed=Math.floor(Math.random()*10)+1;
//   if(internetSpeed>4){
//     success();
//   }
//   else{
//     failure();
//   }
// }

// savetoDb(
//   "apnacollege",
//   ()=>{
//     console.log("success:your data  was saved");
//     savetoDb(
//       "helloworld",
//       ()=>{
//         console.log("success2:data2 saved");
//         savetoDb(
//           "shradha",
//           ()=>{
//             console.log("success3:data  saved");
//           },
//           ()=>{
//             console.log("failure3:data  not saved");
//           }
//         )
//       },
//       ()=>{
//         console.log("failure2:data2 not saved ");
//       }
//     );
//   },
//   ()=>{
//     console.log("failure:weak connection");
//   }

// );


// function  savetoDb(data){
//   return  new Promise((resolve, reject) => {
//     let internetSpeed=Math.floor(Math.random()*10)+1;
//     if(internetSpeed>4){
//       resolve("success:data was saved");
//     }
//     else{
//       reject("failure:weak connection ");
//     }
//   });
// }
// savetoDb("apna  college")
// .then((result)=>{
//   console.log("promise1 was  resolved ");
//   console.log("result of  promise:",result);
//   return  savetoDb("helloworld");
// })
// .then(()=>{
//   console.log("data2  saved");
//   console.log("result of  promise:",result);
//   return  savetoDb("shradha");
// })
// .then(()=>{
//   console.log("data3  saved");
//   console.log("result of  promise:",result);
// })
// .catch(()=>{
//    console.log("promise was rejected") ;
//   });


// async function greet() {
//   // throw "404  page  not found";
//   return"hello!";
// }
// greet()
// .then((result)=>{
//   console.log("Promise  was resolved");
//   console.log("result was",result);
// })
// .catch( (err)=>{
//   console.log("Promise  was rejected  with  err:",err);
// })

// let demo=async ()=>{
//   return  5;
// };

// function  getNum(){
//   return  new Promise((resolve, reject) => {
//     setTimeout(()=>{
//       let num=Math.floor(Math.random()*10)+1;
//       console.log(num);
//       resolve();
//     },1000);
//   });
// }

// async function  demo(){
//   await getNum();
//   await getNum();
//   await getNum();
//   getNum();
// }
