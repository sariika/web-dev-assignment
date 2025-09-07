let product =[
    {
    id:0,
    image:'images/book/kingw.jpeg',
    title:'king of wrath',
    price:11,
    desc:'king of sins book 1 by Ana haung',

    },
    {
    id:1,
    image:'images/book/kingp.jpeg',
    title:'king of pride',
    price:9,
    desc:'king of sins book 2 by Ana haung',

    },
    {
    id:2,
    image:'images/book/kingofgreed.jpeg',
    title:'king of greed',
    price:10,
    desc:'king of sins book 3 by Ana haung',
    },
    {
    id:3,
    image:'images/book/tfp.jpeg',
    title:'the final print',
    price:11,
    desc:'The dream land Series book1 by Lauren Asher',
    },
    {
    id:4,
    image:'images/book/finaloffer.jpeg',
    title:'final offer',
    price:12,
    desc:'The Dreamland Series by Lauren Asher',
    },
    {
    id:5,
    image:'images/book/tg.jpeg',
    title:'Twisted Games',
    price:11,
    desc:'Twisted series book 2',
    },
    {
    id:6,
    image:'images/book/tli.jpeg',
    title:'twisted lies',
    price:14,
    desc:'twisted series book 4 by Ana Haung,',
    },
    {
    id:7,
    image:'images/book/th.jpeg',
    title:'twisted hate',
    price:15,
    desc:'Twisted Series book 3 by Ana haung',
    },
];

const categories = [...new Set(product.map((item)=>
    {return item}))]
    let i=0;
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('root').innerHTML = categories.map((item) => {
        var { image, title, price } = item;
        return (
            `<div class='box'>
                <div class='img-box'>
                    <img class='images' src='${image}'></img>
                </div>
                <div class='bottom'>
                    <p>${title}</p>
                    <h2>$ ${price}.00</h2>
                    <button onclick='addtocart(${i++})'>Add to cart</button>
                </div>
            </div>`
        );
    }).join('');
});

var cart = [];

function addtocart(a) {
    cart.push({...categories[a]});
    displaycart();
}

function delElement(a) {
    cart.splice(a, 1);
    displaycart();
}

function displaycart() {
    let j = 0, total = 0;
    const cartItemElement = document.getElementById("cartItem");
    const countElement = document.getElementById("count");
    const totalElement = document.getElementById("total");

    if (cart.length === 0) {
        cartItemElement.innerHTML = "Your cart is empty";
        totalElement.innerHTML = "$ 0.00";
    } else {
        cartItemElement.innerHTML = cart.map((items) => {
            var { image, title, price } = items;
            total += price;
            return (
                `<div class='cart-item'>
                    <div class='row-img'>
                        <img class='rowimg' src='${image}'>
                    </div>
                    <p style='font-size:12px;'>${title}</p>
                    <h2 style='font-size: 15px;'>$ ${price}.00</h2>
                    <i class='fa-solid fa-trash' onclick='delElement(${j++})'></i>
                </div>`
            );
        }).join('');

        totalElement.innerHTML = `$ ${total}.00`;
    }

    countElement.innerHTML = cart.length;
}


function checkout(){
    let x = 5; // Shipping cost
    let y = parseFloat(document.getElementById("total").innerHTML.substring(2)); // Extract numerical value from total
    let z = x + y; // Calculate total including shipping
    
    if(cart.length ===0){
         cartItemElement.innerHTML = "Your cart is empty";
         checkoutElement.innerHTML = "$ 0.00";
    }
    else{
         document.getElementById('checkout').innerHTML = `$ ${z}.00`; // Update checkout element with the total including shipping
        
        
    }
   
}
