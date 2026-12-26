import gs_logo from "./gs_logo.jpg"
import happy_store from "./happy_store.webp"
import upload_area from "./upload_area.svg"
import hero_model_img from "./hero_model_img.png"
import hero_product_img1 from "./hero_product_img1.png"
import hero_product_img2 from "./hero_product_img2.png"
import product_img1 from "./product_img1.png"
import product_img2 from "./product_img2.png"
import product_img3 from "./product_img3.png"
import product_img4 from "./product_img4.png"
import product_img5 from "./product_img5.png"
import product_img6 from "./product_img6.png"
import product_img7 from "./product_img7.png"
import product_img8 from "./product_img8.png"
import product_img9 from "./product_img9.png"
import product_img10 from "./product_img10.png"
import product_img11 from "./product_img11.png"
import product_img12 from "./product_img12.png"
import { ClockFadingIcon, HeadsetIcon, SendIcon } from "lucide-react";
import profile_pic1 from "./profile_pic1.jpg"
import profile_pic2 from "./profile_pic2.jpg"
import profile_pic3 from "./profile_pic3.jpg"

export const assets = {
    upload_area, hero_model_img,
    hero_product_img1, hero_product_img2, gs_logo,
    product_img1, product_img2, product_img3, product_img4, product_img5, product_img6,
    product_img7, product_img8, product_img9, product_img10, product_img11, product_img12,
}

export const categories = ["Headphones", "Speakers", "Watch", "Earbuds", "Mouse", "Decoration"];

export const dummyRatingsData = [
    { id: "rat_1", rating: 4.2, review: "I was a bit skeptical at first, but this product turned out to be even better than I imagined. The quality feels premium, it's easy to use, and it delivers exactly what was promised. I've already recommended it to friends and will definitely purchase again in the future.", user: { name: 'Kristin Watson', image: profile_pic1 }, productId: "prod_1", createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)', updatedAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)', product: { name: 'Bluetooth Speakers', category:'Electronics', id:'prod_1'} },
    { id: "rat_2", rating: 5.0, review: "This product is great. I love it!  You made it so simple. My new site is so much faster and easier to work with than my old site.", user: { name: 'Jenny Wilson', image: profile_pic2 }, productId: "prod_2", createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)', updatedAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)', product: { name: 'Bluetooth Speakers', category:'Electronics', id:'prod_1'} },
    { id: "rat_3", rating: 4.1, review: "This product is amazing. I love it!  You made it so simple. My new site is so much faster and easier to work with than my old site.", user: { name: 'Bessie Cooper', image: profile_pic3 }, productId: "prod_3", createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)', updatedAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)', product: { name: 'Bluetooth Speakers', category:'Electronics', id:'prod_1'} },
    { id: "rat_4", rating: 5.0, review: "This product is great. I love it!  You made it so simple. My new site is so much faster and easier to work with than my old site.", user: { name: 'Kristin Watson', image: profile_pic1 }, productId: "prod_4", createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)', updatedAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)', product: { name: 'Bluetooth Speakers', category:'Electronics', id:'prod_1'} },
    { id: "rat_5", rating: 4.3, review: "Overall, I'm very happy with this purchase. It works as described and feels durable. The only reason I didn't give it five stars is because of a small issue (such as setup taking a bit longer than expected, or packaging being slightly damaged). Still, highly recommend it for anyone looking for a reliable option.", user: { name: 'Jenny Wilson', image: profile_pic2 }, productId: "prod_5", createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)', updatedAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)', product: { name: 'Bluetooth Speakers', category:'Electronics', id:'prod_1'} },
    { id: "rat_6", rating: 5.0, review: "This product is great. I love it!  You made it so simple. My new site is so much faster and easier to work with than my old site.", user: { name: 'Bessie Cooper', image: profile_pic3 }, productId: "prod_6", createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)', updatedAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)', product: { name: 'Bluetooth Speakers', category:'Electronics', id:'prod_1'} },
]

