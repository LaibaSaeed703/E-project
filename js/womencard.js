let products = [
    {id : 1,name:"Classic Red Handbag", description:"Stylish shiny bag with a sleek design, perfect for parties and outings", price:"3,999", img:"IMAGES/bag1.jpg", category: "Dior"},
    {id : 2,name:"Beige Handbag", description:"Simple and elegant bag, perfect for daily use and casual style", price:"3,499", img:"IMAGES/bag 2.jpg", category: "Gucci"},
    {id : 3,name:"Chain Strap Shoulder Bag", description:"Stylish beige bag with gold chain, perfect for daily & formal use", price:"4,500", img:"IMAGES/bag 3.jpg", category: "Chanel"},
    {id : 4,name:"Classic Leather Handbag", description:"Elegant black handbag with gold lock, perfect for a classy everyday look", price:"5,200", img:"IMAGES/bag 4.jpg", category: "Dior"},
    {id : 5,name:"Elegant Black Shoulder Handbag", description:"Sleek black shoulder bag with gold chain detail, perfect for a classy everyday look.", price:"2,499", img:"IMAGES/bag 5.jpg", category: "Gucci"},
    {id : 6,name:"Chic Two-Tone Top Handle Bag", description:"Elegant two-tone handbag with scarf detail and gold lock, perfect for a classy look", price:"3,199", img:"IMAGES/bag 6.jpg", category: "Chanel"},
    {id : 7,name:"Elegant Beige Chain Handbag", description:"A classy beige handbag with a gold chain strap, perfect for any occasion.", price:"9,500", img:"IMAGES/bag 7.jpg", category: "Dior"},
    {id : 8,name:"Minimal White Chain Bag", description:"A sleek white bag with a bold chain handle, perfect for a modern look.", price:"8,800", img:"IMAGES/bag 8.jpg", category: "Gucci"},
    {id : 9,name:"Cute Mini Tote Bag", description:"A stylish mini tote with a cute charm and sturdy handle, perfect for daily use.", price:"7,500", img:"IMAGES/bag 9.jpg", category: "Chanel"},
    {id : 10,name:"Classic Cream Tote Bag", description:"A simple and elegant cream tote with a spacious design, perfect for daily use.", price:"9,200", img:"IMAGES/bag 10.jpg", category: "Dior"},
    {id : 11,name:"Elegant Taupe Handbag", description:"A refined taupe handbag with a sleek design and gold detail, perfect for a classy look", price:"9,800", img:"IMAGES/bag 11.jpg", category: "Gucci"},
    {id : 12,name:"Chic White Scarf Handbag", description:"A stylish white handbag with a printed scarf detail, perfect for a trendy look.", price:"9,200", img:"IMAGES/bag 12.jpg", category: "Chanel"},
    {id : 13,name:"Luxury Pearl Clutch Bag", description:"A unique pearl-style clutch with a soft sculpted design, perfect for elegant events.", price:"10,500", img:"IMAGES/bag 13.jpg", category: "Dior"},
    {id : 14,name:"Minimal Beige Clutch", description:"A sleek beige clutch with a simple design, perfect for a modern elegant look.", price:"8,700", img:"IMAGES/bag 14.jpg", category: "Gucci"},
    {id : 15,name:"Classic Tan Mini Bag", description:"A sleek tan mini bag with a structured design, perfect for a chic everyday look", price:"8,900", img:"IMAGES/bag 15.jpg", category: "Chanel"},
    {id : 16,name:"Chic White Mini Satchel", description:"A stylish white mini satchel with textured design and gold accents, perfect for a trendy look", price:"9,300", img:"IMAGES/bag 16.jpg", category: "Dior"},
    {id : 17,name:"Cute Pastel Bow Handbag", description:"A soft pastel handbag with bow details and a cute charm, perfect for a stylish look", price:"8,600", img:"IMAGES/bag 17.jpg", category: "Gucci"},
    {id : 18,name:"Elegant Beaded Shoulder Bag", description:"A chic brown shoulder bag with stylish bead detailing, perfect for a classy look.", price:"9,400", img:"IMAGES/bag 18.jpg", category: "Chanel"},
    {id : 19,name:"Minimal White Flap Bag", description:"A clean white flap bag with a sleek design, perfect for a soft elegant look", price:"8,500", img:"IMAGES/bag 19.jpg", category: "Dior"},
    {id : 20,name:"Elegant Ivory Handbag", description:"A refined ivory handbag with a structured shape, perfect for a classy everyday look", price:"9,700", img:"IMAGES/bag 20.jpg", category: "Gucci"},
    {id : 21,name:"Classic Brown Scarf Tote", description:"A stylish brown tote with a scarf detail, perfect for a chic everyday look.", price:"9,300", img:"IMAGES/bag 21.jpg", category: "Chanel"},
    {id : 22,name:"Elegant Taupe Classic Bag", description:"A simple taupe handbag with a clean design, perfect for a timeless classy look.", price:"9,200", img:"IMAGES/bag 22.jpg", category: "Dior"},
    {id : 23,name:"Elegant Black Scarf Handbag", description:"A classy black handbag with a scarf-wrapped handle, perfect for a bold elegant look.", price:"10,200", img:"IMAGES/bag 23.jpg", category: "Gucci"},
    {id : 24,name:"Minimal Beige Handbag", description:"A simple beige handbag with a clean design, perfect for an elegant everyday look", price:"8,800", img:"IMAGES/bag 24.jpg", category: "Chanel"},
    {id : 25,name:"Modern Brown Crescent Bag", description:"A unique crescent-shaped brown bag with a bold gold handle, perfect for a statement look", price:"10,800", img:"IMAGES/bag 25.jpg", category: "Dior"},
    {id : 26,name:"Elegant Olive Crossbody Bag", description:"A sleek olive handbag with a structured design and strap, perfect for a modern classy look.", price:"9,600", img:"IMAGES/bag 26.jpg", category: "Gucci"},
    {id : 27,name:"Cute Daisy Mini Handbag", description:"A charming mini handbag with a floral charm and dual-tone design, perfect for a cute look.", price:"8,700", img:"IMAGES/bag 27.jpg", category: "Chanel"},
    {id : 28,name:"Classic Maroon Handbag", description:"A stylish maroon handbag with a soft textured finish, perfect for an elegant everyday look.", price:"9,900", img:"IMAGES/bag 28.jpg", category: "Dior"},
    {id : 29,name:"Trendy Mini Handle Bag", description:"A stylish mini bag with a sleek design and modern look, perfect for everyday use.", price:"8,300", img:"IMAGES/bag 29.jpg", category: "Gucci"},
    {id : 30,name:"Luxury 4-Piece Beige Bag Set", description:"A stylish 4-piece quilted bag set with chain details, perfect for a complete elegant look", price:"12,700", img:"IMAGES/bag 30.jpg", category: "Chanel"},
    {id : 31,name:"Modern Ring Handle Clutch", description:"A unique clutch with a sleek body and bold ring handle, perfect for a chic look.", price:"9,000", img:"IMAGES/bag 31.jpg", category: "Dior"},
    {id : 32,name:"Classic Brown Shoulder Tote", description:"A stylish brown tote with a soft texture and scarf detail, perfect for a chic everyday look.", price:"9,400", img:"IMAGES/bag 32.jpg", category: "Gucci"},
    {id : 33,name:"Chic Blue Shoulder Bag", description:"A sleek blue shoulder bag with a slim design, perfect for a modern stylish look.", price:"8,400", img:"IMAGES/bag 33.jpg", category: "Chanel"},
    {id : 34,name:"Cute Heart Detail Handbag", description:"A charming handbag with a heart design and soft colors, perfect for a cute stylish look.", price:"8,900", img:"IMAGES/bag 34.jpg", category: "Dior"},
    {id : 35,name:"Elegant Mini Top Handle Bag", description:"A sleek and classy mini bag with a refined gold detail, perfect for an elegant everyday look.", price:"3,950", img:"IMAGES/bag 35.jpg", category: "Gucci"},
    {id : 36,name:"Cute Knot Handle Shoulder Bag", description:"A soft pastel bag with a trendy knot handle and adorable charm detail, perfect for a cute everyday look.", price:"4,250", img:"IMAGES/bag 36.jpg", category: "Chanel"},
    {id : 37,name:"Chic Pink Top Handle Bag", description:"A stylish mini bag with a sleek gold accent and structured shape, perfect for a polished everyday look", price:"8,400", img:"IMAGES/bag 37.jpg", category: "Dior"},
    {id : 38,name:"Luxury Quilted Chain Handbag", description:"A premium quilted bag with elegant gold chain detailing, perfect for a classy and sophisticated look.", price:"5,000", img:"IMAGES/bag 38.jpg", category: "Gucci"},
    {id : 39,name:"Elegant Braided Handle Handbag", description:"A stylish structured bag with a unique braided detail and gold accent, perfect for a modern chic look.", price:"5,200", img:"IMAGES/bag 39.jpg", category: "Chanel"},
    {id : 40,name:"Classic Tote Bag with Wallet Set", description:"A spacious and elegant tote paired with a matching mini wallet, perfect for everyday style and convenience", price:"5,200", img:"IMAGES/bag 40.jpg", category: "Dior"}
];

const container = document.getElementById("women_card");

function renderData(data) {
    if (!container) return;
    container.innerHTML = "";
    data.forEach(product => {
        container.innerHTML += `
        <div class="card">
            <img src="${product.img}">
            <h2>${product.name}</h2>
            <h4>${product.description}</h4>
            <p>Rs:${product.price}</p>
            <div>
            <a href="womenDetailPage.html?id=${product.id}"><button>Details</button></a>
            <a href="NexTag Document.docx" download><button>Download</button></a>
            </div>
        </div>`;
    });
}

renderData(products);

window.filterData = function(category) {
    const buttons = document.querySelectorAll('.filter_products .btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if(category === "All"){
        renderData(products);
    } else {
        const filteredProducts = products.filter(p => p.category === category);
        renderData(filteredProducts);
    }
}