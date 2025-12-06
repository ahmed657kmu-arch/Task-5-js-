const products = [
    { name: "Laptop", category: "Electronics", price: 25000, inStock: true, rating: 4.7 },
    { name: "Smartphone", category: "Electronics", price: 15000, inStock: false, rating: 4.2 },
    { name: "Smart Watch", category: "Electronics", price: 900, inStock: true, rating: 4.5 },
    { name: "Headphones", category: "Electronics", price: 800, inStock: true, rating: 3.9 },
    { name: "T-shirt", category: "Clothing", price: 350, inStock: true, rating: 4.1 },
    { name: "Sneakers", category: "Clothing", price: 900, inStock: false, rating: 4.6 },
    { name: "Jacket", category: "Clothing", price: 1200, inStock: true, rating: 4.8 },
    { name: "Backpack", category: "Accessories", price: 500, inStock: true, rating: 4.3 },
    { name: "Sunglasses", category: "Accessories", price: 700, inStock: false, rating: 3.7 },
];

//const filterProduct=products.filter((product) => product.inStock && product.price >1000 && product.rating >=4.5 && (product.category&& product.price >5000&& product.category.inStock))







const filterProductinstock=products.filter((product) => product.inStock);

const filterProductPrice= products.filter((product)=> product.price < 1000 && product.inStock);

const filterProductRating= products.filter((product)=> product.rating >=4.5);

const filterProductElectronic= products.filter((product)=>product.category==="Electronics" && product.price < 5000 && product.inStock);



console.log("🟢 المنتجات المتوفره:"); 
for (const product of filterProductinstock){
    console.log(`✅ ${product.name}  -  ${product.price} EGP -  ⭐ ${product.rating}`);
}

console.log("");


console.log("🟢 المنتجات الارخص من 1000:"); 
for (const product of filterProductPrice){
    console.log(`✅ ${product.name}  -  ${product.price} EGP -  ⭐ ${product.rating}`);
}

console.log("");

console.log("🟢 المنتجات ذات التقييم العالي:"); 
for (const product of filterProductRating){
    console.log(`✅ ${product.name}  -  ${product.price} EGP -  ⭐ ${product.rating}`);
}

console.log("");

console.log("🟢 الكترونيات اقل من 5000:"); 
for (const product of filterProductElectronic){
    console.log(`✅ ${product.name}  -  ${product.price} EGP -  ⭐ ${product.rating}`);
}