export const dummyStoreData = {
    id: "store_1",
    userId: "user_1",
    name: "Meridian Studio",
    description: "Meridian Studio curates precision industrial audio, tactile desk lighting, and minimalist smart wearables engineered for modern workspaces.",
    username: "meridianstudio",
    address: "48 Clerkenwell Rd, Studio 4B, London EC1M 5PS, UK",
    status: "approved",
    isActive: true,
    logo: happy_store,
    email: "studio@meridianmarket.co",
    contact: "+44 20 7946 0921",
    createdAt: "2026-01-04T09:04:16.189Z",
    updatedAt: "2026-01-04T09:04:44.273Z",
    user: {
        id: "user_meridian_01",
        name: "Alex Mercer",
        email: "alex@meridianmarket.co",
        image: gs_logo,
    }
}

export const productDummyData = [
    {
        id: "prod_1",
        name: "Nordic Ceramic Table Lamp",
        description: "Architectural matte ceramic table lamp with warm-dimming LED diffuser and braided linen cord. Crafted for studio desks and minimalist living spaces.",
        mrp: 68,
        price: 49,
        images: [product_img1, product_img2, product_img3, product_img4],
        category: "Decoration",
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        rating: dummyRatingsData,
        createdAt: 'Sat Jul 29 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 29 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_2",
        name: "Acoustic Smart Speaker",
        description: "360-degree spatial smart speaker wrapped in acoustic mesh with Wi-Fi streaming and multi-room sync.",
        mrp: 119,
        price: 89,
        images: [product_img2],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Speakers",
        rating: dummyRatingsData,
        createdAt: 'Sat Jul 28 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 28 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_3",
        name: "Pulse Chrono Watch — Silver",
        description: "Sapphire-glass fitness and notification watch with 10-day battery life and brushed aluminum chassis.",
        mrp: 169,
        price: 129,
        images: [product_img3],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Watch",
        rating: dummyRatingsData,
        createdAt: 'Sat Jul 27 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 27 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_4",
        name: "Studio ANC Wireless Headphones",
        description: "Adaptive noise-cancelling over-ear headphones with 45-hour battery life and memory-foam ear cushions.",
        mrp: 219,
        price: 169,
        images: [product_img4],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Headphones",
        rating: dummyRatingsData,
        createdAt: 'Sat Jul 26 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 26 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_5",
        name: "Pulse Chrono Watch — Obsidian",
        description: "Matte black titanium-bezel smartwatch with dual-band GPS, heart-rate telemetry, and swim-proof sealing.",
        mrp: 199,
        price: 149,
        images: [product_img5],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Watch",
        rating: [...dummyRatingsData,...dummyRatingsData],
        createdAt: 'Sat Jul 25 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 25 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_6",
        name: "Meridian 2K Indoor Camera",
        description: "Compact 2K HDR security camera with on-device motion alerts, night vision, and privacy shutter.",
        mrp: 109,
        price: 79,
        images: [product_img6],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Camera",
        rating: [...dummyRatingsData,...dummyRatingsData],
        createdAt: 'Sat Jul 25 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 25 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_7",
        name: "Precision Capacitive Stylus",
        description: "Low-latency tilt-sensitive magnetic stylus for tablets and digital sketching with USB-C fast charge.",
        mrp: 89,
        price: 59,
        images: [product_img7],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Pen",
        rating: [...dummyRatingsData,...dummyRatingsData],
        createdAt: 'Sat Jul 24 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 24 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_8",
        name: "Cinema Soundbar System",
        description: "Compact Dolby-tuned home audio bar with wireless subwoofer and optical/HDMI eARC inputs.",
        mrp: 329,
        price: 249,
        images: [product_img8],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Theater",
        rating: [...dummyRatingsData,...dummyRatingsData],
        createdAt: 'Sat Jul 23 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 23 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_9",
        name: "AeroBuds Pro Wireless",
        description: "Featherweight true-wireless earbuds with transparency mode, wireless charging case, and IPX5 resistance.",
        mrp: 149,
        price: 119,
        images: [product_img9],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Earbuds",
        rating: [...dummyRatingsData,...dummyRatingsData],
        createdAt: 'Sat Jul 22 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 22 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_10",
        name: "Meridian Series 9 Watch",
        description: "Always-on OLED wearable with anodized aerospace aluminum housing and magnetic sport loop.",
        mrp: 299,
        price: 239,
        images: [product_img10],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Watch",
        rating: [...dummyRatingsData,...dummyRatingsData],
        createdAt: 'Sat Jul 21 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 21 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_11",
        name: "Ergonomic Precision Wireless Mouse",
        description: "8000 DPI optical sensor mouse with silent tactile switches and multi-device Bluetooth switching.",
        mrp: 79,
        price: 59,
        images: [product_img11],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Mouse",
        rating: [...dummyRatingsData,...dummyRatingsData],
        createdAt: 'Sat Jul 20 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 20 2025 14:51:25 GMT+0530 (India Standard Time)',
    },
    {
        id: "prod_12",
        name: "LiDAR Smart Floor Robot",
        description: "Precision room-mapping robotic floor cleaner with quiet brushless motor and self-docking recharge.",
        mrp: 399,
        price: 299,
        images: [product_img12],
        storeId: "seller_1",
        inStock: true,
        store: dummyStoreData,
        category: "Cleaner",
        rating: [...dummyRatingsData,...dummyRatingsData],
        createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)',
        updatedAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)',
    }
];

