const url = "https://jsonplaceholder.typicode.com/users";

fetch(url)
.then(response => response.json())
.then(users =>{
    const upperCaseUsernames = users.map(user => user.username.toUpperCase());

    console.log(upperCaseUsernames);

})

.catch(error => console.error("Error",error));




// 2. API Task - Expensive Products

const link = " https://fakestoreapi.com/products";

fetch(link)
.then(response => response.json())
.then(products => {

    const expensiveProducts = products.filter(product => product.price> 100);

    console.log(expensiveProducts);
    
})
.catch(error => console.error("Error",error));




// 3. Date Concept Task - Digital Clock

let now = new Date();

let hours = now.getHours();
let minutes = now.getMinutes();
let seconds = now.getSeconds();

console.log(hours+ ":" + minutes + ":"+ seconds);


// 4. String Concept Task - Username Checker
 

let name = "  Surya Narayanan  ";


let trimmedName = name.trim();

let upperName = trimmedName.toUpperCase();


let check = upperName.includes("NARAYANAN");

console.log(upperName);
console.log(check);



// 5. Array Concept Task - Student Rank System


let marks = [450, 300, 700, 200, 900];


marks.sort((a,b) => b-a);

let topMarks = marks.slice(0,3);



console.log(topMarks);














