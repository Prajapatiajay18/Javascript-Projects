// // let str = "ajay prajapati"
// // let savestr = str.split(" ")
// // .map(function(word) {
// //     return word.split(" ").reverse().join(" ")

// const { useDebugValue } = require("react");

     
// // })
// // console.log(savestr.join(" "));




// // function checkArray(elam){
// //     return Array.isArray(elam)
// // }
// // console.log(checkArray([]));
// // console.log (checkArray({}));



// // let arr = [1,2,3,4,5,6]
// //  arr.length =0;



// // let a = 12.7;

// // if (a%1 === 0){
// //     console.log("integer")
// //     }
// // else{
// //     console.log("not !")

// // }


// // function duplicate(arr){
// //     return arr.concat(arr)
// // }
// // console.log(duplicate ([1,2,3,4,5]));




// let form = document.querySelector("form");
// let inputs = document.querySelectorAll("input");
// let main = document.querySelector("#main");


// form.addEventListener("submit", function(dets) {
//     dets.preventDefault();

// let card = document.createElement("div")
// card.classList.add("card");

// let  profile =document.createElement("div");
// profile.classList.add("profile");


// let img = document.createElement("img");
// img.setAttribute("src", inputs[0].value);

// let h3 = document.createElement("h3");
// h3.textContent= inputs[1].value;

// let h5 = document.createElement("h5");
// h5.textContent= inputs[2].value;

// let p = document.createElement("p");
// p.textContent= inputs[3].value;

// profile.appendChild(img);
// card.appendChild(profile);

// card.appendChild(h3);
// card.appendChild(h5);
// card.appendChild(p);

// main.appendChild(card);

// inputs.forEach(function(inputs){
//     if(inputs.type !== "submit"){
//         inputs.value = " ";
//     }
// });

// });





// let Data ="secret inforamation"

// class User{
//     constructor(name, email){
//         this.name = name;
//         this.email = email;
//     }
//     viewData(){
//     console.log("data =",Data);
// }
// }

// class Admin extends User{
//     constructor(name,email){
//         super(name,email);
//     }
//     editData() {
//         Data = "some new value"
//     }
// }


// let stu1 =new User("name","abg@gmail.com");
// let stu2 =new User("name1","ertetyer@gmail.com");

// let admin =new Admin("Admin","Admin@gmail.com");


// async function name() {
//    let data= await fetch("https://jsonplaceholder.typicode.com/users")
//               let org=await data.json()
//               console.log(org)
// }
// name();



// https://github.com/fawazahmed0/exchange-api#endpoints

const BASE_URL = "https://2024-03-06.currency-api.pages.dev/v1/currencies";

let dropdown = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("button")
let form=document.querySelector("form")
let amount = document.querySelector("form .amount input");
const from = document.querySelector(".from select")
const to= document.querySelector(".to select")
const msg= document.querySelector(".msg")




// for (code in countryList){
//     console.log(code, countryList[code]);
// }



for (let select of dropdown){
    for (currCode in countryList){
        let newOption =document.createElement("option");
    newOption.innerText = currCode;
    if(select.name ==="from" && currCode === "USD"){
        newOption.selected= "selected";
    }
    else if(select.name ==="to" && currCode === "INR"){
        newOption.selected= "selected";
    }

    newOption.value =currCode;
    select.append(newOption);
}
select.addEventListener("change",(evt)=>{

    updateFlag(evt.target);

});
}

const updateFlag =(element) => {
    let currCode = element.value;
    let countrycode =countryList[currCode];
let newSrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    console.log(newSrc)
    // let imges=  element.parentElement.querySelector("img")
    let images = element.parentElement.querySelector("img")
    images.src=newSrc;
};


// form.addEventListener("submit", async(evt)=>{
//     evt.preventDefault();
//     // console.log("chal ra hu me ")
//     console.log(amount.value);
//     let amtVal = amount.value; 
//    if(amtVal === "" || amtVal < 1){
//     amtVal = 1;
//     amount.value ="1";
// }

// name();
// // console.log(from.value,to.value)
// async function name() {
//     const URL = `${BASE_URL}/${from.value.toLowerCase()}/${to.value.toLowerCase()}.json` ;
// let response =await fetch(URL);
// let data = await response.json();
// let rate = data[from.value.toLowerCase()][to.value.toLowerCase()];



// let finalAmount = amtVal*rate;
// msg.innerText = `${amtVal} ${from.value} =${finalAmount} ${to.value}`
// console.log("rate")
// }
// })

form.addEventListener("submit", async (evt) => {
    evt.preventDefault();

    let amtVal = Number(amount.value);

    if (isNaN(amtVal) || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }

    const URL = `${BASE_URL}/${from.value.toLowerCase()}.json`;

    try {
        let response = await fetch(URL);

        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        let data = await response.json();
        let rate = data[from.value.toLowerCase()]?.[to.value.toLowerCase()];

        if (!rate) {
            throw new Error(`Unable to find rate for ${from.value} to ${to.value}`);
        }

        let finalAmount = amtVal * rate;
        msg.innerText = `${amtVal} ${from.value} = ${finalAmount.toFixed(2)} ${to.value}`;
    } catch (error) {
        msg.innerText = `Conversion failed: ${error.message}`;
    }
});
