import { con } from "./list.js";
import { curr } from "./list.js";

let btn = document.querySelector("#btn");
let para = document.querySelector("p");

let s = document.querySelectorAll(".s");

let Amt = document.querySelector("#Amt");

let from = document.querySelector("#from");
let to = document.querySelector("#to");

let co11;
let co22;

s.forEach((val) => {

    for(let key in con)
    {
        let select1 = document.createElement("option");

        select1.value = con[key];
        select1.innerText = key;

        val.append(select1);
    }

    val.addEventListener("change", (e) => {

        let i = val.parentElement.querySelector("img");

        i.src =
        `https://flagsapi.com/${e.target.value}/flat/64.png`;

    });

});

let co1 = () => {

    for(let cval in curr)
    {
        if(from.value == cval)
        {
            co11 = curr[from.value];
        }

        if(to.value == cval)
        {
            co22 = curr[to.value];
        }
    }

};

btn.addEventListener("click", async () => {

    co1();

    let response = await fetch(
`https://open.er-api.com/v6/latest/${co11}`
);

let rate = await response.json();
console.log
(rate);
let finalRate = rate.rates[co22] * Amt.value;

para.innerText =
`${Amt.value} ${co11} = ${finalRate} ${co22}`;

});