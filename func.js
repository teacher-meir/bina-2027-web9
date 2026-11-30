// אם שמים ערך ברירת מחדל
// מתחילים מהפרמטר האחרון
// כאילו העמסה
// 1.
function add1(x = 0, y = 0) {
    return x + y;
}
console.log(add1(10, 20));

// 2. פונקציה אנונימית
const add2 = function (x = 0, y = 0) {
    return x + y;
};
console.log(add2(10, 20));

// 3. פונקציה אנונימית - arrow/lambda
const add3 = (x = 0, y = 0) => {
    return x + y;
};
console.log(add3(10, 20));



function max(a, b, c) {
    return (a > b && a > c) ? a : (b > c && b > a) ? b : c;
}

// void אם לא החזרנו ערך
// undefined חוזר
function printHello(user = 'everyone') {
    console.log(`hello ${user}`);
    // return undefined
}

printHello('teacher'); // hello teacher
const ans = printHello('student'); // hello student
console.log(ans); // undefined

// ניתן לשלוח כל מספר של פרמטרים
// אם לא שלחנו - undefined
// אם שלחנו עודף - לא מתייחס
printHello(); // hello undefined

console.log(add1(10, 8, 9)); // 18
console.log(add1(10)); // NaN

// oveloading - אין העמסה


// function plus3(x) {
//     return x + 3;
// }

const plus3 = x => x + 3;
const square = x => x ** 2;

const calcRange = (func, from = 1, to = 10) => {
    // from = 1, to = 6, func = square
    for (let i = from; i <= to; i++) {
        const item = func(i); // square(i)
        console.log(item);
    }
};


calcRange(plus3, 1, 6) // 4 5 6 7 8 9
calcRange(square, 1, 6) // 1 4 9 16 25 36
calcRange(Math.sqrt, 1, 6) // 1 6
calcRange(plus3)  // 4 5 6 7 8 9 10 11 12 13
calcRange(x => x + 3)  // 4 5 6 7 8 9 10 11 12 13
calcRange(n => n + 10, 5) // 5 10