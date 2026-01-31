// let jsonRes='{"fact":"hhjkllklurs","length":78}';
// let validRes=JSON.parse(jsonRes);
// console.log(validRes);///json   to  jsobj


// //js obj to json
// let student={
//     name:"shradha",
//     marks:95
// }
// console.log(JSON.stringify(student));

// let url="https://catfact.ninja/fact";
// fetch(url)
// .then((res)=>{
//        return  res.json();    
// })
// .then((data)=>{
//     console.log( "data 1=",   data.fact);
//     return  fetch(url);
// })
// .then((res)=>{
//        return  res.json();    
// })
// .then((data)=>{
//     console.log( "data 2=",   data.fact);
//     return  fetch(url);
// })
// .catch((err)=>{
//     console.log("ERROR-",err);
// });

// let url="https://catfact.ninja/fact";
// async  function  getFacts() {
//     try{
//         let res=await fetch(url);
//         let data=await  res.json();
//         console.log(data.fact);

//         let res2=await fetch(url);
//         let data2=await  res2.json();
//         console.log(data2.fact);
//     }   catch(e){
//         console.log("error-",e);
//     }
//     console.log("bye");
// } 

//AXIOS
// let url="https://catfact.ninja/fact";
// async function  getFacts() {
//    try{
//         let res=await  axios.get(url) ;
//         console.log(res.data.fact);
//    } catch(e){
//     console.log("error:",e)
//    }
// }

// let btn=document.querySelector("button");
// btn.addEventListener("click",async()=>{
//     let fact=await  getFacts();
   
//     let para=document.querySelector("#result");
//     para.innerText=fact;    
// })


// let url="https://catfact.ninja/fact";
// async function getFacts() {
//     try{
//         let res=await  axios.get(url);
//         return  res.data.fact;
//     }   catch(e){
//         console.log("error-",e);
//         return  "NO fact found ";
//     }
// }

// let btn=document.querySelector("button");
// let url2="https://dog.ceo/api/breeds/image/random";

// btn.addEventListener("click",async()=>{
//     let link=await  getImage();
//     let img=document.querySelector("#result");
//     img.setAttribute("src",link);
//     console.log(link);
// })

// async function getImage() {
//     try{
//         let res=await  axios.get(url2) ;
//         return  res.data.message;
//     }   catch(e){
//         console.log("error-",e);
//         return  "No img";
//     }
// }  

//Sending   headers with API    request
// const   url= "https://icanhazdadjoke.com/";
// async function  getJokes () {
//    try{
//     const   config={headers:{Accept:"application/json"}};
//     let res=await axios.get(url,config) ;
//     console.log(res.data) ;
//    } catch(err){
//     console.log("error-",err);

//    }
// }  

let url="http://universities.hipolabs.com/search?name=india";
let btn=document.querySelector("button");
btn.addEventListener("click",async  ()=>{
    let state=document.querySelector("input").value;
    console.log(state);
     let collarr= await getColleges(state);
    
        show(collarr);
     })
    function  show(collarr) {
        let list=document.querySelector("#list");
        list.innerText="";
        for( col    of   collarr ){
            console.log(col.name);
            let li=document.createElement("li");
      li.innerText=col.name ;
      list.appendChild(li)   ;
        }
      
    } 


// let country="nepal";
async  function getColleges(state) {
    try{
        let res=await  axios.get(url);
       return res.data.filter(col =>
            col["state-province"] &&
            col["state-province"].toLowerCase().includes(state.toLowerCase())
        ); 
    }   catch(e){
        console.log("error-",e);
        return  [];
    }
}

