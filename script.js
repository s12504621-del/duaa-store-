let products = [
    {name:"عباية قطعتين", price:150, image:"images/abaya2.jpeg", category:"عبايات قطعتين",},
    {name:"عباية مخمل", price:150, image:"images/front trim velvet abaya.jpeg", category:"عبايات مخمل",},
    {name:"جلباب",price:150, image:"images/Jalbab.jpeg", category:"جلابيب",},
]

//  سلة المشتريات فارغة
let cart = [];

// العنصار المطلوبمة من وربطها بj.s HTML
let $shop  = document.querySelector("#shop");
let $count = document.querySelector("#count");
let $total = document.querySelector("#total");

//  عرض اي قائمة المنتجات وحذف الكود القديم قبل وضع العناصر الجديدة
function showProducts(list){
  $shop.innerHTML = "";     
                   // clear the old cards first
  for (let i = 0; i < list.length; i++) {
    let product = list[i];
 
    let $card = document.createElement("div");
    $card.classList.add("card");

let $img = document.createElement("img");
$img.setAttribute("src", product.image);
$img.setAttribute("alt", product.name);

let $name = document.createElement("h3");
$name.innerText = product.name;

let $price = document.createElement("p");
 $price.innerText = products[i].price + " ₪";

 let $btn = document.createElement("button");
    $btn.innerText = "Add to cart";

    $btn.addEventListener("click", function () {
      cart.push(product);
      $count.innerText = cart.length;

      let total = 0;
      for (let j = 0; j < cart.length; j++) {
        total = total + cart[j].price;
      }
      $total.innerText = "Total: " + total + " ₪";
    });

    $card.appendChild($img);
    $card.appendChild($name);
    $card.appendChild($price);
    $shop.appendChild($card);
}
}

 // عرض جميع المنتجات لما الصفحة تفتح
showProducts(products);

// فلترة المنتجات حسب الفئة واعادة عرضها
function filterBy(category) {
  let filtered = [];
  for (let i = 0; i < products.length; i++) {
    if (products[i].category === category) {
      filtered.push(products[i]);
   }
  }
  showProducts(filtered);
}

// ربط ازرار الفلتر
let $allBtn = document.querySelector("#allBtn");
let $twoPieceBtn = document.querySelector("#twoPieceBtn");
let $velvetBtn = document.querySelector("#velvetBtn");
let $jalbabBtn = document.querySelector("#jalbabBtn");

$allBtn.addEventListener("click", function () {
  showProducts(products);
});

$twoPieceBtn.addEventListener("click", function () {
  filterBy("عبايات قطعتين");
});
$velvetBtn.addEventListener("click", function () {
  filterBy("عبايات مخمل");
});
$jalbabBtn.addEventListener("click", function () {
  filterBy("جلابيب");
});


//البحث
let $search = document.querySelector("#search");

$search.addEventListener("input", function () {
  let text = $search.value.toLowerCase();
  let filtered = [];
  for (let i = 0; i < products.length; i++) {
    let name = products[i].name.toLowerCase();
    if (name.includes(text)) {
      filtered.push(products[i]);
    }
  }
  showProducts(filtered);
});