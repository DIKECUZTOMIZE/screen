console.log(React);
console.log(document);
let box = document.createElement("div");
box.setAttribute("class", "box1");
let root = document.getElementById("root");
 root.append(box);

 let box1= document.querySelector('.box1');
console.log(box1)
box1.style.backgroundColor='red' 