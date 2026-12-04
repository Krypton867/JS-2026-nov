// ВСЕ ЗРОБИТИ СТРІЛОЧНИМИ ФУНКЦІЯМИ!
// - створити функцію яка обчислює та повертає площу прямокутника зі сторонами а і б

const areaRectangle = (a, b) => a * b;


// - створити функцію яка обчислює та повертає площу кола з радіусом r

const areaCircle = r => Math.PI * r * r;


// - створити функцію яка обчислює та повертає площу циліндру висотою h, та радіутом r

const areaCylinder = (r, h) => 2 * Math.PI * r * r + 2 * Math.PI * h * r;


// - створити функцію яка приймає масив та виводить кожен його елемент

const iterator = arr => {
    for (let i = 0; i < arr.length; i++){
        console.log(arr[i]);
    }
};


// - створити функцію яка створює параграф з текстом. Текст задати через аргумент

const paragraph = text => {
    document.write(`<p>${text}</p>`);
};


// - створити функцію яка створює ul з трьома елементами li. Текст li задати через аргумент всім однаковий

const list = text => {
    document.write(`<ul>
    <li>${text}</li>
    <li>${text}</li>
    <li>${text}</li>
    </ul>`);
};


// - створити функцію яка створює ul з трьома елементами li. Текст li задати через аргумент всім однаковий. Кількість li визначається другим аргументом, який є числовим (тут використовувати цикл)

const flexibleList = (text, times= 3) => {
    document.write(`<ul>`);
    for (let i = 0; i < times; i++){
        document.write(`<li>${text}</li>`);
    }
    document.write(`</ul>`);
};


// - створити функцію яка приймає масив примітивних елементів (числа,стрінги,булеві), та будує для них список

const listBuilder = arr => {
    document.write(`<ul>`);
    for (let i = 0; i < arr.length; i++){
        document.write(`<li>${arr[i]}</li>`);
    }
    document.write(`</ul>`);
};


// - створити функцію яка приймає масив об'єктів з наступними полями id,name,age , та виводить їх в документ. Для кожного об'єкту окремий блок.

const objectWriter = arr => {
    for (let i = 0; i < arr.length; i++){
        document.write(`<div>
        ID: ${arr[i].id}
        NAME: ${arr[i].name}
        AGE: ${arr[i].age}
        </div>`);
    }
};


// - створити функцію яка повертає найменьше число з масиву

const min = arr => {
    let min = arr[0];
    for (let i = 1; i < arr.length; i++){
        if(arr[i] < min){
            min = arr[i];
        }
    }
    return min;
};


// - створити функцію sum(arr)яка приймає масив чисел, сумує значення елементів масиву та повертає його. Приклад sum([1,2,10]) //->13

const sum = arr => {
    let sum = 0;
    for (let i = 0; i < arr.length; i++){
        sum += arr[i];
    }
    return sum;
};


// - створити функцію swap(arr,index1,index2). Функція міняє місцями заняення у відаовідних індексах
// Приклад  swap([11,22,33,44],0,1) //=> [22,11,33,44]

const swap = (arr, index1, index2) => {
    let t = arr[index1];
    arr[index1] = arr[index2];
    arr[index2] = t;
    return arr;
};


// - Написати функцію обміну валюти exchange(sumUAH,currencyValues,exchangeCurrency)
// Приклад exchange(10000,[{currency:'USD',value:40},{currency:'EUR',value:42}],'USD') // => 250

const exchange = (sumUAH, currencyValues, exchangeCurrency) => {
    for(let currency of currencyValues){
        if(currency.currency === exchangeCurrency && currency.value !== 0){
            return sumUAH / currency.value;
        }
    }
};