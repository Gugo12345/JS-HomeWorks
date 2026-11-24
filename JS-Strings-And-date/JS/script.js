// //reverseString(str) — վերադարձնում է տողը հակառակ կարգով ("բարև" → "ևրաբ")։ Հուշում՝ split, reverse, join։ Ապա reverseWords(str) — հակառակ դասավորում է բառերի կարգը։
// truncate(str, maxLen) — եթե տողը maxLen-ից երկար է, կտրիր և ավելացրու "..."։ truncate("JavaScript", 4) → "Java..."։
// countWords(str) — քանի՞ բառ կա նախադասության մեջ։ Անտեսիր ավելորդ բացատները։ " Ես սիրում եմ JS " → 4։
// maskCard(cardNumber) — "4111111111111111" → "**** **** **** 1111"։
// formatPhone(num) — "37499123456" → "+374 99 123456"։ Հուշում՝ slice։
// Օգտագործողից prompt-ով վերցրու ջերմաստիճանը Ցելսիուսով։ Ստուգիր Number.isNaN-ով, և եթե սխալ է՝ տպիր «Սխալ մուտք»։ Հակառակ դեպքում տպիր Ֆարենհայթով (F = C × 9/5 + 32)։ Ուշադրություն՝ Number("") === 0, այսինքն դատարկ տողը պետք է առանձին ստուգել։
// generatePassword(length) — վերադարձնում է պատահական գաղտնաբառ տրված երկարությամբ՝ "abcdefghijklmnopqrstuvwxyz0123456789" նիշերից։ Հուշում՝ ցիկլ, Math.random(), charAt։
// Նմանակիր մետաղադրամի նետում․ 1000 անգամ նետիր և հաշվիր՝ քանի՞ անգամ եկավ «գլուխ»։ Արդյունքը պիտի մոտ լինի 500-ի։ Բոնուս․ կրկնիր փորձը 5 անգամ և տպիր բոլոր արդյունքները։
// getAge(birthDateString) — քանի՞ լրիվ տարեկան է մարդը։ Հաշվի առ՝ այս տարի ծննդյան օրը արդեն եղել է, թե՞ ոչ։
// formatTime(seconds) — 3725 → "01:02:05"։ Օգտագործիր padStart։
// getWeekday(dateString) — "2026-08-09" → "Կիրակի"։ Հուշում՝ getDay() վերադարձնում է 0–6 (0 = Կիրակի), օգտագործիր անունների զանգված։

// let reverse = "hello";
// let array = reverse.split("");

// array.reverse().join("");
// console.log(array);

function reverseWords(string){
    let array = string.split(" ");
    return array.reverse().join(" ");

}

console.log(reverseWords("Hello my name is Gugo"));

function truncate(string, maxLen){
    if(string.length > maxLen){
        return string.slice(0, maxLen) + "...";
    }else{
        return string;
    }
}

console.log(truncate("Hello this is my cat Rijik", 20));


function countWords(string){
    let words = string.trim().split(" ").filter(Boolean);
    return words.length;
}

console.log(countWords("alooo"));

function maskCard(cardNumber){
    let numToString = cardNumber.slice();
    let finalNum = cardNumber.slice(-4);
    let counterSym;
    if(numToString.length > finalNum.length){
        counterSym = numToString.length - finalNum.length;
        return `**** `.repeat(counterSym / 4) + finalNum;
    }else{
        return cardNumber;
    }
}

console.log(maskCard("4444888811112323"));


function formatPhone(number){
    let numToString = number.slice(5, 12);
    let countryCode = number.slice(0, 3);
    let operatorCode = number.slice(3, 5);
    let correctNumber =`+${countryCode} ( ${operatorCode} ) - ${numToString}`;
    return correctNumber 

}

console.log(formatPhone("37499669066"));

// -----------------------------------------------------------------------------------------

// function currentTemperature(temperature){
//     let faringeyt;
//     temperature = Number(prompt("What temperature do you want to check?"));
//     if(Number.isNaN(temperature) != true){
//         faringeyt = (temperature * 9/5) + 32;
//         return faringeyt;
//     }else{
//         return "Error type";
//     }
// }

// console.log(currentTemperature());


// -------------------------------------------------------------------------------------------


function randomPassword(length){
    let password = "";
    let symbols = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j','k', 'l', 'm', 'n', 'o', 'p', 'q', 'w', 'y', 'z',
        1, 2, 3, 4, 5, 6, 7, 8, 9
    ]
    for(let i = 0; i < length; i++){
        password += symbols[(Math.floor(Math.random() * symbols.length))];
    }
    return password;
}

console.log(randomPassword(90))

function headsOrTails(times){
    let coin = ["head", "tail"]
    let random = "";
    let head = [];
    let tail = [];

    for(let i = 0; i < times; i++){
        random = coin[Math.floor(Math.random() * coin.length)]
        if(random === "head"){
            head.push(random);
        }else if(random === "tail"){
            tail.push(random);
        }
    }
    return `from ${times} you have \n\n ${head.length} heades \n\n and \n\n ${tail.length} tails`;
}

console.log(headsOrTails(100));

function getAge(birthDayString){
    let today = new Date();
    let birthDate = new Date(birthDayString);


    let age = today.getFullYear() - birthDate.getFullYear();
    let month = today.toLocaleDateString("en-US", {month: "long"});
    let day = today.toLocaleDateString("en-US", {day: "numeric"});
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  return `Your age is ${age}, for ${month} ${day}-rd`;
}

console.log(getAge("2006-03-17")); 

function formatTime(seconds){
    let hour = Math.floor(seconds / 3600);
    let minutes = Math.floor((seconds % 3600) / 60);
    let second = Math.floor(seconds % 60);
    hour = String(hour).padStart(2, '0');
    minutes = String(minutes).padStart(2, '0');
    second = String(second).padStart(2, '0');
    let result = `${hour}:${minutes}:${second}`
 

    return result;
}

console.log(formatTime(12222));

function getWeekDay(dateString){
    let dateObj = new Date(dateString);
    let weekDay = dateObj.toLocaleDateString('en-US', {weekday:'long'});
    return weekDay;
}

console.log(getWeekDay("2006-03-17"))