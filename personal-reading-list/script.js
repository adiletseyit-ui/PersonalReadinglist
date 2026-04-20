let body = document.querySelector("body");
let container = document.querySelector(".container");
let bookshelf = document.querySelector(".bookshelf");
let header = document.querySelector("header");
let maininfo = document.querySelector(".maininfo");
let cards = document.querySelector(".cards");
let reading = document.querySelector(".reading");
let btn = document.querySelector("button");
let righttt = document.querySelector("righttt");
let lupa = document.querySelector(".lupa");
let luka = document.querySelector(".luka");

body.style.backgroundColor = "#f5f0eb";
body.style.margin = "0";

container.style.display = "flex";

bookshelf.style.width = "240px";
bookshelf.style.backgroundColor = "#faf7f4";
bookshelf.style.minHeight = "100vh";
bookshelf.style.padding = "20px";
bookshelf.style.display = "flex";
bookshelf.style.flexDirection = "column";
bookshelf.style.justifyContent = "space-between";

lupa.style.width = "40px";
luka.style.width = "40px";

header.style.display = "flex";
header.style.alignItems = "center";
header.style.padding = "15px 30px";
header.style.backgroundColor = "white";

maininfo.style.padding = "30px";
maininfo.style.flex = "1";

reading.style.display = "flex";
reading.style.alignItems = "center";
reading.style.gap = "15px";
reading.style.marginBottom = "20px";

btn.style.padding = "8px 15px";
btn.style.border = "1px solid gray";
btn.style.backgroundColor = "white";
btn.style.marginLeft = "auto";

cards.style.display = "grid";
cards.style.gridTemplateColumns = "repeat(3, 1fr)";
cards.style.gap = "20px";
