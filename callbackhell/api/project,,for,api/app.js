
let url="https://catfact.ninja/fact";
async function  getFacts() {
   try{
        let res=await  axios.get(url) ;
       return res.data.fact;
   } catch(e){
    return  "failed";
   }
}

let   url2="http://api.football-data.org/v4/competitions ";
async function getballfacts() {
   try{
      let   res=await axios.get(url2) ;
      return   res.data; 
   }catch(e){
      return   "failed";
   }

}


const category=document.querySelector("#category");
category.addEventListener("change",async()=>{
   if(category.value==="cat"){
     
      let  fact=await  getFacts();
      let para=document.querySelector("#result") ;
      para.innerText=fact; 
   }
   else if(category.value==="Football"){
      let fact=await getballfacts();
      let para=document.querySelector("#result") ;
      para.innerText=fact;  
   } 
})