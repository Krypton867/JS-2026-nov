// --створити масив з:
//     - з 5 числових значень
// - з 5 стічкових значень
// - з 5 значень стрічкового, числового та булевого типу
// - та вивести його в консоль

let arr1 = [1, 2, 3, 4, 5];
let arr2 = ["1", "2", "3", "4", "5"];
let arr3 = [1, "2", true, 4, false];

console.log(arr1);
console.log(arr2);
console.log(arr3);

// -- Створити пустий масив. Наповнити його будь-якими значеннями звертаючись до конкретного індексу. Вивести в консоль

let arr = [];
for (let i = 0; i < 5; i++){
    arr[arr.length] = i;
}
console.log(arr);


// - є масив [2,17,13,6,22,31,45,66,100,-18] :
// 1. перебрати його циклом while
//     2. перебрати його циклом for
//     3. перебрати циклом while та вивести  числа тільки з непарним індексом
// 4. перебрати циклом for та вивести  числа тільки з непарним індексом
// 5. перебрати циклом while та вивести  числа тільки парні  значення
// 6. перебрати циклом for та вивести  числа тільки парні  значення
// 7. замінити кожне число кратне 3 на слово "okten"
// 8. вивести масив в зворотньому порядку.
// 9. всі попередні завдання (окрім 8), але в зворотньому циклі (с заду на перед)
console.log("=================================");

let arr4 = [2,17,13,6,22,31,45,66,100,-18];
let i = 0;

while (i<arr4.length){
    console.log(arr4[i]);
    i++;
}
console.log("=================================");

for (let i = 0; i < arr4.length; i++){
    console.log(arr4[i]);
}
console.log("=================================");

i = 0;
while (i<arr4.length){
    if(i%2 === 1){
        console.log(arr4[i]);
    }
    i++;
}
console.log("=================================");

for (let i = 0; i < arr4.length; i++){
    if(i%2 === 1){
        console.log(arr4[i]);
    }
}
console.log("=================================");

i = 0;
while (i<arr4.length){
    if(arr4[i]%2 === 0){
        console.log(arr4[i]);
    }
    i++;
}
console.log("=================================");

for (let i = 0; i < arr4.length; i++){
    if(arr4[i]%2 === 0){
        console.log(arr4[i]);
    }
}
console.log("=================================");

for (let i = 0; i < arr4.length; i++){
    if(arr4[i]%3 === 0){
        arr4[i] = 'okten';
    }
    console.log(arr4[i]);
}
console.log("=================================");

for (let i = arr4.length - 1; i >= 0; i--){
    console.log(arr4[i]);
}


//=================================================
//9. всі попередні завдання (окрім 8), але в зворотньому циклі (с заду на перед)
//=================================================
console.log('ЗАВДАННЯ 9');

let arr40 = [2,17,13,6,22,31,45,66,100,-18];
i = arr40.length - 1;

while (i > -1){
    console.log(arr40[i]);
    i--;
}
console.log("=================================");

for (let i = arr40.length - 1; i > -1; i--){
    console.log(arr40[i]);
}
console.log("=================================");

i = arr40.length - 1;
while (i > -1){
    if(i%2 === 1){
        console.log(arr40[i]);
    }
    i--;
}
console.log("=================================");

for (let i = arr40.length - 1; i > -1; i--){
    if(i%2 === 1){
        console.log(arr40[i]);
    }
}
console.log("=================================");

i = arr40.length - 1;
while (i > -1){
    if(arr40[i]%2 === 0){
        console.log(arr40[i]);
    }
    i--;
}
console.log("=================================");

for (let i = arr40.length - 1; i > -1; i--){
    if(arr40[i]%2 === 0){
        console.log(arr40[i]);
    }
}
console.log("=================================");

for (let i = arr40.length - 1; i > -1; i--){
    if(arr40[i]%3 === 0){
        arr40[i] = 'okten';
    }
    console.log(arr40[i]);
}
console.log("=================================");
console.log("=================================");


// - Створити масив з 10 числових елементів. Вивести в консоль всі його елементи в циклі.
// - Створити масив з 10 строкрових елементів. Вивести в консоль всі його елементи в циклі.
// - Створити масив з 10 елементів будь-якого типу. Вивести в консоль всі його елементи в циклі.
// - Створити масив з 10 елементів числового, стірчкового і булевого типу. За допомогою if та typeof вивести тільки булеві елементи
// - Створити масив з 10 елементів числового, стірчкового і булевого типу. За допомогою if та typeof вивести тільки числові елементи
// - Створити масив з 10 елементів числового, стрічкового і булевого типу. За допомогою if та typeof вивести тільки рядкові елементи

let arr5 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let arr6 = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
let arr7 = [1, "2", true, 4, 5, "6", 7, false, 9, 10];

