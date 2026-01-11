// 1
console.log("1ex");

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
console.log("2ex");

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

// 3
console.log("3ex ");

const images = [
 {
  url:
   'https://images.pexels.com/photos/140134/pexels-photo-140134.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  alt: 'White and Black Long Fur Cat',
 },
 {
  url:
   'https://images.pexels.com/photos/213399/pexels-photo-213399.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  alt: 'Orange and White Koi Fish Near Yellow Koi Fish',
 },
 {
  url:
   'https://images.pexels.com/photos/219943/pexels-photo-219943.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
  alt: 'Group of Horses Running',
 },
];

const galleryRef = document.getElementById('gallery');
const galleryItems = images.map(({ url, alt }) => {
  const li = document.createElement('li');
  const img = document.createElement('img');
  img.src = url;
  img.alt = alt;
  img.width = 300;
  img.height = 200;
  li.appendChild(img);
  return li;
});

galleryRef.append(...galleryItems);


