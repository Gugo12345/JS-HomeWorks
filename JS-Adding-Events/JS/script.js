const defaultTitle = document.querySelector(".js-title");
const button = document.querySelector(".js-button");
let initialText = defaultTitle.textContent;

button.addEventListener("click", () => {
    if(initialText == defaultTitle.textContent){
        defaultTitle.textContent = "I am Changed";
    }else{
        defaultTitle.textContent = initialText;
    }

    return;
})


const plusButton = document.querySelector(".js-button-plus");
const minusButton = document.querySelector(".js-button-minus");
let number = Number(document.querySelector(".container h2").textContent);

plusButton.addEventListener("click", () => {
    number++;
    document.querySelector(".container h2").textContent = number;
})


minusButton.addEventListener("click", () => {
    if(number <= 0){
        return;
    }else{
        number--;
        document.querySelector(".container h2").textContent = number;
    }
})

let changer = document.querySelector(".theme-changer");

changer.addEventListener("click", () => {
    (document.body.classList).toggle("dark-theme");
    
})

