//Напиши скрипт, який об'єднує всі елементи массива в один рядок. Елементів може бути довільна кількість. Нехай елементи массива в рядку будут розділені комою.

const friends = ["mango", "poly", "kiwi", "ajax"];

let str = "";

// 👉 Спочатку через for

// for (const friend of friends) {
//   const allFriends = friend.join(" ");
//   console.log(allFriends);
// }
let answer0 = "";
for (let i = 0; i <= friends.length - 1; i++) {
  answer0 += friends[i] + " ";
}
console.log(answer0);
// 👉 Потім через join()

const answer = friends.join(" ");

console.log(answer);

// 2. Працюємо з колекцією карток в trello. Метод splice() (можна використати інші методи)

const carts = ["cart-1", "cart-2", "cart-3", "cart-4", "cart-5"];

// const cartToRemove = "cart-3";

// const cartToInset = "cart-6";

// const cartToUpdate = "cart-4";

console.log(carts);

carts.splice(2, 1);
console.log(carts);

carts.splice(carts.length, 0, "cart-6");
console.log(carts);

carts.splice(3, 1, "картка-4");
console.log(carts);
