const pizzaData = [
    {
        "id": 1,
        "name": "Spicy Chicken Veggie Pizza",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUyBApXGBXzNcqCR8B98YBuuioI0T7yqj-Ew&s",
        "price": 320,
        "description": "Loaded with spicy chicken chunks, fresh vegetables, and gooey cheese.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 2,
        "name": "Cheesy Chicken Delight",
        "image": "https://cdn.uengage.io/uploads/5/image-8624-1658409573.jpg",
        "price": 299,
        "description": "Creamy cheese and grilled chicken with bell peppers and onions.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 3,
        "name": "BBQ Chicken Veg Pizza",
        "image": "https://www.allrecipes.com/thmb/qZ7LKGV1_RYDCgYGSgfMn40nmks=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AR-24878-bbq-chicken-pizza-beauty-4x3-39cd80585ad04941914dca4bd82eae3d.jpg",
        "price": 340,
        "description": "BBQ sauce base with chicken, capsicum, onions, and extra cheese.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 4,
        "name": "Chicken Supreme Pizza",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9BmZ-mCKlvIcklzgOuIpLIsPbPhhM2bthnw&s",
        "price": 360,
        "description": "Succulent chicken, olives, sweet corn, onions, and cheese mix.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 5,
        "name": "Tandoori Chicken Pizza",
        "image": "https://chefadora.b-cdn.net/medium_1000529681_7684043161.jpg",
        "price": 330,
        "description": "Tandoori chicken pieces with mozzarella, tomatoes, and bell peppers.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 7,
        "name": "Mexican Chicken Veg Pizza",
        "image": "https://www.allrecipes.com/thmb/qZ7LKGV1_RYDCgYGSgfMn40nmks=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AR-24878-bbq-chicken-pizza-beauty-4x3-39cd80585ad04941914dca4bd82eae3d.jpg",
        "price": 350,
        "description": "Mexican spiced chicken, jalapenos, onions, and cheese.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 8,
        "name": "Chicken & Paneer Pizza",
        "image": "https://cdn.uengage.io/uploads/5/image-735185-1730099962.jpeg",
        "price": 340,
        "description": "Tender chicken and paneer cubes with capsicum and cheese.",
        "category": "non-veg",
        "type": "chicken"
    },

    {
        "id": 15,
        "name": "Chicken Corn Delight",
        "image": "https://tplpizza.orderz.in/uploads/restorants/8d3f10d2-7a38-488d-8240-b2c0e4a5ef63_large.jpg",
        "price": 325,
        "description": "Juicy chicken with sweet corn, cheese, and crunchy veggies.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 16,
        "name": "Pepper Chicken Pizza",
        "image": "https://i.redd.it/zyxwcde08f671.jpg",
        "price": 310,
        "description": "Pepper-seasoned chicken, mushrooms, capsicum, and cheese.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 18,
        "name": "Schezwan Chicken Pizza",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo1WZih7hztSckLIn6jMb4-a4k3tn1ZoI-nw&s",
        "price": 340,
        "description": "Schezwan-style spicy chicken, onions, bell peppers, and cheese.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 19,
        "name": "Creamy Chicken Veg Pizza",
        "image": "https://i0.wp.com/easyrecipesfromhome.com/wp-content/uploads/2013/02/Creamy-BBQ-Pizza.jpg",
        "price": 330,
        "description": "Creamy sauce base with chicken, spinach, and cheese.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 21,
        "name": "Veggie Delight Pizza",
        "image": "https://mrprabhu.in/uploads/products/202--1736798946.jpg",
        "price": 270,
        "description": "Loaded with capsicum, onions, sweet corn, tomatoes, and olives.",
        "category": "veg",
        "type": "veg"
    },
    {
        "id": 22,
        "name": "Farm Fresh Pizza",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDYnQUJ_ghXnYGdibAvHmPdsmRoEJ0MaM4Bw&s",
        "price": 260,
        "description": "A fresh mix of bell peppers, onions, mushrooms, and tomatoes.",
        "category": "veg",
        "type": "veg"
    },
    {
        "id": 23,
        "name": "Paneer Tikka Pizza",
        "image": "https://i.pinimg.com/564x/76/42/b9/7642b9241623cf0363eeff86b4ade51e.jpg",
        "price": 290,
        "description": "Spicy paneer cubes with capsicum, onion, and tomato.",
        "category": "veg",
        "type": "paneer"
    },
    {
        "id": 24,
        "name": "Mushroom Magic Pizza",
        "image": "https://static.vecteezy.com/system/resources/previews/049/139/376/non_2x/gourmet-pizza-with-grilled-chicken-mushroom-and-herbs-perfect-for-menus-food-blogs-social-media-and-advertisements-photo.jpg",
        "price": 275,
        "description": "Juicy mushrooms with black olives, sweet corn, and herbs.",
        "category": "veg",
        "type": "veg"
    },
    {
        "id": 25,
        "name": "Spicy Veg Supreme",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGsO8_BXeu1PTx2mLrb7OPazuxz4hJp273FQ&s",
        "price": 285,
        "description": "A spicy mix of jalapenos, olives, onions, and crunchy veggies.",
        "category": "veg",
        "type": "veg"
    },
    {
        "id": 26,
        "name": "Cheese Burst Pizza",
        "image": "https://cdn.dotpe.in/longtail/store-items/7885519/6oPcvMcG.jpeg",
        "price": 300,
        "description": "Overflowing with molten cheese inside and on top.",
        "category": "veg",
        "type": "cheese"
    },
    {
        "id": 28,
        "name": "Cheesy Garlic Pizza",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxww6TG7NvtyGb9puv8mXlOrHH5NJkY97UPg&s",
        "price": 290,
        "description": "Creamy cheese base with garlic seasoning and herbs.",
        "category": "veg",
        "type": "cheese"
    },
    {
        "id": 29,
        "name": "Four Cheese Classic",
        "image": "https://hips.hearstapps.com/hmg-prod/images/classic-cheese-pizza-recipe-2-64429a0cb408b.jpg?crop=0.8888888888888888xw:1xh;0,0",
        "price": 350,
        "description": "Mozzarella, cheddar, gouda, and feta on a crispy crust.",
        "category": "veg",
        "type": "cheese"
    },
    {
        "id": 30,
        "name": "Herb Cheese Pizza",
        "image": "https://images.getrecipekit.com/20220714181627-chicken-tikka-masala-pizza-low-res_1024x.webp?aspect_ratio=16:9&quality=90&",
        "price": 280,
        "description": "Mozzarella and cheddar topped with Italian herbs.",
        "category": "veg",
        "type": "cheese"
    },

]
export default pizzaData;