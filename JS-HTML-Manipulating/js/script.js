
// Ստեղծիր էջ մեկ h1-ով և JS-ով փոխիր դրա տեքստը։ Ապա փորձիր նույնը innerHTML-ով՝ <em> թեգով ներսում։

let title = document.querySelector("h1");
// title.textContent = "Not title";
title.innerHTML = "<em>Even A Title</em>";

// Ստեղծիր .box դիվ։ JS-ով ավելացրու .active դասը, հետո հանիր, հետո toggle արա երկու անգամ։ Ամեն քայլից հետո տպիր className-ը։

let box = document.querySelector(".box");

box.classList.add('.active');
console.log(box.classList);
box.classList.remove('.active');
console.log(box.classList);

box.classList.toggle('.active');
console.log(box.classList);
box.classList.toggle('.active');

console.log(box.classList);

// CSS-ում գրիր .hidden { display: none; }։ JS-ով թաքցրու և ցույց տուր որևէ բլոկ՝ միայն classList-ով։

box.classList.toggle('hidden');

// Ստեղծիր առաջընթացի գիծ (progress bar)։ JS-ով դինամիկ սահմանիր դրա լայնությունը՝ style.width-ով ըստ տոկոսի փոփոխականի։

let progressBar = document.querySelector(".progress-bar");
progressBar.style.width = '50%';

// Ստեղծիր <img> և JS-ով սահմանիր src և alt։ Ապա setAttribute-ով ավելացրու title։

const imgContainer = document.querySelector(".container-img")
const img = document.createElement("img")
img.setAttribute("src", "https://i.ytimg.com/vi/-Kp9BYE_Rew/maxresdefault.jpg");
img.setAttribute("alt", "bmw");
img.setAttribute("title", "My dream");
img.style.width = '100%';
img.style.height = '100%';
imgContainer.appendChild(img);

// Կոճակին ավելացրու data-id և data-name։ JS-ով կարդա դրանք dataset-ով և տպիր։

const button = document.createElement("button");
button.setAttribute("data-id", "Security");
button.setAttribute("data-name", 'Secure');
title.append(button);
console.log(button.dataset);


// Ունես անունների զանգված։ map + join + innerHTML-ով գեներացրու <ul> ցուցակ։ (ES TEMPLATE-OV EM AREL)
// Նույն զանգվածով՝ արա նույնը, բայց createElement և append-ով։ Համեմատիր՝ որ ձևն է քեզ ավելի հարմար և գրիր մեկնաբանության մեջ։

let names = ["Gago", "Martiros", "Anyut", "Petros", "Poxos", "Olya"];
let listing = document.querySelector(".names-js")

let template = document.querySelector('.list-js');
names.forEach(name => {
    const clone = template.content.cloneNode(true);
    clone.querySelector(".name-item").textContent = name;
    listing.appendChild(clone);
    
    let li = document.createElement('li');
    li.textContent = name;
    listing.appendChild(li);
})


// Վերցրու դասարանական products զանգվածը։ Render արա միայն 100 000-ից էժան ապրանքները, դասավորած գնով։
// Ավելացրու renderEmpty() դեպքի մշակում․ եթե ֆիլտրից հետո ապրանք չմնա, ցույց տուր «Ապրանք չգտնվեց» հաղորդագրություն։ Ստուգիր՝ ֆիլտրելով 1 000 000-ից թանկերը։

const products = [
    {name: "PC", price: 250000},
    {name: "Printer", price: 150000},
    {name: "Keyboard", price: 25000},
    {name: "Books", price: 10000},
    {name: "Class Items", price: 9500},
    {name: "Smart Phone", price: 150000},
];

let containerProducts = document.querySelector('.container-products');
let lowPriceProducts = products.filter(product => product.price > 1000000).sort((a, b) => a.price - b.price);
lowPriceProducts.forEach(product => {
    let card = document.createElement("div");
    card.innerHTML = `<b>${product.name}</b> and <b>${product.price}֏</b>`;
    containerProducts.appendChild(card);
})

function renderEmpty(array){
    if(array.length === 0){
        console.log("There is no product")
        let text = document.createElement('h4');
        text.textContent = "There is no products";
        containerProducts.appendChild(text);
    }else{
        return;
    }
}

renderEmpty(lowPriceProducts);