export const ourSpecsData = [
    { title: "Free Shipping", description: "Enjoy fast, free delivery on every order no conditions, just reliable doorstep.", icon: SendIcon, accent: '#05DF72' },
    { title: "7 Days easy Return", description: "Change your mind? No worries. Return any item within 7 days.", icon: ClockFadingIcon, accent: '#FF8904' },
    { title: "24/7 Customer Support", description: "We're here for you. Get expert help with our customer support.", icon: HeadsetIcon, accent: '#A684FF' }
]

export const addressDummyData = {
    id: "addr_1",
    userId: "user_1",
    name: "John Doe",
    email: "johndoe@example.com",
    street: "123 Main St",
    city: "New York",
    state: "NY",
    zip: "10001",
    country: "USA",
    phone: "1234567890",
    createdAt: 'Sat Jul 19 2025 14:51:25 GMT+0530 (India Standard Time)',
}

export const couponDummyData = [
    { code: "NEW20", description: "20% Off for New Users", discount: 20, forNewUser: true, forMember: false, isPublic: false, expiresAt: "2026-12-31T00:00:00.000Z", createdAt: "2025-08-22T08:35:31.183Z" },
    { code: "NEW10", description: "10% Off for New Users", discount: 10, forNewUser: true, forMember: false, isPublic: false, expiresAt: "2026-12-31T00:00:00.000Z", createdAt: "2025-08-22T08:35:50.653Z" },
    { code: "OFF20", description: "20% Off for All Users", discount: 20, forNewUser: false, forMember: false, isPublic: false, expiresAt: "2026-12-31T00:00:00.000Z", createdAt: "2025-08-22T08:42:00.811Z" },
    { code: "OFF10", description: "10% Off for All Users", discount: 10, forNewUser: false, forMember: false, isPublic: false, expiresAt: "2026-12-31T00:00:00.000Z", createdAt: "2025-08-22T08:42:21.279Z" },
    { code: "PLUS10", description: "20% Off for Members", discount: 10, forNewUser: false, forMember: true, isPublic: false, expiresAt: "2027-03-06T00:00:00.000Z", createdAt: "2025-08-22T11:38:20.194Z" }
]

export const dummyUserData = {
    id: "user_meridian_02",
    name: "Meridian Ops",
    email: "ops@meridianmarket.co",
    image: gs_logo,
    cart: {}
}

