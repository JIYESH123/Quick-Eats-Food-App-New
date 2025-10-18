const menuData = [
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
    },
    {
        "id": 35,
        "name": "Classic Chicken Burger",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU3htWoajBvHMF3eUdfzlWLiy_RF_oVyLL6w&s",
        "price": 250,
        "description": "Juicy grilled chicken patty with lettuce, tomato, and creamy mayo.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 36,
        "name": "Paneer Tikka Burger",
        "image": "https://coox-new.s3.ap-south-1.amazonaws.com/images/d/dishes/Paneer%20Tikka%20Burger-undefined-dish-img.jpeg?v=1627296847405",
        "price": 200,
        "description": "Grilled paneer tikka patty with spicy mint chutney and crunchy veggies.",
        "category": "veg",
        "type": "paneer"
    },
    {
        "id": 37,
        "name": "BBQ Chicken Cheese Burger",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVSTASKJnL9cFqlQVpC-ihEgShWcNmrjeefg&s",
        "price": 280,
        "description": "Succulent BBQ chicken with cheddar cheese and caramelized onions.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 38,
        "name": "Veggie Delight Burger",
        "image": "https://5.imimg.com/data5/LX/TL/GLADMIN-27552342/veggie-delight-burger-500x500.png",
        "price": 180,
        "description": "Loaded with fresh vegetables, lettuce, and a tangy burger sauce.",
        "category": "veg",
        "type": "vegetable"
    },
    {
        "id": 39,
        "name": "Mutton Masala Burger",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPw_HvNLb680ifPmz93C_hQa-j_28eXaeBfg&s",
        "price": 320,
        "description": "Spicy Indian-style mutton patty with onion rings and masala mayo.",
        "category": "non-veg",
        "type": "mutton"
    },
    {
        "id": 40,
        "name": "Crispy Aloo Tikki Burger",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKvzSCjufOgzzPsJ0zvHgYA7s-wI66hd02dA&s",
        "price": 160,
        "description": "Crunchy potato patty with tamarind sauce and lettuce in a soft bun.",
        "category": "veg",
        "type": "potato"
    },
    {
        "id": 41,
        "name": "Spicy Fish Fillet Burger",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtQiXIgI5kOdRUWNkQhxKivGGB4tmXKxM8WA&s",
        "price": 300,
        "description": "Crispy fish fillet with spicy tartar sauce and iceberg lettuce.",
        "category": "non-veg",
        "type": "fish"
    },
    {
        "id": 42,
        "name": "Cheesy Corn Burger",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyQiGZKbFsGEhA08s6A-3w1LhQI670sfQyog&s",
        "price": 190,
        "description": "Sweet corn patty with cheese, mayo, and crunchy coleslaw.",
        "category": "veg",
        "type": "corn"
    },
    {
        "id": 43,
        "name": "Double Chicken Burger",
        "image": "https://cdn.uengage.io/uploads/6670/image-257742-1677054193.jpeg",
        "price": 350,
        "description": "Two layers of grilled chicken, smoky sauce, and cheese overload.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 44,
        "name": "Mushroom Melt Burger",
        "image": "https://groundbeefrecipes.com/wp-content/uploads/mushroom-swiss-burgers.jpg",
        "price": 210,
        "description": "Sautéed mushrooms with creamy cheese and grilled onions.",
        "category": "veg",
        "type": "mushroom"
    },

    {
        "id": 45,
        "name": "Kung Pao Chicken",
        "image": "https://www.onceuponachef.com/images/2018/05/Kung-Pao-Chicken-16-1200x1480.jpg",
        "price": 220,
        "description": "Spicy stir-fried chicken with peanuts, vegetables, and chili peppers.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 46,
        "name": "Vegetable Manchurian",
        "image": "https://i.ytimg.com/vi/xkMbJCtaaqA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDrMLgdijp9TJ92IUYugdtisp2tIw",
        "price": 180,
        "description": "Fried vegetable balls tossed in tangy Manchurian sauce.",
        "category": "veg",
        "type": "vegetarian"
    },
    {
        "id": 47,
        "name": "Schezwan Fried Rice",
        "image": "https://www.temptingtreat.com/wp-content/uploads/2022/09/DSC_1598-copy.jpg",
        "price": 200,
        "description": "Spicy fried rice cooked with vegetables and Schezwan sauce.",
        "category": "veg",
        "type": "rice"
    },
    {
        "id": 48,
        "name": "Chicken Hakka Noodles",
        "image": "https://i.ytimg.com/vi/J2v6Pwgy4Uk/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAs4D2DaKvDxhUBOwdHxv2PEUSTuw",
        "price": 210,
        "description": "Stir-fried noodles with chicken, vegetables, and Chinese sauces.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 49,
        "name": "Chili Paneer",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLL7ELazVbZPsu6A-qDZrMCtq9h6ZR8iMGMA&s",
        "price": 190,
        "description": "Crispy paneer tossed in a spicy and tangy chili sauce.",
        "category": "veg",
        "type": "paneer"
    },
    {
        "id": 50,
        "name": "Chicken Lollipop",
        "image": "https://ik.imagekit.io/iwcam3r8ka/prod/blog-header/202503/10e47cbf-7aa2-48db-8504-41a2ab47a999.jpg",
        "price": 230,
        "description": "Frenched chicken wings deep-fried and coated in spicy sauce.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 51,
        "name": "Egg Fried Rice",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8X5Y5lDh52Skqz1HBhNOhSt9Rex-ByOUM-g&s",
        "description": "Classic fried rice with scrambled eggs and spring onions.",
        "category": "non-veg",
        "type": "egg"
    },
    {
        "id": 52,
        "name": "Spring Rolls",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTza89XuqcvI6HAxx4cgkRt2Q__7pusfLjiCQ&s",
        "price": 160,
        "description": "Crispy rolls filled with mixed vegetables and Chinese spices.",
        "category": "veg",
        "type": "snack"
    },
    {
        "id": 53,
        "name": "Fish in Hot Garlic Sauce",
        "image": "https://thebelief.in/wp-content/uploads/2018/11/FNVGS2000-SWT-GRLC-FISH.jpg",
        "price": 260,
        "description": "Tender fish fillets in spicy hot garlic sauce.",
        "category": "non-veg",
        "type": "fish"
    },
    {
        "id": 54,
        "name": "Mushroom Chili",
        "image": "https://www.indianhealthyrecipes.com/wp-content/uploads/2012/12/chilli-mushroom-stir-fry-500x375.jpg",
        "price": 200,
        "description": "Stir-fried mushrooms with bell peppers in a tangy chili sauce.",
        "category": "veg",
        "type": "mushroom"
    },
    {
        "id": 55,
        "name": "Veg Fried Rice",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlSJrMlNj7HvyrNNJG6U82ady6rciMYqQtTw&s",
        "price": 180,
        "description": "Fried rice tossed with fresh vegetables and soy sauce.",
        "category": "veg",
        "type": "rice"
    },
    {
        "id": 56,
        "name": "Veg Hakka Noodles",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8QmnRyLKIOqyKHyqsjGr8DPltNiWrYMDGlA&s",
        "price": 190,
        "description": "Stir-fried noodles with assorted vegetables and sauces.",
        "category": "veg",
        "type": "noodles"
    },
    {
        "id": 57,
        "name": "Schezwan Noodles",
        "image": "https://www.cookwithmanali.com/wp-content/uploads/2021/08/Schezwan-Noodles-500x500.jpg",
        "price": 200,
        "description": "Spicy noodles made with Schezwan sauce and veggies.",
        "category": "veg",
        "type": "noodles"
    },
    {
        "id": 58,
        "name": "Egg Hakka Noodles",
        "image": "https://cdn.sunbasket.com/cd78fb29-f630-416c-a5f9-f77010280f4b.jpg",
        "price": 200,
        "description": "Hakka-style noodles stir-fried with eggs and vegetables.",
        "category": "non-veg",
        "type": "egg"
    },
    {
        "id": 59,
        "name": "Chicken Schezwan Noodles",
        "image": "https://i.ytimg.com/vi/lumjG47pfOc/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBeYBdpYGr0_BZ13VRxTHIDgRHMzQ",
        "price": 220,
        "description": "Spicy Schezwan noodles tossed with chicken and vegetables.",
        "category": "non-veg",
        "type": "chicken"
    },


    {
        "id": 60,
        "name": "Amritsari Fish Curry",
        "image": "https://jeyporedukaan.in/wp-content/uploads/2022/09/thumb__700_0_0_0_auto.jpg",
        "price": 260,
        "description": "Punjabi-style spicy fish curry made with aromatic spices and tangy tomato base.",
        "category": "non-veg",
        "type": "fish"
    },
    {
        "id": 61,
        "name": "Paneer Butter Masala",
        "image": "https://i0.wp.com/aartimadan.com/wp-content/uploads/2023/11/Paneer-Butter-Masala-Restaurant-Style.jpg?fit=800%2C449&ssl=1",
        "price": 220,
        "description": "Soft paneer cubes in a creamy tomato and butter gravy.",
        "category": "veg",
        "type": "paneer"
    },
    {
        "id": 62,
        "name": "Rogan Josh",
        "image": "https://www.freshtohome.com/blog/wp-content/uploads/2024/07/Screenshot-2024-07-18-142820.png",
        "price": 300,
        "description": "Aromatic mutton curry cooked with Kashmiri spices.",
        "category": "non-veg",
        "type": "mutton"
    },
    {
        "id": 63,
        "name": "Rajma Chawal",
        "image": "https://ranveerbrar.com/wp-content/uploads/2023/02/Kashmiri-rajma.jpg",
        "price": 150,
        "description": "Kidney beans cooked in rich gravy served with steamed rice.",
        "category": "veg",
        "type": "rajma"
    },
    {
        "id": 64,
        "name": "Butter Chicken",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-Zr0ypC_m73Ji7QCGUUdPEugHWakbZMhgGw&s",
        "price": 270,
        "description": "Creamy tomato-based chicken curry with rich buttery flavor.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 65,
        "name": "Chole Bhature",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUAO58g2MbPfsOadsiWgrsLvKVe1LzYXQXHg&s",
        "price": 180,
        "description": "Spicy chickpeas served with deep-fried fluffy bhature.",
        "category": "veg",
        "type": "chickpeas"
    },
    {
        "id": 66,
        "name": "Kadai Chicken",
        "image": "https://5.imimg.com/data5/SELLER/Default/2024/3/405436831/HU/ZR/AE/214586431/chicken-masala-500x500.jpg",
        "price": 260,
        "description": "Chicken cooked with bell peppers and onions in kadai masala.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 67,
        "name": "Dal Makhani",
        "image": "https://www.pureindianfoods.com/cdn/shop/articles/Dal-Makhani.webp?v=1753479167",
        "price": 190,
        "description": "Slow-cooked black lentils in a creamy tomato-based sauce.",
        "category": "veg",
        "type": "lentils"
    },
    {
        "id": 68,
        "name": "Mutton Korma",
        "image": "https://salasdaily.com/cdn/shop/products/MuttonKorma.jpg?v=1637639765",
        "price": 320,
        "description": "Rich and spicy Mughlai-style mutton curry.",
        "category": "non-veg",
        "type": "mutton"
    },
    {
        "id": 69,
        "name": "Aloo Paratha",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTjm5MgAOZrNdqfsyG2fcCIVbrlprY04JDyw&s",
        "price": 120,
        "description": "Stuffed whole wheat flatbread with spicy mashed potatoes.",
        "category": "veg",
        "type": "potato"
    },
    {
        "id": 70,
        "name": "Chicken Tikka Masala",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFQPYxIsST1IOhebpvmtNRKc_Eil9vFxYcuQ&s",
        "price": 280,
        "description": "Grilled chicken chunks simmered in a creamy tomato curry.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 71,
        "name": "Shahi Paneer",
        "image": "https://indianshealthyrecipes.com/wp-content/uploads/2024/07/ShahiPaneer-3.jpg",
        "price": 230,
        "description": "Royal paneer dish cooked in cashew and cream gravy.",
        "category": "veg",
        "type": "paneer"
    },
    {
        "id": 72,
        "name": "Keema Naan with Gravy",
        "image": "https://junoonindiancuisine.com/order/wp-content/uploads/2023/04/keema-naan-with-gravy.jpg",
        "price": 240,
        "description": "Stuffed naan with spiced minced mutton served with gravy.",
        "category": "non-veg",
        "type": "mutton"
    },
    {
        "id": 73,
        "name": "Baingan Bharta",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpJJFRtCXz6xDAhTkN-zXqkyntaXptMvA6AQ&s",
        "price": 160,
        "description": "Smoky mashed eggplant cooked with onions, tomatoes, and spices.",
        "category": "veg",
        "type": "eggplant"
    },
    {
        "id": 74,
        "name": "Chicken Korma",
        "image": "https://www.errenskitchen.com/wp-content/uploads/2024/04/Chicken-Korma-1-16.jpg",
        "price": 290,
        "description": "Rich Mughlai chicken curry with yogurt, nuts, and aromatic spices.",
        "category": "non-veg",
        "type": "chicken"
    },


    {
        "id": 75,
        "name": "Fish Biriyani",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsusd0B4lDVGuuEL_k_rFCLcE92AaPflaPow&s",
        "price": 160,
        "description": "Aromatic basmati rice layered with spiced fish curry and herbs, cooked to perfection.",
        "category": "non-veg",
        "type": "rice"
    },
    {
        "id": 76,
        "name": "Egg Masala",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs2TLDosab8Gbg8FkdGdlhN3ai-InAYaRnZg&s",
        "price": 160,
        "description": "Boiled eggs simmered in a rich, spicy masala gravy with onion and tomato base.",
        "category": "non-veg",
        "type": "curry"
    },
    {
        "id": 77,
        "name": "Paneer Butter Masala",
        "image": "https://images.getrecipekit.com/20210913130056-paneer-butter-masala-curry-recipe.jpeg?aspect_ratio=16:9&quality=90",
        "price": 160,
        "description": "Creamy tomato-based curry with soft paneer cubes, flavored with butter and mild spices.",
        "category": "veg",
        "type": "curry"
    },
    {
        "id": 78,
        "name": "Gobi Manchurian",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL9qA483b_HDY7Q0lqLhJvNI5V9SAA4IiYxQ&s",
        "price": 160,
        "description": "Crispy fried cauliflower tossed in Indo-Chinese sauce with garlic, chili, and spring onions.",
        "category": "veg",
        "type": "starter"
    },
    {
        "id": 79,
        "name": "Chicken Noodles",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShjxkvLrlS3wa1uTTIezEbVoyBDt_1u9KWeA&s",
        "price": 160,
        "description": "Stir-fried noodles with shredded chicken, veggies, soy sauce, and spices.",
        "category": "non-veg",
        "type": "noodles"
    },
    {
        "id": 80,
        "name": "Cheese Pasta",
        "image": "https://i.ytimg.com/vi/59MLBKCOiMs/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDwuaW4iJbmJV5c91muuJncU3SCjw",
        "price": 160,
        "description": "Creamy cheese-loaded pasta with herbs, garlic, and a touch of black pepper.",
        "category": "veg",
        "type": "pasta"
    },
    {
        "id": 81,
        "name": "Chicken Role",
        "image": "https://lh4.googleusercontent.com/proxy/EG-kWc7b5gqVrXOriIpVK4ao-jNHc5WfpDzv2g0PV_yIhzAl4tAXAy_9q69f00QG-3odYcWYf2jb7keCIUv5DCp2xp16tSMiXnpn",
        "price": 160,
        "description": "Juicy grilled chicken wrapped in soft paratha with veggies and tangy sauces.",
        "category": "non-veg",
        "type": "roll"
    },
    {
        "id": 82,
        "name": "Veg Pizza",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGsO8_BXeu1PTx2mLrb7OPazuxz4hJp273FQ&s",
        "price": 160,
        "description": "Stone-baked pizza topped with mozzarella, capsicum, onion, tomato, and olives.",
        "category": "veg",
        "type": "pizza"
    },
    {
        "id": 83,
        "name": "Fish Curry",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUGisp8dHeVsfESbeNrvEbJwq5DRTbPFNn4w&s",
        "price": 160,
        "description": "Traditional Kerala-style fish curry with coconut milk, tamarind, and mustard seeds.",
        "category": "non-veg",
        "type": "curry"
    },
    {
        "id": 84,
        "name": "Chicken Manthi",
        "image": "https://b.zmtcdn.com/data/dish_photos/ed0/78894e7c88854f29b80493101f916ed0.jpg",
        "price": 160,
        "description": "Middle Eastern-inspired rice dish with slow-cooked chicken and aromatic spices.",
        "category": "non-veg",
        "type": "rice"
    },


    {
        "id": 85,
        "name": "Spicy Chicken Veggie Pizza",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUyBApXGBXzNcqCR8B98YBuuioI0T7yqj-Ew&s",
        "price": 320,
        "description": "Loaded with spicy chicken chunks, fresh vegetables, and gooey cheese.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 86,
        "name": "Cheesy Chicken Delight",
        "image": "https://cdn.uengage.io/uploads/5/image-8624-1658409573.jpg",
        "price": 299,
        "description": "Creamy cheese and grilled chicken with bell peppers and onions.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 87,
        "name": "BBQ Chicken Veg Pizza",
        "image": "https://www.allrecipes.com/thmb/qZ7LKGV1_RYDCgYGSgfMn40nmks=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AR-24878-bbq-chicken-pizza-beauty-4x3-39cd80585ad04941914dca4bd82eae3d.jpg",
        "price": 340,
        "description": "BBQ sauce base with chicken, capsicum, onions, and extra cheese.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 88,
        "name": "Chicken Supreme Pizza",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9BmZ-mCKlvIcklzgOuIpLIsPbPhhM2bthnw&s",
        "price": 360,
        "description": "Succulent chicken, olives, sweet corn, onions, and cheese mix.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 89,
        "name": "Tandoori Chicken Pizza",
        "image": "https://chefadora.b-cdn.net/medium_1000529681_7684043161.jpg",
        "price": 330,
        "description": "Tandoori chicken pieces with mozzarella, tomatoes, and bell peppers.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 90,
        "name": "Mexican Chicken Veg Pizza",
        "image": "https://www.allrecipes.com/thmb/qZ7LKGV1_RYDCgYGSgfMn40nmks=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/AR-24878-bbq-chicken-pizza-beauty-4x3-39cd80585ad04941914dca4bd82eae3d.jpg",
        "price": 350,
        "description": "Mexican spiced chicken, jalapenos, onions, and cheese.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 91,
        "name": "Chicken & Paneer Pizza",
        "image": "https://cdn.uengage.io/uploads/5/image-735185-1730099962.jpeg",
        "price": 340,
        "description": "Tender chicken and paneer cubes with capsicum and cheese.",
        "category": "non-veg",
        "type": "chicken"
    },

    {
        "id": 93,
        "name": "Chicken Corn Delight",
        "image": "https://tplpizza.orderz.in/uploads/restorants/8d3f10d2-7a38-488d-8240-b2c0e4a5ef63_large.jpg",
        "price": 325,
        "description": "Juicy chicken with sweet corn, cheese, and crunchy veggies.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 94,
        "name": "Pepper Chicken Pizza",
        "image": "https://i.redd.it/zyxwcde08f671.jpg",
        "price": 310,
        "description": "Pepper-seasoned chicken, mushrooms, capsicum, and cheese.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 95,
        "name": "Schezwan Chicken Pizza",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo1WZih7hztSckLIn6jMb4-a4k3tn1ZoI-nw&s",
        "price": 340,
        "description": "Schezwan-style spicy chicken, onions, bell peppers, and cheese.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 96,
        "name": "Creamy Chicken Veg Pizza",
        "image": "https://i0.wp.com/easyrecipesfromhome.com/wp-content/uploads/2013/02/Creamy-BBQ-Pizza.jpg",
        "price": 330,
        "description": "Creamy sauce base with chicken, spinach, and cheese.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 97,
        "name": "Veggie Delight Pizza",
        "image": "https://mrprabhu.in/uploads/products/202--1736798946.jpg",
        "price": 270,
        "description": "Loaded with capsicum, onions, sweet corn, tomatoes, and olives.",
        "category": "veg",
        "type": "veg"
    },
    {
        "id": 98,
        "name": "Farm Fresh Pizza",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDYnQUJ_ghXnYGdibAvHmPdsmRoEJ0MaM4Bw&s",
        "price": 260,
        "description": "A fresh mix of bell peppers, onions, mushrooms, and tomatoes.",
        "category": "veg",
        "type": "veg"
    },
    {
        "id": 99,
        "name": "Paneer Tikka Pizza",
        "image": "https://i.pinimg.com/564x/76/42/b9/7642b9241623cf0363eeff86b4ade51e.jpg",
        "price": 290,
        "description": "Spicy paneer cubes with capsicum, onion, and tomato.",
        "category": "veg",
        "type": "paneer"
    },
    {
        "id": 100,
        "name": "Mushroom Magic Pizza",
        "image": "https://static.vecteezy.com/system/resources/previews/049/139/376/non_2x/gourmet-pizza-with-grilled-chicken-mushroom-and-herbs-perfect-for-menus-food-blogs-social-media-and-advertisements-photo.jpg",
        "price": 275,
        "description": "Juicy mushrooms with black olives, sweet corn, and herbs.",
        "category": "veg",
        "type": "veg"
    },
    {
        "id": 101,
        "name": "Spicy Veg Supreme",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGsO8_BXeu1PTx2mLrb7OPazuxz4hJp273FQ&s",
        "price": 285,
        "description": "A spicy mix of jalapenos, olives, onions, and crunchy veggies.",
        "category": "veg",
        "type": "veg"
    },
    {
        "id": 102,
        "name": "Cheese Burst Pizza",
        "image": "https://cdn.dotpe.in/longtail/store-items/7885519/6oPcvMcG.jpeg",
        "price": 300,
        "description": "Overflowing with molten cheese inside and on top.",
        "category": "veg",
        "type": "cheese"
    },
    {
        "id": 103,
        "name": "Cheesy Garlic Pizza",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxww6TG7NvtyGb9puv8mXlOrHH5NJkY97UPg&s",
        "price": 290,
        "description": "Creamy cheese base with garlic seasoning and herbs.",
        "category": "veg",
        "type": "cheese"
    },
    {
        "id": 104,
        "name": "Four Cheese Classic",
        "image": "https://hips.hearstapps.com/hmg-prod/images/classic-cheese-pizza-recipe-2-64429a0cb408b.jpg?crop=0.8888888888888888xw:1xh;0,0",
        "price": 350,
        "description": "Mozzarella, cheddar, gouda, and feta on a crispy crust.",
        "category": "veg",
        "type": "cheese"
    },
    {
        "id": 105,
        "name": "Herb Cheese Pizza",
        "image": "https://images.getrecipekit.com/20220714181627-chicken-tikka-masala-pizza-low-res_1024x.webp?aspect_ratio=16:9&quality=90&",
        "price": 280,
        "description": "Mozzarella and cheddar topped with Italian herbs.",
        "category": "veg",
        "type": "cheese"
    },

    {
        "id": 106,
        "name": "Andhra Chicken Curry",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS_6t5QR4zRqo4p1TDkGz_ZYXUaiFugiJ-5Q&s",
        "price": 260,
        "description": "Fiery and flavorful chicken curry from Andhra Pradesh made with red chilies and spices.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 107,
        "name": "Masala Dosa",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyLIFrcWSOk1C3cgNvs-Lcyaq7ZmYvmevfzQ&s",
        "price": 120,
        "description": "Crispy rice crepe stuffed with spiced mashed potatoes.",
        "category": "veg",
        "type": "potato"
    },
    {
        "id": 108,
        "name": "Chicken Chettinad",
        "image": "https://swatisani.net/kitchen/wp-content/uploads/2015/10/IMG_9350.jpg",
        "price": 280,
        "description": "Spicy and aromatic chicken curry with Chettinad spices.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 109,
        "name": "Idli",
        "image": "https://yummy-valley.com/wp-content/uploads/2024/01/millet-idli.webp",
        "price": 80,
        "description": "Steamed soft rice cakes served with sambar and chutneys.",
        "category": "veg",
        "type": "rice"
    },
    {
        "id": 110,
        "name": "Prawn Curry",
        "image": "https://www.whiskaffair.com/wp-content/uploads/2023/02/Shrimp-Masala-2-3.jpg",
        "price": 320,
        "description": "Tangy and spicy prawn curry made with coconut milk and spices.",
        "category": "non-veg",
        "type": "prawn"
    },
    {
        "id": 111,
        "name": "Medu Vada",
        "image": "https://c.ndtvimg.com/2023-08/cds65egg_medu-vada_625x300_08_August_23.jpg?im=FaceCrop,algorithm=dnn,width=1200,height=886",
        "price": 100,
        "description": "Crispy deep-fried lentil donuts served with chutneys and sambar.",
        "category": "veg",
        "type": "lentils"
    },
    {
        "id": 112,
        "name": "Fish Moilee",
        "image": "https://www.bigbasket.com/media/uploads/recipe/w-l/651_1.jpg",
        "price": 350,
        "description": "Kerala-style fish stew cooked in coconut milk and mild spices.",
        "category": "non-veg",
        "type": "fish"
    },
    {
        "id": 113,
        "name": "Upma",
        "image": "https://yennadosa.com/wp-content/uploads/2024/07/yenna-blog.png",
        "price": 90,
        "description": "Savory semolina porridge tempered with mustard seeds and curry leaves.",
        "category": "veg",
        "type": "semolina"
    },
    {
        "id": 114,
        "name": "Mutton Sukka",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMgghF-toIl6W2wlnRi41dxMUZG5gM5U0RiQ&s",
        "price": 340,
        "description": "Dry and spicy mutton fry cooked with South Indian spices.",
        "category": "non-veg",
        "type": "mutton"
    },
    {
        "id": 115,
        "name": "Rasam",
        "image": "https://c.ndtvimg.com/r0fobft8_rasam_625x300_24_July_18.jpg",
        "price": 70,
        "description": "Spicy and tangy tamarind soup infused with black pepper and cumin.",
        "category": "veg",
        "type": "tamarind"
    },
    {
        "id": 116,
        "name": "Chicken 65",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsDQnD4kd3WlO7zFht877n0JOBy1GhYhIpCQ&s",
        "price": 290,
        "description": "Deep-fried spicy chicken appetizer with curry leaves and chili.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 117,
        "name": "Vegetable Sambar",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO0kF0Eib683094SKbfJ8iS-7-xqU6ckEJoQ&s",
        "price": 110,
        "description": "Lentil-based vegetable stew flavored with tamarind and spices.",
        "category": "veg",
        "type": "lentils"
    },
    {
        "id": 118,
        "name": "Pongal",
        "image": "https://priyafoods.com/cdn/shop/files/PONGALHOT_2.jpg?v=1701948501&width=1780",
        "price": 100,
        "description": "Comforting rice and moong dal porridge seasoned with pepper and ginger.",
        "category": "veg",
        "type": "rice"
    },
    {
        "id": 119,
        "name": "Kozhi Varuval",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRy1gYhSwN6DKrV6N4xrKYUN5ClJpzOCB11Cw&s",
        "price": 280,
        "description": "Crispy and spicy fried chicken seasoned with South Indian spices.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 120,
        "name": "Curd Rice",
        "image": "https://www.chefkunalkapur.com/wp-content/uploads/2023/05/DSC09411-scaled.jpg?v=1684031938",
        "price": 90,
        "description": "Creamy yogurt mixed with rice and tempered with mustard seeds and curry leaves.",
        "category": "veg",
        "type": "rice"
    }



]
export default menuData;