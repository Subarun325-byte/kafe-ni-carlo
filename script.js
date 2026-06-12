const menuItems = [
    // HOT COFFEE (10)
    { id: 1, name: "Classic Espresso", price: "₱95", category: "hot", description: "Bold, rich, and straight to the point. The perfect pick-me-up!", image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&h=300&fit=crop", popular: true },
    { id: 2, name: "Cappuccino", price: "₱135", category: "hot", description: "Velvety smooth with a beautiful foam art on top.", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop", popular: true },
    { id: 3, name: "Caffe Latte", price: "₱145", category: "hot", description: "Creamy, dreamy, and perfect for latte art lovers.", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=300&fit=crop", popular: false },
    { id: 4, name: "Americano", price: "₱110", category: "hot", description: "Simple, strong, and gets the job done. No fuss, all coffee.", image: "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=400&h=300&fit=crop", popular: false },
    { id: 5, name: "Flat White", price: "₱145", category: "hot", description: "Microfoam magic meets double espresso. Aussie style!", image: "https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=400&h=300&fit=crop", popular: false },
    { id: 6, name: "Mocha", price: "₱155", category: "hot", description: "Chocolate meets coffee in a beautiful hug. Sweet and strong!", image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=300&fit=crop", popular: true },
    { id: 7, name: "Macchiato", price: "₱115", category: "hot", description: "Espresso kissed with a touch of foam. Intense but gentle.", image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=300&fit=crop", popular: false },
    { id: 8, name: "Cortado", price: "₱120", category: "hot", description: "Equal parts espresso and warm milk. Balanced perfection.", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop", popular: false },
    { id: 9, name: "Vietnamese Coffee", price: "₱165", category: "hot", description: "Slow-drip magic with condensed milk. Sweet, strong, unforgettable.", image: "https://images.unsplash.com/photo-1525193612562-0ec53b0e5d7c?w=400&h=300&fit=crop", popular: true },
    { id: 10, name: "Spanish Latte", price: "₱155", category: "hot", description: "Condensed milk meets espresso. Creamy sweetness in every sip.", image: "https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=400&h=300&fit=crop", popular: false },

    // COLD DRINKS (10)
    { id: 11, name: "Iced Americano", price: "₱125", category: "cold", description: "Chilled perfection for hot days. Refreshing and energizing.", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop", popular: true },
    { id: 12, name: "Iced Latte", price: "₱155", category: "cold", description: "Cool, creamy, and absolutely refreshing. Summer in a cup!", image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=300&fit=crop", popular: false },
    { id: 13, name: "Cold Brew", price: "₱165", category: "cold", description: "24-hour steeped smoothness. Low acidity, high satisfaction.", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&h=300&fit=crop", popular: true },
    { id: 14, name: "Iced Mocha", price: "₱170", category: "cold", description: "Chocolate + coffee + ice = pure bliss. Try it, you'll thank us!", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=300&fit=crop", popular: false },
    { id: 15, name: "Caramel Frappe", price: "₱185", category: "cold", description: "Blended to perfection with drizzled caramel. Dangerously delicious.", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop", popular: true },
    { id: 16, name: "Mocha Frappe", price: "₱185", category: "cold", description: "Chocolatey, frosty, and totally addictive. Your sweet tooth will thank you!", image: "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&h=300&fit=crop", popular: false },
    { id: 17, name: "Coffee Jelly", price: "₱145", category: "cold", description: "A Filipino favorite! Wobbly jelly meets creamy coffee. Heaven!", image: "https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=400&h=300&fit=crop", popular: true },
    { id: 18, name: "Dalgona Coffee", price: "₱165", category: "cold", description: "Whipped coffee trend that actually tastes amazing. Fluffy and fun!", image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop", popular: false },
    { id: 19, name: "Iced Spanish Latte", price: "₱165", category: "cold", description: "Condensed milk magic, chilled to perfection. Sweet dreams!", image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=300&fit=crop", popular: false },
    { id: 20, name: "Thai Iced Coffee", price: "₱175", category: "cold", description: "Spiced, sweet, and totally unique. A tropical adventure in a glass!", image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&h=300&fit=crop", popular: false },

    // SPECIALTY (10)
    { id: 21, name: "Honey Cinnamon Latte", price: "₱175", category: "specialty", description: "Warm spices and honey make this a cozy hug in a mug.", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop", popular: true },
    { id: 22, name: "Hazelnut Latte", price: "₱185", category: "specialty", description: "Nutty, creamy, and totally addictive. Your new favorite!", image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=300&fit=crop", popular: false },
    { id: 23, name: "Vanilla Caramel Latte", price: "₱185", category: "specialty", description: "Sweet vanilla meets buttery caramel. Dessert in a cup!", image: "https://images.unsplash.com/photo-1592663527359-cf6642f54cff?w=400&h=300&fit=crop", popular: true },
    { id: 24, name: "Matcha Espresso Fusion", price: "₱195", category: "specialty", description: "East meets West in this green-brown layered masterpiece.", image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400&h=300&fit=crop", popular: false },
    { id: 25, name: "Coconut Cold Brew", price: "₱185", category: "specialty", description: "Tropical vibes with coconut cream and cold brew. Island bliss!", image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&h=300&fit=crop", popular: false },
    { id: 26, name: "Lavender Latte", price: "₱195", category: "specialty", description: "Floral, fragrant, and surprisingly delicious. Fancy but approachable!", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop", popular: true },
    { id: 27, name: "Salted Caramel Macchiato", price: "₱195", category: "specialty", description: "Sweet meets salty in this perfectly balanced beauty.", image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&h=300&fit=crop", popular: false },
    { id: 28, name: "Maple Pecan Latte", price: "₱195", category: "specialty", description: "Autumn vibes all year round. Nutty, sweet, and cozy.", image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=300&fit=crop", popular: false },
    { id: 29, name: "Rose Latte", price: "₱195", category: "specialty", description: "Delicate rose notes make this a romantic choice. So pretty!", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=300&fit=crop", popular: false },
    { id: 30, name: "Ube Latte", price: "₱185", category: "specialty", description: "Purple magic! A Filipino twist that's as beautiful as it tastes.", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop", popular: true },

    // NON-COFFEE (10)
    { id: 31, name: "Matcha Latte", price: "₱165", category: "non-coffee", description: "Smooth, earthy, and full of good vibes. Zen in a cup!", image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=400&h=300&fit=crop", popular: true },
    { id: 32, name: "Chai Tea Latte", price: "₱155", category: "non-coffee", description: "Spiced, warm, and comforting. Like a blanket for your soul.", image: "https://images.unsplash.com/photo-1557006021-b85faa2bc5e2?w=400&h=300&fit=crop", popular: false },
    { id: 33, name: "Hot Chocolate", price: "₱145", category: "non-coffee", description: "Rich, creamy, and totally chocolatey. Inner child approved!", image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=300&fit=crop", popular: true },
    { id: 34, name: "Strawberry Smoothie", price: "₱175", category: "non-coffee", description: "Fresh strawberries blended to pink perfection. So refreshing!", image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400&h=300&fit=crop", popular: false },
    { id: 35, name: "Mango Tango", price: "₱165", category: "non-coffee", description: "Tropical mango goodness that'll make you dance. Yum!", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=400&h=300&fit=crop", popular: false },
    { id: 36, name: "Fresh Lemonade", price: "₱125", category: "non-coffee", description: "Squeezed fresh daily. Tangy, sweet, and oh-so-refreshing!", image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=400&h=300&fit=crop", popular: false },
    { id: 37, name: "Iced Tea", price: "₱95", category: "non-coffee", description: "Classic refreshment. Simple, satisfying, and always a good choice.", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&h=300&fit=crop", popular: false },
    { id: 38, name: "Avocado Smoothie", price: "₱185", category: "non-coffee", description: "Creamy avocado blended with milk. Healthy never tasted so good!", image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=400&h=300&fit=crop", popular: true },
    { id: 39, name: "Oreo Milkshake", price: "₱175", category: "non-coffee", description: "Cookies and cream dreams in a glass. A little indulgent, totally worth it!", image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=400&h=300&fit=crop", popular: false },
    { id: 40, name: "Fruit Punch", price: "₱145", category: "non-coffee", description: "A burst of tropical fruits in every sip. Party in your mouth!", image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop", popular: false },

    // PASTRIES & SNACKS (10)
    { id: 41, name: "Croissant", price: "₱85", category: "pastries", description: "Flaky, buttery, and absolutely irresistible. French perfection!", image: "https://images.unsplash.com/photo-1530610476181-d83430b64dcd?w=400&h=300&fit=crop", popular: true },
    { id: 42, name: "Blueberry Muffin", price: "₱95", category: "pastries", description: "Bursting with blueberries and topped with crumble. Morning essential!", image: "https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=400&h=300&fit=crop", popular: false },
    { id: 43, name: "Chocolate Brownie", price: "₱110", category: "pastries", description: "Fudgy, rich, and totally chocolatey. Share? We don't think so.", image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=400&h=300&fit=crop", popular: true },
    { id: 44, name: "Cinnamon Roll", price: "₱120", category: "pastries", description: "Swirled with love and topped with cream cheese icing. Obsessed yet?", image: "https://images.unsplash.com/photo-1509365390695-33aee754301f?w=400&h=300&fit=crop", popular: false },
    { id: 45, name: "Banana Bread", price: "₱95", category: "pastries", description: "Moist, sweet, and packed with banana goodness. Grandma's recipe vibes!", image: "https://images.unsplash.com/photo-1606101273945-e9eba91e7b82?w=400&h=300&fit=crop", popular: false },
    { id: 46, name: "Cheesecake Slice", price: "₱145", category: "pastries", description: "Creamy, dreamy, and topped with berry compote. Dessert goals!", image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=400&h=300&fit=crop", popular: true },
    { id: 47, name: "Club Sandwich", price: "₱185", category: "pastries", description: "Layers of goodness: chicken, bacon, lettuce, tomato. Stacked high!", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop", popular: false },
    { id: 48, name: "Garlic Bread", price: "₱75", category: "pastries", description: "Toasty, garlicky, and totally addictive. Perfect sidekick to any drink!", image: "https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?w=400&h=300&fit=crop", popular: false },
    { id: 49, name: "Butter Scones", price: "₱85", category: "pastries", description: "Crumbly outside, soft inside. Perfect with jam and cream!", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop", popular: false },
    { id: 50, name: "Egg Tart", price: "₱65", category: "pastries", description: "Flaky crust with silky custard. A little bite of heaven!", image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=400&h=300&fit=crop", popular: true }
];

let orderCount = 0;
const orderCountBadge = document.getElementById('orderCountBadge');
const mobileOrderCount = document.getElementById('mobileOrderCount');
const toast = document.getElementById('toast');
const menuGrid = document.getElementById('menuGrid');
const form = document.querySelector('form');
const formStatus = document.getElementById('formStatus');

function updateOrderBadge() {
    const count = orderCount;
    [orderCountBadge, mobileOrderCount].filter(Boolean).forEach(el => {
        el.textContent = count;
        el.classList.toggle('hidden', count === 0);
    });
}

function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(showToast.timeout);
    showToast.timeout = setTimeout(() => toast.classList.add('hidden'), 2200);
}

function renderMenu(category = 'all') {
    const grid = document.getElementById('menuGrid');
    const filtered = category === 'all' ? menuItems : menuItems.filter(item => item.category === category);
    
    grid.innerHTML = filtered.map(item => `
        <div class="bg-white rounded-2xl overflow-hidden border border-coffee-100 hover:shadow-xl hover:border-coffee-200 transition-all duration-300 group">
            <div class="relative h-48 overflow-hidden bg-coffee-100">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onerror="this.style.display='none'; this.parentElement.innerHTML='<div class=\'w-full h-full flex items-center justify-center bg-gradient-to-br from-coffee-200 to-coffee-300\'><i class=\'fas fa-mug-hot text-4xl text-coffee-600\'></i></div>'">
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <span class="absolute top-3 right-3 px-3 py-1.5 bg-white/95 backdrop-blur-sm text-espresso-900 font-bold text-sm rounded-full shadow-lg">${item.price}</span>
                ${item.popular ? '<span class="absolute top-3 left-3 px-3 py-1.5 bg-coffee-500 text-white text-xs font-bold rounded-full shadow-lg">POPULAR</span>' : ''}
            </div>
            <div class="p-5">
                <h3 class="font-bold text-espresso-900 text-lg mb-2">${item.name}</h3>
                <p class="text-sm text-espresso-500 mb-4 leading-relaxed">${item.description}</p>
                <button data-item-id="${item.id}" data-item-name="${item.name}" class="w-full py-3 bg-espresso-900 text-white text-sm font-medium rounded-xl hover:bg-coffee-600 transition flex items-center justify-center gap-2">
                    <i class="fas fa-plus text-xs"></i> Add to Order
                </button>
            </div>
        </div>
    `).join('');
}

menuGrid.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-item-id]');
    if (!button) return;

    orderCount += 1;
    updateOrderBadge();
    showToast(`${button.dataset.itemName} added to your order`);
});

// Menu Tabs
document.querySelectorAll('.menu-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.menu-tab').forEach(t => {
            t.classList.remove('bg-espresso-900', 'text-white');
            t.classList.add('bg-coffee-50', 'text-espresso-600');
        });
        tab.classList.remove('bg-coffee-50', 'text-espresso-600');
        tab.classList.add('bg-espresso-900', 'text-white');
        renderMenu(tab.dataset.category);
    });
});

// Mobile Menu
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (nav) {
        if (window.scrollY > 50) {
            nav.classList.add('shadow-md');
        } else {
            nav.classList.remove('shadow-md');
        }
    }
});

if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (formStatus) {
            formStatus.textContent = 'Thanks for your message! We will get back to you soon.';
            formStatus.className = 'text-sm font-medium text-coffee-700';
        }
        form.reset();
    });
}

// Initialize
updateOrderBadge();
renderMenu();