export const orderDummyData = [
    {
        id: "cmemm75h5001jtat89016h1p3",
        total: 214.2,
        status: "DELIVERED",
        userId: "user_31dQbH27HVtovbs13X2cmqefddM",
        storeId: "cmemkqnzm000htat8u7n8cpte",
        addressId: "cmemm6g95001ftat8omv9b883",
        isPaid: false,
        paymentMethod: "COD",
        createdAt: "2025-08-22T09:15:03.929Z",
        updatedAt: "2025-08-22T09:15:50.723Z",
        isCouponUsed: true,
        coupon: dummyRatingsData[2],
        orderItems: [
            { orderId: "cmemm75h5001jtat89016h1p3", productId: "cmemlydnx0017tat8h3rg92hz", quantity: 1, price: 89, product: productDummyData[0], },
            { orderId: "cmemm75h5001jtat89016h1p3", productId: "cmemlxgnk0015tat84qm8si5v", quantity: 1, price: 149, product: productDummyData[1], }
        ],
        address: addressDummyData,
        user: dummyUserData
    },
    {
        id: "cmemm6jv7001htat8vmm3gxaf",
        total: 421.6,
        status: "DELIVERED",
        userId: "user_31dQbH27HVtovbs13X2cmqefddM",
        storeId: "cmemkqnzm000htat8u7n8cpte",
        addressId: "cmemm6g95001ftat8omv9b883",
        isPaid: false,
        paymentMethod: "COD",
        createdAt: "2025-08-22T09:14:35.923Z",
        updatedAt: "2025-08-22T09:15:52.535Z",
        isCouponUsed: true,
        coupon: couponDummyData[0],
        orderItems: [
            { orderId: "cmemm6jv7001htat8vmm3gxaf", productId: "cmemm1f3y001dtat8liccisar", quantity: 1, price: 229, product: productDummyData[2], },
            { orderId: "cmemm6jv7001htat8vmm3gxaf", productId: "cmemm0nh2001btat8glfvhry1", quantity: 1, price: 99, product: productDummyData[3], },
            { orderId: "cmemm6jv7001htat8vmm3gxaf", productId: "cmemlz8640019tat8kz7emqca", quantity: 1, price: 199, product: productDummyData[4], }
        ],
        address: addressDummyData,
        user: dummyUserData
    }
]

export const storesDummyData = [
    {
        id: "cmemkb98v0001tat8r1hiyxhn",
        userId: "user_meridian_01",
        name: "Northlight Audio",
        description: "Independent acoustic engineering studio crafting wireless headphones, studio monitors, and smart desk speakers.",
        username: "northlight",
        address: "14 Redchurch Street, Shoreditch, London E2 7DP, UK",
        status: "approved",
        isActive: true,
        logo: gs_logo,
        email: "hello@northlightaudio.co",
        contact: "+44 20 7946 0410",
        createdAt: "2026-01-12T08:22:16.189Z",
        updatedAt: "2026-01-12T08:22:44.273Z",
        user: dummyUserData,
    },
    {
        id: "cmemkqnzm000htat8u7n8cpte",
        userId: "user_meridian_02",
        name: "Meridian Studio",
        description: "Meridian Studio curates precision industrial audio, tactile desk lighting, and minimalist smart wearables engineered for modern workspaces.",
        username: "meridianstudio",
        address: "48 Clerkenwell Rd, Studio 4B, London EC1M 5PS, UK",
        status: "approved",
        isActive: true,
        logo: happy_store,
        email: "studio@meridianmarket.co",
        contact: "+44 20 7946 0921",
        createdAt: "2026-01-18T08:34:15.155Z",
        updatedAt: "2026-01-18T08:34:47.162Z",
        user: dummyUserData,
    }
]

