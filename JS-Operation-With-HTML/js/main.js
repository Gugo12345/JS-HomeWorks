let title = document.querySelector("h1");
console.log(title.textContent);


let counter = document.querySelectorAll("section");
// console.log(counter.textContent);
let rows = document.querySelectorAll(".row");
let cols = document.querySelectorAll(".col");

console.log(counter.length);
console.log(rows.length);
console.log(cols.length);

let hyper = document.querySelectorAll("h2");
let array = [...hyper].map(element => element.textContent);

console.log(array);

let final = document.querySelectorAll(".col");
let finalCol = [...final].at(-1);

console.log(finalCol.textContent);

let wrapper = document.querySelector(".wrapper");
let wrapperCounter = (wrapper.children).length;
let tagNames = wrapper.children;
[...tagNames].forEach(element => {element.tagName;
    console.log(element.tagName);
});
console.log(wrapperCounter);

let find = document.querySelector(".findMe").closest('section');
console.log(find.classList);


let canFind = document.querySelectorAll('.col');

canFind.forEach(element => { (element.tagName);
    console.log(element.querySelector('h3'))
});

let currentName = [...canFind].find(element => Boolean(element.querySelector(".active")));
console.log(currentName.textContent);

const list = document.querySelectorAll(".list div");
// console.log(list)
// let numbers = list.textContent;
let price = [];
// console.log(numbers);


let prices = list.forEach(element => {
    price.push(Number(element.textContent));
});

console.log(prices);


let summary = price.reduce((sum, plus) => sum + plus, 0);
console.log(summary);
let avarage = summary / price.length;

console.log(avarage);

// console.log(price);
