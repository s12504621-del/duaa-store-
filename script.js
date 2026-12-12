let products = [
    {name:"abaya", price:150, image:"abaya velvet roses.jpeg"},
    {name:"jalbab", price:150, image:"jalbab.jpeg"},
    {name:"abaya", price:150, image:" burgundy abaya velvet.jpeg"},
    {name:"abaya", price:150, image:"front trim velvet abaya.jpeg"},

]

let $shope = document.querySelector("#shope")
let $card = document.createElement("div")
$card.classList.add("card")
$shope.appendChild($card)
let $img = document.createElement("img")
$img.setAttribute("src", products [0].image)
$img.setAttribute("alt", products [0].name)
$card.appendChild($img)
let $name = document.createElement("h5")
$name.innerText = products[0].name
$card.appendChild($name)

let $price = document.createElement("p")
$price.innerText = products[0].price
$card.appendChild($price)
