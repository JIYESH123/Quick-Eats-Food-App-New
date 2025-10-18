const chineseData = [
    {
        "id": 1,
        "name": "Kung Pao Chicken",
        "image": "https://www.onceuponachef.com/images/2018/05/Kung-Pao-Chicken-16-1200x1480.jpg",
        "price": 220,
        "description": "Spicy stir-fried chicken with peanuts, vegetables, and chili peppers.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 2,
        "name": "Vegetable Manchurian",
        "image": "https://i.ytimg.com/vi/xkMbJCtaaqA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDrMLgdijp9TJ92IUYugdtisp2tIw",
        "price": 180,
        "description": "Fried vegetable balls tossed in tangy Manchurian sauce.",
        "category": "veg",
        "type": "vegetarian"
    },
    {
        "id": 3,
        "name": "Schezwan Fried Rice",
        "image": "https://www.temptingtreat.com/wp-content/uploads/2022/09/DSC_1598-copy.jpg",
        "price": 200,
        "description": "Spicy fried rice cooked with vegetables and Schezwan sauce.",
        "category": "veg",
        "type": "rice"
    },
    {
        "id": 4,
        "name": "Chicken Hakka Noodles",
        "image": "https://i.ytimg.com/vi/J2v6Pwgy4Uk/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAs4D2DaKvDxhUBOwdHxv2PEUSTuw",
        "price": 210,
        "description": "Stir-fried noodles with chicken, vegetables, and Chinese sauces.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 5,
        "name": "Chili Paneer",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLL7ELazVbZPsu6A-qDZrMCtq9h6ZR8iMGMA&s",
        "price": 190,
        "description": "Crispy paneer tossed in a spicy and tangy chili sauce.",
        "category": "veg",
        "type": "paneer"
    },
    {
        "id": 6,
        "name": "Chicken Lollipop",
        "image": "https://ik.imagekit.io/iwcam3r8ka/prod/blog-header/202503/10e47cbf-7aa2-48db-8504-41a2ab47a999.jpg",
        "price": 230,
        "description": "Frenched chicken wings deep-fried and coated in spicy sauce.",
        "category": "non-veg",
        "type": "chicken"
    },
    {
        "id": 7,
        "name": "Egg Fried Rice",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8X5Y5lDh52Skqz1HBhNOhSt9Rex-ByOUM-g&s",
        "description": "Classic fried rice with scrambled eggs and spring onions.",
        "category": "non-veg",
        "type": "egg"
    },
    {
        "id": 8,
        "name": "Spring Rolls",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTza89XuqcvI6HAxx4cgkRt2Q__7pusfLjiCQ&s",
        "price": 160,
        "description": "Crispy rolls filled with mixed vegetables and Chinese spices.",
        "category": "veg",
        "type": "snack"
    },
    {
        "id": 9,
        "name": "Fish in Hot Garlic Sauce",
        "image": "https://thebelief.in/wp-content/uploads/2018/11/FNVGS2000-SWT-GRLC-FISH.jpg",
        "price": 260,
        "description": "Tender fish fillets in spicy hot garlic sauce.",
        "category": "non-veg",
        "type": "fish"
    },
    {
        "id": 10,
        "name": "Mushroom Chili",
        "image": "https://www.indianhealthyrecipes.com/wp-content/uploads/2012/12/chilli-mushroom-stir-fry-500x375.jpg",
        "price": 200,
        "description": "Stir-fried mushrooms with bell peppers in a tangy chili sauce.",
        "category": "veg",
        "type": "mushroom"
    },
    {
        "id": 11,
        "name": "Veg Fried Rice",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlSJrMlNj7HvyrNNJG6U82ady6rciMYqQtTw&s",
        "price": 180,
        "description": "Fried rice tossed with fresh vegetables and soy sauce.",
        "category": "veg",
        "type": "rice"
    },
    {
        "id": 12,
        "name": "Veg Hakka Noodles",
        "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8QmnRyLKIOqyKHyqsjGr8DPltNiWrYMDGlA&s",
        "price": 190,
        "description": "Stir-fried noodles with assorted vegetables and sauces.",
        "category": "veg",
        "type": "noodles"
    },
    {
        "id": 13,
        "name": "Schezwan Noodles",
        "image": "https://www.cookwithmanali.com/wp-content/uploads/2021/08/Schezwan-Noodles-500x500.jpg",
        "price": 200,
        "description": "Spicy noodles made with Schezwan sauce and veggies.",
        "category": "veg",
        "type": "noodles"
    },
    {
        "id": 14,
        "name": "Egg Hakka Noodles",
        "image": "https://cdn.sunbasket.com/cd78fb29-f630-416c-a5f9-f77010280f4b.jpg",
        "price": 200,
        "description": "Hakka-style noodles stir-fried with eggs and vegetables.",
        "category": "non-veg",
        "type": "egg"
    },
    {
        "id": 15,
        "name": "Chicken Schezwan Noodles",
        "image": "https://i.ytimg.com/vi/lumjG47pfOc/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBeYBdpYGr0_BZ13VRxTHIDgRHMzQ",
        "price": 220,
        "description": "Spicy Schezwan noodles tossed with chicken and vegetables.",
        "category": "non-veg",
        "type": "chicken"
    }
]
export default chineseData;