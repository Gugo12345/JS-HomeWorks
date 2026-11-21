const book = {
    author: "Shakespeare",
    title: "Romeo and Juliet",
    year: 1597,
    pages: 170,
    genres:["Tragedy", "Romance"],
    publisher:{
        country: "England", 
        city: "London",
        name: "John Danter",
    },
    isRead: false,
    info(){
        console.log(`${this.author}, ${this.title}, ${this.year}, ${this.pages} and ${this.genres}: ${this.publisher.city} - ${this.publisher.country}`);
    },

    getInfo(){
        return `${this.title} — ${this.author}, ${this.year}`;
    },

    markAsRead(){
        this.isRead = true;
        return `You already read ${this.title}!`;
    }

}

book.info();
console.log(book.publisher.city);

console.log(book.getInfo());
console.log(book.isRead);
console.log(book.markAsRead());
console.log(book.isRead);
console.log(book.price??"there is no price");
console.log(book.publisher?.country);

// let newAuthor = [...book].author = newAuthor.writer;
// let newTitle = [...book].author;
// // newAuthor.author = newAuthor.writer;

// console.log(newAuthor);
// console.log(newTitle);

let { author: writer, title } = book;
console.log(`${writer} and ${title}`);

let temp = 0;
let avaragen = 0;
const grades = {
    math: 9,
    phisycs: 10,
    english: 9,
    chymestry: 7,
    anatomy: 7,
}

function avarage(){
    for(let i = 0; i < Object.keys(grades).length; i++){
        temp += Object.values(grades)[i];
    }
    avaragen = temp / Object.keys(grades).length;
    return avaragen;
}

console.log(Object.keys(grades));
console.log(Object.values(grades));
console.log(Object.entries(grades));

console.log(avarage());



function maxGrade(){

    let maxGrade = Object.values(grades)[0];
    let bestSubject = Object.keys(grades)[0];

    for(let [subject, score] of Object.entries(grades)){
    if(maxGrade >= score){
        continue;
    }else if(maxGrade < score){
        maxGrade = score;
        bestSubject = subject;
    }
    
    }
    console.log(`${bestSubject} and ${maxGrade}`);
    
}

maxGrade();


let products = [
    {name: "bread", category: "food", price: 250, inStock: false,},
    {name: "soda", category: "drink", price: 400, inStock: true,},
    {name:"beer", category: "alcohol",price: 700, inStock: false},
    {name: "cigarettes", category: "tabacoo", price:1000, inStock: true},
    {name: "bubble gum", category: "candies and sweets", price: 300, inStock: true},
];

function inStock(array){
    return array.filter(instock => instock.inStock === true);
}
console.log(inStock(products));


function summary(array) {
    return array.reduce((sum, total) => sum + total.price, 0);
} 
console.log(summary(products));

function priceMax(array){
    let expensivePrice = array[0];

    for(let item of array){
        if(expensivePrice.price >= item.price){
            continue;
        }else if(expensivePrice.price < item.price){
            expensivePrice = item;
        }
    }

    return expensivePrice;

}


console.log(priceMax(products));

let chain = products.filter(instock => instock.inStock === true).sort((a, b) => a.price - b.price).map(item => `${item.name} --- ${item.price}֏`)
console.log(chain);

function updateProduct(product, changes) {
    return { ...product, ...changes };
}

const originalProduct = products[1];
const updatedProduct = updateProduct(originalProduct, { price: 550, inStock: false });

console.log("Original:", originalProduct);
console.log("Update:", updatedProduct);
console.log("Are there the same?", originalProduct === updatedProduct);
