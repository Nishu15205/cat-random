const url = "https://cataas.com/cat?type=square&filter=custom&fit=contain&position=center&width=1500&height=1500";

let btn = document.querySelector(".btn");
btn.addEventListener("click", () => {
  let image = document.querySelector(".image");
  image.setAttribute("src", url + "&timestamp=" + new Date().getTime());
});


// async function getImg(){
//    try{
//      imagee = await axios.get(url);
//      return imagee.data;
//    }
//    catch(err){
//     return "API not Found currently.Try Again later"
//    }
// }


// let btn = document.querySelector("button");
// btn.addEventListener("click",async()=>{
//     let fact = await getRandomImages();
//     let res = document.querySelector(".result");
//     res.setAttribute("src",fact);

// });

// let url = "https://dog.ceo/api/breeds/image/random";

// async function getRandomImages(){
//     try{
//       images = await axios.get(url);
//       console.log(images.data.message)
//       return images.data.message;
//     }
//     catch(e){
//         console.log(e);
//         return "API currently not working try again later"
//     }
// }