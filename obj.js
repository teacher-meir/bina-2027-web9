// אין מחלקה
// אוביקט ליטרלי
// הכל ציבורי - public
const user1 = {
    name: 'chani',
    password: '1234',
    password: '1111',
    age: 20,
    address: {
        city: 'bb',
        street: 'r akiva',
        num: 30,
    }
};

// alert(user1); // [object Object]
console.log(user1);
console.log('password', user1.password); // password 1111

// במקום פונקציה בונה
// פונקציה שמחזירה אוביקט
// האוביקט מתחיל באותה שורה של הריטרן או ששמים סוגריים - auto semi-colon
const createNewUser = (username, password, street, num) => {
    return (
        {
            name: username,
            password, // password: password
            age: 10,
            address: {
                city: 'bb',
                street,
                num: num,
            }
        });
};

const user2 = createNewUser('dani', 1111111);
user2.Password = 20; // אם לא קיים, יוצר תכונה חדשה
delete user2.address; // יימחק את הכתובת של המשתמש הנוכחי
console.log(user2);

function addAge(age) {
    // user2.age++;
    alert(age + 1)
}

const printUser = myUser => {
    const card = `<div style="color: ${myUser.age > 10 ? 'red' : 'blue'}">
        <h2>${myUser.name}</h2>
        <p>${myUser.password}</p>
        <p>${myUser.age}</p>
        <button onclick="addAge(${myUser.age})">+1</button>
    </div>`;

    document.body.innerHTML += card;
};

// printUser(user1)
printUser(user2)
// printUser(user1)