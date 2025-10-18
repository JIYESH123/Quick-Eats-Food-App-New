const biryaniData = [
    {
        "id": 1,
        "name": "Hyderabadi Chicken Biryani",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4RFdQOjfWYB-KGZ-RV3fvu2iAYv6AHT6E0Q&s",
        "price": 250,
        "description": "Spicy chicken dum biryani from Hyderabad with saffron rice.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 2,
        "name": "Lucknowi Mutton Biryani",
        "image": "https://images.archanaskitchen.com/images/recipes/indian/main-course/indian-rice-recipes/biryani-recipes/LUCKNOWI_MURG_BIRYANI_AWADHI_CHICKEN_BIRYANI_108e6d719d.jpg",
        "price": 300,
        "description": "Royal Awadhi biryani with aromatic mutton and subtle spices.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 3,
        "name": "Kolkata Chicken Biryani",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStvdZv9-9AK9epWA8duL-7yJYrvMJHvveDjQ&s",
        "price": 240,
        "description": "Mildly spiced biryani with potatoes and boiled eggs.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 4,
        "name": "Ambur Mutton Biryani",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_h9F8EeCBMIl4HBDCYoEGekUK1a80S4JdvQ&s",
        "price": 260,
        "description": "Tamil Nadu's spicy seeraga samba mutton biryani.",
        "category": "non-veg",
        "type": "mutton"
    },
    {
        "id": 5,
        "name": "Thalassery Chicken Biryani",
        "image": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhz-OrQJZQFgT4mT9bYzQNreTj3TZ4THiKmpxzD7C8zFvXdwjuYXYOifINAz4TCSnnDeVzr7E5hLZzo19ISMOrn5O1xR3ltHgztoKRQ7CmUw_TXLUjTCBv8xIM_qAV42fPMJUeHnLgqZiw/s1600/z15.jpg",
        "price": 230,
        "description": "Kerala-style biryani with short-grain rice and chicken.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 6,
        "name": "Paneer Biryani",
        "image": "https://www.indianhealthyrecipes.com/wp-content/uploads/2023/02/paneer-biryani-recipe.jpg",
        "price": 200,
        "description": "Vegetarian biryani with spiced paneer and basmati rice.",
        "category": "veg"
    },
    {
        "id": 7,
        "name": "Egg Biryani",
        "image": "https://palatesdesire.com/wp-content/uploads/2022/05/Egg-biryani-recipe@palates-desire.jpg",
        "price": 180,
        "description": "Biryani with boiled eggs and flavorful masala.",
        "category": "non-veg"
    },
    {
        "id": 8,
        "name": "Fish Biryani",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLy9fb8GvwXrv0RxczufvyOniy5w4meEuMWg&s",
        "price": 270,
        "description": "Delicate fish chunks cooked with aromatic rice.",
        "category": "non-veg",
        "type": "egg"
    },
    {
        "id": 9,
        "name": "Prawn Biryani",
        "image": "https://images.slurrp.com/prod/recipe_images/transcribe/main%20course/Prawn-Biryani.webp",
        "price": 280,
        "description": "Coastal-style biryani with juicy prawns and herbs.",
        "category": "non-veg"
    },
    {
        "id": 10,
        "name": "Mughlai Chicken Biryani",
        "image": "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/Mughlai_Biryani.webp",
        "price": 260,
        "description": "Creamy Mughlai biryani with rich chicken gravy.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 11,
        "name": "Veg Biryani",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl6HgRVScYa5FcYAoLCdWgngYMZmglM1z7Aw&s",
        "price": 190,
        "description": "Classic vegetable biryani with saffron and spices.",
        "category": "veg"
    },
    {
        "id": 12,
        "name": "Chicken 65 Biryani",
        "image": "https://146257075.cdn6.editmysite.com/uploads/1/4/6/2/146257075/NMM5BSUGJK3WOLQ5I4FPBSZ3.jpeg",
        "price": 250,
        "description": "Fusion biryani topped with spicy Chicken 65 pieces.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 13,
        "name": "Chettinad Mutton Biryani",
        "image": "https://static.toiimg.com/thumb/53239841.cms?width=1200&height=900",
        "price": 290,
        "description": "Fiery biryani made with Chettinad-style mutton curry.",
        "category": "non-veg",
        "type": "mutton"
    },
    {
        "id": 14,
        "name": "Beef Biryani",
        "image": "https://i.ytimg.com/vi/40k1FyEbHt0/sddefault.jpg",
        "price": 270,
        "description": "Deep-flavored biryani with marinated beef and rice.",
        "category": "non-veg",
        "type": "beef"
    },
    {
        "id": 19,
        "name": "Dindigul Chicken Biryani",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCEstTIva-ONJrhECQXUgp_aNoaNMSvOxf7w&s",
        "price": 240,
        "description": "Spicy Tamil Nadu biryani made with jeera samba rice.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 20,
        "name": "Afghani Biryani",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtq1LMxscQp4lQhhMe7-A0gsEKdPtvw-axVA&s",
        "price": 280,
        "description": "Mild biryani with creamy texture and raisins.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 21,
        "name": "Andhra Chicken Biryani",
        "image": "https://www.cookwithkushi.com/wp-content/uploads/2016/04/chicken_tikka_biryani_recipe_best_simple_easy-500x500.jpg",
        "price": 240,
        "description": "Spicy Andhra-style biryani with fiery chicken masala.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 22,
        "name": "Spicy Kerala Beef Biryani",
        "image": "https://www.alittlebitofspice.com/wp-content/uploads/2012/10/beef-biriyani-kerala-style-recipe.1024x1024-12.jpg",
        "price": 280,
        "description": "Traditional beef biryani with Kerala spices and coconut oil.",
        "category": "non-veg",
        "type": "beef"
    },
    {
        "id": 23,
        "name": "Mughlai Veg Biryani",
        "image": "https://images.slurrp.com/prod/recipe_images/transcribe/lunch/Mughlai-Vegetable-Biryani.webp?impolicy=slurrp-20210601&width=1200&height=900&q=75",
        "price": 200,
        "description": "Royal biryani with vegetables, dry fruits, and mild spices.",
        "category": "veg",
        "type": "veg"
    },
    {
        "id": 24,
        "name": "Hyderabadi Mutton Biryani",
        "image": "https://static.toiimg.com/thumb/53100174.cms?imgsize=224851&width=800&height=800",
        "price": 290,
        "description": "Dum-cooked biryani with spicy marinated mutton.",
        "category": "non-veg",
        "type": "mutton"
    },
    {
        "id": 25,
        "name": "Coastal Fish Biryani",
        "image": "https://ik.imagekit.io/iwcam3r8ka/prod/blog-header/202504/112cf7c4-957c-47b1-893e-5207e5a90891.jpg",
        "price": 270,
        "description": "Biryani with tender fish and coastal coconut masala.",
        "category": "non-veg",
        "type": "fish"
    },
    {
        "id": 26,
        "name": "Tomato Veg Biryani",
        "image": "https://www.yummytummyaarthi.com/wp-content/uploads/2014/02/1-1-500x500.jpg",
        "price": 180,
        "description": "Tangy biryani with fresh tomatoes and herbs.",
        "category": "veg",
        "type": "veg"
    },
    {
        "id": 27,
        "name": "Chicken Tikka Biryani",
        "image": "https://instamart-media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,h_960,w_960//InstamartAssets/Chicken_Tikka_Biryani.webp",
        "price": 260,
        "description": "Grilled chicken tikka layered with spiced basmati rice.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 28,
        "name": "Dindigul Mutton Biryani",
        "image": "https://cookdassets.imgix.net/t060tmczzmfw1pe3f4mpv7bwqsmx?w=250&auto=format%2Ccompress",
        "price": 275,
        "description": "Tamil-style mutton biryani with jeera samba rice.",
        "category": "non-veg",
        "type": "mutton"
    },
    {
        "id": 29,
        "name": "Cheesy Veg Biryani",
        "image": "https://i.ytimg.com/vi/AooiIMZQI4g/hqdefault.jpg",
        "price": 210,
        "description": "Fusion biryani with veggies and melted cheese.",
        "category": "veg",
        "type": "veg"
    },
    {
        "id": 30,
        "name": "Beef Keema Biryani",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEccG8nblfPH7m15Om1o38-6WSeXHK5_J1RQ&s",
        "price": 265,
        "description": "Spicy minced beef biryani cooked with ghee and spices.",
        "category": "non-veg",
        "type": "beef"
    },
    {
        "id": 31,
        "name": "Pepper Chicken Biryani",
        "image": "https://cdn.uengage.io/uploads/23764/image-9933-1728124502.jpg",
        "price": 250,
        "description": "Black pepper-flavored biryani with juicy chicken.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 32,
        "name": "Spinach Veg Biryani",
        "image": "https://i.ytimg.com/vi/M3M9dOh-mpw/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD15omJ0S-8WWGxE_4ydbB7kAeHcA",
        "price": 190,
        "description": "Green biryani made with spinach and Indian spices.",
        "category": "veg",
        "type": "veg"
    },
    {
        "id": 33,
        "name": "Nalli Mutton Biryani",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVzIfyefu5ZKmuzxhi6tjXcycABOK2s-6YZQ&s",
        "price": 310,
        "description": "Biryani made with flavorful mutton shank (nalli).",
        "category": "non-veg",
        "type": "mutton"
    },
    {
        "id": 34,
        "name": "Malabar Fish Biryani",
        "image": "https://assets.zeezest.com/images/PROD_ZZ%20SEO%20Image%20Resizing%2016%20-%202024-04-23T180347_1713875623325.jpg",
        "price": 280,
        "description": "Kerala Malabar-style biryani with king fish.",
        "category": "non-veg",
        "type": "fish"
    }
]
export default biryaniData;