for (let i = 0; i < arr5.length; i++){
    console.log(arr5[i]);
}
console.log("=================================");
for (let i = 0; i < arr6.length; i++){
    console.log(arr6[i]);
}
console.log("=================================");
for (let i = 0; i < arr7.length; i++){
    console.log(arr7[i]);
}
console.log("=================================");


for (let i = 0; i < arr7.length; i++){
    if(typeof(arr7[i]) === "boolean"){
        console.log(arr7[i]);
    }
}
for (let i = 0; i < arr7.length; i++){
    if(typeof(arr7[i]) === "number"){
        console.log(arr7[i]);
    }
}for (let i = 0; i < arr7.length; i++){
    if(typeof(arr7[i]) === "string"){
        console.log(arr7[i]);
    }
}
console.log("=================================");
console.log("=================================");

// - Створити порожній масив. Наповнити його 10 елементами (різними за типами) через звернення до конкретних індексів. Вивести в консоль всі його елементи в циклі.
// - Створити цикл for на 10  ітерацій з кроком 1. Вивести поточний номер кроку через console.log та document.write
// - Створити цикл for на 100 ітерацій з кроком 1. Вивести поточний номер кроку через console.log та document.write
// - Створити цикл for на 100 ітерацій з кроком 2. Вивести поточний номер кроку через console.log та document.write
// - Створити цикл for на 100 ітерацій. Вивести тільки парні кроки. через console.log + document.write
// - Створити цикл for на 100 ітерацій. Вивести тільки непарні кроки. через console.log + document.write

let arr0 = [];
arr0[arr0.length] = {};
arr0[arr0.length] = 5;
arr0[arr0.length] = 'aaaaa';
arr0[arr0.length] = 4;
arr0[arr0.length] = true;
arr0[arr0.length] = [];
arr0[arr0.length] = '';
arr0[arr0.length] = 0;
arr0[arr0.length] = 'false';
arr0[arr0.length] = null;
for(let i = 0; i < arr0.length; i++){
    console.log(arr0[i]);
}
console.log("=================================");

for (let i = 0; i < 10; i++){
    console.log(i);
    document.write(i);
}
document.write(`<p></p>`);
console.log("=================================");

for (let i = 0; i < 100; i++){
    console.log(i);
    document.write(`${i} `);
}
document.write(`<p></p>`);
console.log("=================================");

for (let i = 0; i < 100; i+=2){
    console.log(i);
    document.write(`${i} `);
}
document.write(`<p></p>`);
console.log("=================================");

for (let i = 0; i < 100; i++){
    if(i%2 === 0){
        console.log(i);
        document.write(`${i} `);
    }
}
document.write(`<p></p>`);
console.log("=================================");

for (let i = 0; i < 100; i++){
    if(i%2 === 1){
        console.log(i);
        document.write(`${i} `);
    }
}
console.log("=================================");


// стоврити масив книжок (назва, кількість сторінок, автори , жанри).
// -знайти наібльшу книжку.
// - знайти книжку/ки з найбільшою кількістю жанрів
// - знайти книжку/ки з найдовшою назвою
// - знайти книжку/ки які писали 2 автори
// - знайти книжку/ки які писав 1 автор

let books = [{
    title: 'The Little Prince',
    pageCount: 96,
    genre: ['Philosophical fiction'],
    authors: [
        {name: 'Antoine de Saint-Exupery', age: 44}
    ]
},
    {
    title: '1984',
    pageCount: 320,
    genre: ['Dystopian fiction'],
    authors: [
        {name: 'George Orwell', age: 46}
    ]
},
    {
    title: 'The Hobbit',
    pageCount: 304,
    genre: ['Fantasy', 'adventure'],
    authors: [
        {name: 'John Ronald Reuel Tolkien', age: 81}
    ]
},
    {
    title: 'Good Omens',
    pageCount: 432,
    genre: ['Fantasy', 'comedy'],
    authors: [
        {name: 'Terry Pratchett', age: 66},
        {name: 'Neil Gaiman', age: 65}
    ]
}];



let longest = {
    pageCount: 0
};
let moreGenre = {
    genre: []
};
let longestName = {
    title: ''
};
let twoAuthors = [];
let oneAuthor = [];


for (let book of books){
    if(book.pageCount > longest.pageCount){
        longest = book;
    }
    if(book.genre.length > moreGenre.genre.length){
        moreGenre = book;
    }
    if(book.title.length > longestName.title.length){
        longestName = book;
    }
    if(book.authors.length === 2){
        twoAuthors[twoAuthors.length] = book;
    }
    if(book.authors.length === 1){
        oneAuthor[oneAuthor.length] = book;
    }
}

console.log(longest);
console.log(moreGenre);
console.log(longestName);
console.log(twoAuthors);
console.log(oneAuthor);