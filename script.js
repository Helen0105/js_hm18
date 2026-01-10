// 1
console.log(1);

const itemRef = document.querySelectorAll(".item");
console.log(`У списку ${itemRef.length
} категорії.`);

itemRef.forEach((item)=>{
    const titleRef = item.querySelector("h2");
    const elemRef = item.querySelectorAll("li");
    console.log(`
        Категорія:${titleRef.textContent}
        Кількість елементів: ${elemRef.length}
        `);
})

// 2 


const ingredients = [
 'Картопля',
 'Гриби',
 'Часник',
 'Помідори',
 'Зелень',
 'Приправи',
];

const itemsRef = document.getElementById("ingredients")
const items = ingredients.map((item)=>{
    const itemEl = document.createElement("li");
    itemEl.textContent = item;
    return itemEl
})
itemsRef.append(...items)