export const dummyAdminDashboardData = {
    "orders": 84,
    "stores": 12,
    "products": 48,
    "revenue": "14,820.50",
    "allOrders": [
        { "createdAt": "2026-02-10T08:15:00.000Z", "total": 145.6 },
        { "createdAt": "2026-02-10T14:20:00.000Z", "total": 189.0 },
        { "createdAt": "2026-02-11T08:46:00.000Z", "total": 97.2 },
        { "createdAt": "2026-02-11T11:10:00.000Z", "total": 249.0 },
        { "createdAt": "2026-02-11T15:30:00.000Z", "total": 169.0 },
        { "createdAt": "2026-02-11T18:05:00.000Z", "total": 119.0 },
        { "createdAt": "2026-02-12T09:45:00.000Z", "total": 154.4 },
        { "createdAt": "2026-02-12T13:12:00.000Z", "total": 299.0 },
        { "createdAt": "2026-02-12T17:40:00.000Z", "total": 89.0 },
        { "createdAt": "2026-02-13T08:15:00.000Z", "total": 214.2 },
        { "createdAt": "2026-02-13T10:25:00.000Z", "total": 129.0 },
        { "createdAt": "2026-02-13T12:40:00.000Z", "total": 239.0 },
        { "createdAt": "2026-02-13T15:10:00.000Z", "total": 149.0 },
        { "createdAt": "2026-02-13T17:55:00.000Z", "total": 169.0 },
        { "createdAt": "2026-02-13T20:05:00.000Z", "total": 79.0 },
        { "createdAt": "2026-02-14T09:14:00.000Z", "total": 421.6 },
        { "createdAt": "2026-02-14T11:30:00.000Z", "total": 119.0 },
        { "createdAt": "2026-02-14T14:50:00.000Z", "total": 249.0 },
        { "createdAt": "2026-02-14T18:20:00.000Z", "total": 89.0 },
        { "createdAt": "2026-02-15T08:05:00.000Z", "total": 169.0 },
        { "createdAt": "2026-02-15T09:44:00.000Z", "total": 226.1 },
        { "createdAt": "2026-02-15T11:15:00.000Z", "total": 149.0 },
        { "createdAt": "2026-02-15T13:20:00.000Z", "total": 299.0 },
        { "createdAt": "2026-02-15T15:00:00.000Z", "total": 129.0 },
        { "createdAt": "2026-02-15T16:45:00.000Z", "total": 189.0 },
        { "createdAt": "2026-02-15T19:10:00.000Z", "total": 239.0 },
        { "createdAt": "2026-02-15T21:00:00.000Z", "total": 79.0 },
        { "createdAt": "2026-02-16T08:30:00.000Z", "total": 214.2 },
        { "createdAt": "2026-02-16T10:15:00.000Z", "total": 169.0 },
        { "createdAt": "2026-02-16T12:40:00.000Z", "total": 249.0 },
        { "createdAt": "2026-02-16T14:55:00.000Z", "total": 119.0 },
        { "createdAt": "2026-02-16T17:10:00.000Z", "total": 299.0 },
        { "createdAt": "2026-02-16T19:45:00.000Z", "total": 149.0 },
        { "createdAt": "2026-02-17T08:10:00.000Z", "total": 239.0 },
        { "createdAt": "2026-02-17T09:14:00.000Z", "total": 421.6 },
        { "createdAt": "2026-02-17T10:45:00.000Z", "total": 169.0 },
        { "createdAt": "2026-02-17T12:00:00.000Z", "total": 299.0 },
        { "createdAt": "2026-02-17T13:30:00.000Z", "total": 149.0 },
        { "createdAt": "2026-02-17T15:05:00.000Z", "total": 129.0 },
        { "createdAt": "2026-02-17T16:40:00.000Z", "total": 249.0 },
        { "createdAt": "2026-02-17T18:15:00.000Z", "total": 119.0 },
        { "createdAt": "2026-02-17T19:50:00.000Z", "total": 189.0 },
        { "createdAt": "2026-02-17T21:10:00.000Z", "total": 89.0 }
    ]
}

export const dummyStoreDashboardData = {
    "ratings": dummyRatingsData,
    "totalOrders": 2,
    "totalEarnings": 636,
    "totalProducts": 5
}