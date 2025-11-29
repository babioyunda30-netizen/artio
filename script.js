const Auth = {
    getCurrentUser: () => {
        const userId = localStorage.getItem('currentUserId');
        if (!userId) return null;
        const users = Storage.get('users') || [];
        return users.find(u => u.id === parseInt(userId)) || null;
    },
    login: (email, password) => {
        const users = Storage.get('users') || [];
        const trimmedEmail = email.trim().toLowerCase();
        const user = users.find(u => {
            const userEmail = (u.email || '').trim().toLowerCase();
            return userEmail === trimmedEmail && u.password === password;
        });
        if (user) {
            localStorage.setItem('currentUserId', user.id);
            return user;
        }
        return null;
    },
    logout: () => {
        localStorage.removeItem('currentUserId');
    },
    isLoggedIn: () => {
        return localStorage.getItem('currentUserId') !== null;
    },
    isAdmin: () => {
        const user = Auth.getCurrentUser();
        return user && user.isAdmin === true;
    }
};

const FileUpload = {
    uploadImage: (file) => {
        return new Promise((resolve, reject) => {
            if (!file || !file.type.startsWith('image/')) {
                reject('Yalnız şəkil faylları qəbul edilir');
                return;
            }
            
            const reader = new FileReader();
            reader.onload = (e) => {
                const imageData = e.target.result;
                resolve(imageData);
            };
            reader.onerror = () => reject('Şəkil oxunarkən xəta baş verdi');
            reader.readAsDataURL(file);
        });
    }
};

const Storage = {
    get: (key) => {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    },
    set: (key, value) => {
        localStorage.setItem(key, JSON.stringify(value));
    },
    init: () => {
        let users = Storage.get('users') || [];
        
        let adminExists = false;
        let adminIndex = -1;
        
        users.forEach((user, index) => {
            if (user.email === 'admin@example.com') {
                adminExists = true;
                adminIndex = index;
                user.password = '1234';
                user.isAdmin = true;
            } else {
                if (user.isAdmin === undefined) {
                    user.isAdmin = false;
                }
            }
        });
        
        if (!adminExists) {
            const adminUser = {
                id: users.length > 0 ? Math.min(...users.map(u => u.id)) - 1 : 0,
                name: 'Admin',
                email: 'admin@example.com',
                password: '1234',
                bio: 'Administrator',
                avatar: 'https://i.pravatar.cc/150?img=1',
                city: 'Bakı',
                works: 0,
                sales: 0,
                followers: 0,
                isAdmin: true
            };
            users.unshift(adminUser);
        }
        
        Storage.set('users', users);
        
        if (users.length === 0) {
            Storage.set('users', [
                {
                    id: 0,
                    name: 'Admin',
                    email: 'admin@example.com',
                    password: '1234',
                    bio: 'Administrator',
                    avatar: 'https://i.pravatar.cc/150?img=1',
                    city: 'Bakı',
                    works: 0,
                    sales: 0,
                    followers: 0,
                    isAdmin: true
                },
                {
                    id: 2,
                    name: 'Leyla Məmmədova',
                    email: 'leyla@example.com',
                    password: 'password123',
                    bio: 'Peşəkar rəssam, 10 ildən çox təcrübə. Yağlı boya və akvarel texnikalarında ixtisaslaşmışam. Azərbaycanın gözəl mənzərələrini rənglərdə əks etdirirəm.',
                    avatar: 'https://i.pravatar.cc/150?img=47',
                    city: 'Bakı',
                    works: 15,
                    sales: 8,
                    followers: 120,
                    isAdmin: false
                },
                {
                    id: 3,
                    name: 'Rəşad Həsənov',
                    email: 'rashad@example.com',
                    password: 'password123',
                    bio: 'Musiqiçi və kompozitor. Jazz və klassik musiqidə ixtisaslaşmışam. Original kompozisiyalar yaradıram.',
                    avatar: 'https://i.pravatar.cc/150?img=12',
                    city: 'Gəncə',
                    works: 20,
                    sales: 12,
                    followers: 200,
                    isAdmin: false
                },
                {
                    id: 4,
                    name: 'Aysel Əliyeva',
                    email: 'aysel@example.com',
                    password: 'password123',
                    bio: 'Peşəkar fotoqraf. Portret və təbiət fotoqrafiyası üzrə ixtisaslaşmışam. 5 ildən çox təcrübə.',
                    avatar: 'https://i.pravatar.cc/150?img=33',
                    city: 'Bakı',
                    works: 25,
                    sales: 18,
                    followers: 350,
                    isAdmin: false
                },
                {
                    id: 5,
                    name: 'Elvin Məlikov',
                    email: 'elvin@example.com',
                    password: 'password123',
                    bio: 'Qrafik dizayner və illüstrator. Müasir və minimal dizayn üslubunda işləyirəm.',
                    avatar: 'https://i.pravatar.cc/150?img=15',
                    city: 'Sumqayıt',
                    works: 30,
                    sales: 22,
                    followers: 450,
                    isAdmin: false
                },
                {
                    id: 6,
                    name: 'Günel Qasımova',
                    email: 'gunel@example.com',
                    password: 'password123',
                    bio: 'Heykəltəraş. Mərmər və gildən əsərlər yaradıram. Müasir və klassik üslubları birləşdirirəm.',
                    avatar: 'https://i.pravatar.cc/150?img=20',
                    city: 'Bakı',
                    works: 12,
                    sales: 9,
                    followers: 180,
                    isAdmin: false
                }
            ]);
        }
        if (!Storage.get('products')) {
            Storage.set('products', [
                {
                    id: 1,
                    name: 'Abşeron Landşaftı',
                    description: 'Yağlı boya ilə çəkilmiş gözəl landşaft. Abşeron yarımadasının unikal təbiətini əks etdirən əsər. 50x70 sm ölçüdə, çərçivələnmiş.',
                    category: 'rəssamlıq',
                    price: 250,
                    image: 'image/sekil 1.jpg',
                    city: 'Bakı',
                    sellerId: 1,
                    sellerName: 'Leyla Məmmədova',
                    status: 'active'
                },
                {
                    id: 2,
                    name: 'Jazz Improvizasiya',
                    description: 'Original jazz kompozisiya. Piano üçün yazılmış, 5 dəqiqəlik əsər. MP3 formatında yüklənə bilər.',
                    category: 'musiqi',
                    price: 75,
                    image: 'image/musical-note.png',
                    city: 'Gəncə',
                    sellerId: 2,
                    sellerName: 'Rəşad Həsənov',
                    status: 'active'
                },
                {
                    id: 3,
                    name: 'Bakı Gecəsi',
                    description: 'Bakının gecə görünüşü. Flame Towers və şəhərin işıqlı panoraması. Yüksək keyfiyyətli fotoşəkil, çap üçün uyğundur.',
                    category: 'fotoqrafiya',
                    price: 120,
                    image: 'image/sekil 2.jpg',
                    city: 'Bakı',
                    sellerId: 3,
                    sellerName: 'Aysel Əliyeva',
                    status: 'active'
                },
                {
                    id: 4,
                    name: 'Müasir Logo Dizayn Paketi',
                    description: 'Müasir və minimal logo dizayn paketi. 3 variant, vektor formatlar (AI, SVG, PDF) daxildir.',
                    category: 'dizayn',
                    price: 200,
                    image: 'image/sekil 3.jpg',
                    city: 'Sumqayıt',
                    sellerId: 4,
                    sellerName: 'Elvin Məlikov',
                    status: 'active'
                },
                {
                    id: 5,
                    name: 'Mərmər Heykəl',
                    description: 'Mərmərdən hazırlanmış klassik heykəl. 30 sm hündürlükdə, əllə işlənmiş. Müasir və klassik üslubları birləşdirir.',
                    category: 'heykəltəraşlıq',
                    price: 450,
                    image: 'image/sekil 1.jpg',
                    city: 'Bakı',
                    sellerId: 5,
                    sellerName: 'Günel Qasımova',
                    status: 'active'
                },
                {
                    id: 6,
                    name: 'Qızıl Günəş',
                    description: 'Akvarel texnikada çəkilmiş günəş batması. Xəzər dənizinin sahilindən görünüş. 40x50 sm.',
                    category: 'rəssamlıq',
                    price: 180,
                    image: 'image/sekil 2.jpg',
                    city: 'Bakı',
                    sellerId: 1,
                    sellerName: 'Leyla Məmmədova',
                    status: 'active'
                },
                {
                    id: 7,
                    name: 'Azərbaycan Xalq Musiqisi',
                    description: 'Azərbaycan xalq musiqisi motivləri ilə yazılmış orkestr əsəri. 10 dəqiqəlik kompozisiya.',
                    category: 'musiqi',
                    price: 100,
                    image: 'image/musical-note.png',
                    city: 'Gəncə',
                    sellerId: 2,
                    sellerName: 'Rəşad Həsənov',
                    status: 'active'
                },
                {
                    id: 8,
                    name: 'Təbiət Seriyası',
                    description: '5 fotoşəkillik təbiət seriyası. Göyçay rayonunun gözəl mənzərələri. Yüksək keyfiyyət.',
                    category: 'fotoqrafiya',
                    price: 150,
                    image: 'image/sekil 3.jpg',
                    city: 'Bakı',
                    sellerId: 3,
                    sellerName: 'Aysel Əliyeva',
                    status: 'active'
                },
                {
                    id: 9,
                    name: 'Gildən Heykəl',
                    description: 'Gildən hazırlanmış müasir heykəl. 25 sm hündürlükdə, unikal dizayn. Əllə işlənmiş, mərmər bazada.',
                    category: 'heykəltəraşlıq',
                    price: 380,
                    image: 'image/sekil 3.jpg',
                    city: 'Bakı',
                    sellerId: 5,
                    sellerName: 'Günel Qasımova',
                    status: 'active'
                },
                {
                    id: 10,
                    name: 'Abstrakt Kompozisiya',
                    description: 'Mərmər və gildən hazırlanmış abstrakt heykəl kompozisiyası. 40 sm hündürlükdə, müasir üslubda.',
                    category: 'heykəltəraşlıq',
                    price: 520,
                    image: 'image/sekil 3.jpg',
                    city: 'Bakı',
                    sellerId: 5,
                    sellerName: 'Günel Qasımova',
                    status: 'active'
                },
                {
                    id: 11,
                    name: 'Klassik Büst',
                    description: 'Mərmərdən hazırlanmış klassik büst. 35 sm hündürlükdə, detallı işləmə. Dekorativ məqsəd üçün ideal.',
                    category: 'heykəltəraşlıq',
                    price: 480,
                    image: 'image/sekil 3.jpg',
                    city: 'Bakı',
                    sellerId: 5,
                    sellerName: 'Günel Qasımova',
                    status: 'active'
                },
                {
                    id: 12,
                    name: 'Müasir Heykəl Seriyası',
                    description: '3 ədəd müasir heykəl seriyası. Müxtəlif materiallardan hazırlanmış, unikal dizayn. Hər biri 20-30 sm.',
                    category: 'heykəltəraşlıq',
                    price: 650,
                    image: 'image/sekil 1.jpg',
                    city: 'Bakı',
                    sellerId: 5,
                    sellerName: 'Günel Qasımova',
                    status: 'active'
                }
            ]);
        }
        if (!Storage.get('exhibitions')) {
            Storage.set('exhibitions', [
                {
                    id: 1,
                    name: 'Müasir Rəssamlıq Sərgisi',
                    description: 'Azərbaycan müasir rəssamlarının ən yaxşı əsərləri. 20-dən çox rəssamın işləri nümayiş olunur. Online formatda 3D qalereyada gəzintiyə çıxın.',
                    type: 'online',
                    image: 'image/sekil 1.jpg',
                    creatorId: 1,
                    creatorName: 'Leyla Məmmədova',
                    date: null,
                    location: null,
                    status: 'active',
                    artworks: [1, 6]
                },
                {
                    id: 2,
                    name: 'Musiqi Festivalı 2024',
                    description: 'Yerli musiqiçilərin canlı konserti. Jazz, klassik və xalq musiqisi janrlarında çıxışlar. Biletlər məhdud saydadır!',
                    type: 'offline',
                    image: 'image/musical-note.png',
                    creatorId: 2,
                    creatorName: 'Rəşad Həsənov',
                    date: '2024-12-15',
                    location: 'Bakı, Heydər Əliyev Mərkəzi, Konsert Zallı',
                    status: 'active'
                },
                {
                    id: 3,
                    name: 'Fotoqrafiya İllüstrasiyaları',
                    description: 'Peşəkar fotoqrafların əsərləri. Portret, landşaft və şəhər fotoqrafiyası. İnteraktiv online qalereya.',
                    type: 'online',
                    image: 'image/sekil 2.jpg',
                    creatorId: 3,
                    creatorName: 'Aysel Əliyeva',
                    date: null,
                    location: null,
                    status: 'active',
                    artworks: [3, 8]
                },
                {
                    id: 4,
                    name: 'Dizayn Günləri',
                    description: 'Müasir dizayn tendensiyaları və innovasiyalar. Qrafik dizaynerlərin işləri, master-klasslar və panel müzakirələr.',
                    type: 'offline',
                    image: 'image/sekil 3.jpg',
                    creatorId: 4,
                    creatorName: 'Elvin Məlikov',
                    date: '2024-12-20',
                    location: 'Bakı, Dizayn Mərkəzi, Nizami küçəsi 123',
                    status: 'active'
                },
                {
                    id: 5,
                    name: 'Heykəltəraşlıq Sərgisi',
                    description: 'Müasir və klassik heykəltəraşlıq əsərləri. Mərmər, gild və digər materiallardan hazırlanmış unikal əsərlər. Online 3D qalereyada.',
                    type: 'online',
                    image: 'image/sekil 2.jpg',
                    creatorId: 5,
                    creatorName: 'Günel Qasımova',
                    date: null,
                    location: null,
                    status: 'active',
                    artworks: [5, 9, 10, 11, 12]
                }
            ]);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    try {
        Storage.init();
    } catch (e) {
        console.error('Storage initialization error:', e);
    }

    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Close modals
    const closeButtons = document.querySelectorAll('.close');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = e.target.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });

    updateNavigation();
    
    let currentPage = window.location.pathname.split('/').pop() || window.location.href.split('/').pop();
    
    if (!currentPage || currentPage === '' || currentPage === 'teze' || !currentPage.includes('.')) {
        const isIndex = document.querySelector('.hero') !== null;
        currentPage = isIndex ? 'index.html' : 'index.html';
    }
    
    currentPage = currentPage.split('?')[0];
    
    if (currentPage === 'index.html' || currentPage === '' || document.querySelector('.hero')) {
        if (typeof loadHomePage === 'function') loadHomePage();
    } else if (currentPage === 'marketplace.html' || document.querySelector('.marketplace-header')) {
        if (typeof loadMarketplace === 'function') loadMarketplace();
    } else if (currentPage === 'profile.html' || document.querySelector('.profile-header')) {
        if (!Auth.isLoggedIn()) {
            alert('Profil səhifəsinə daxil olmaq üçün giriş etməlisiniz!');
            window.location.href = 'login.html';
        } else if (Auth.isAdmin()) {
            alert('Admin istifadəçiləri normal profil səhifəsindən istifadə edə bilməz!');
            window.location.href = 'admin.html';
        } else {
            if (typeof loadProfile === 'function') loadProfile();
        }
    } else if (currentPage === 'exhibition.html' || document.querySelector('.exhibition-header')) {
        if (typeof loadExhibitions === 'function') loadExhibitions();
    } else if (currentPage === 'admin.html' || document.querySelector('.admin-header')) {
        if (!Auth.isLoggedIn() || !Auth.isAdmin()) {
            if (!Auth.isLoggedIn()) {
                alert('Admin paneline daxil olmaq üçün giriş etməlisiniz!');
                window.location.href = 'login.html';
            } else {
                alert('Bu səhifəyə yalnız admin giriş edə bilər!');
                window.location.href = 'index.html';
            }
        } else {
            if (typeof loadAdmin === 'function') loadAdmin();
        }
    } else if (currentPage === 'login.html' || document.querySelector('.auth-section')) {
    }
});

function loadHomePage() {
    loadFeaturedArtists();
    loadFeaturedWorks();
    setupCategoryCards();
}

function loadFeaturedArtists() {
    const artists = Storage.get('users') || [];
    const grid = document.getElementById('featuredArtists');
    if (!grid) return;

    grid.innerHTML = artists.slice(0, 6).map(artist => `
        <div class="artist-card" onclick="viewProfile(${artist.id})">
            <img src="${artist.avatar}" alt="${artist.name}">
            <div class="card-content">
                <h3>${artist.name}</h3>
                <p>${artist.bio}</p>
                <p><strong>${artist.city}</strong></p>
            </div>
        </div>
    `).join('');
}

function loadFeaturedWorks() {
    const products = Storage.get('products') || [];
    const grid = document.getElementById('featuredWorks');
    if (!grid) return;

    grid.innerHTML = products.slice(0, 6).map(product => `
        <div class="work-card" onclick="viewProduct(${product.id})">
            <img src="${product.image}" alt="${product.name}">
            <div class="card-content">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p class="price">${product.price} AZN</p>
            </div>
        </div>
    `).join('');
}

function setupCategoryCards() {
    const cards = document.querySelectorAll('.category-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            window.location.href = `marketplace.html?category=${category}`;
        });
    });
}

function viewProfile(userId) {
    window.location.href = `profile.html?id=${userId}`;
}

function viewProduct(productId) {
    window.location.href = `marketplace.html?product=${productId}`;
}

function loadMarketplace() {
    const products = Storage.get('products') || [];
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    renderProducts(products);
    updateCartCount();

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }

    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const cityFilter = document.getElementById('cityFilter');

    if (categoryFilter) categoryFilter.addEventListener('change', filterProducts);
    if (priceFilter) priceFilter.addEventListener('change', filterProducts);
    if (cityFilter) cityFilter.addEventListener('change', filterProducts);

    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if (category && categoryFilter) {
        categoryFilter.value = category;
        filterProducts();
    }
}

function renderProducts(products) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    if (products.length === 0) {
        grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 2rem;">Məhsul tapılmadı.</p>';
        return;
    }

    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" onclick="viewProduct(${product.id})">
            <div class="card-content">
                <h3 onclick="viewProduct(${product.id})">${product.name}</h3>
                <p onclick="viewProduct(${product.id})">${product.description}</p>
                <p onclick="viewProduct(${product.id})"><strong>Kateqoriya:</strong> ${product.category}</p>
                <p onclick="viewProduct(${product.id})"><strong>Şəhər:</strong> ${product.city}</p>
                <p class="price" onclick="viewProduct(${product.id})">${product.price} AZN</p>
                <p style="font-size: 0.9rem; color: #666;" onclick="viewProduct(${product.id})">Satıcı: ${product.sellerName}</p>
                <button class="btn btn-primary" onclick="addToCart(${product.id}, event)" style="width: 100%; margin-top: 10px;">Səbətə Əlavə Et</button>
            </div>
        </div>
    `).join('');
}

function filterProducts() {
    const products = Storage.get('products') || [];
    const searchTerm = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const category = document.getElementById('categoryFilter')?.value || '';
    const priceRange = document.getElementById('priceFilter')?.value || '';
    const city = document.getElementById('cityFilter')?.value || '';

    let filtered = products.filter(product => {
        const matchesSearch = !searchTerm || 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);
        
        const matchesCategory = !category || product.category === category;
        
        const matchesPrice = !priceRange || (() => {
            if (priceRange === '200+') return product.price >= 200;
            const [min, max] = priceRange.split('-').map(Number);
            return product.price >= min && product.price <= max;
        })();
        
        const matchesCity = !city || product.city === city;
        
        return matchesSearch && matchesCategory && matchesPrice && matchesCity && product.status === 'active';
    });

    renderProducts(filtered);
}

function addProduct() {
    if (!Auth.isLoggedIn()) {
        alert('Məhsul əlavə etmək üçün giriş etməlisiniz!');
        window.location.href = 'login.html';
        return;
    }
    
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateNavigation();
    
    const productForm = document.getElementById('productForm');
    if (productForm) {
        const imageInput = document.getElementById('productImage');
        if (imageInput) {
            imageInput.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    if (!file.type.startsWith('image/')) {
                        alert('Zəhmət olmasa yalnız şəkil faylı seçin!');
                        e.target.value = '';
                        return;
                    }
                    
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        const preview = document.getElementById('imagePreview');
                        const previewImg = document.getElementById('previewImg');
                        if (preview && previewImg) {
                            previewImg.src = event.target.result;
                            preview.style.display = 'block';
                        }
                    };
                    reader.onerror = () => {
                        alert('Şəkil oxunarkən xəta baş verdi!');
                    };
                    reader.readAsDataURL(file);
                }
            });
        }
        
        productForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!Auth.isLoggedIn()) {
                alert('Məhsul əlavə etmək üçün giriş etməlisiniz!');
                window.location.href = 'login.html';
                return;
            }
            
            const currentUser = Auth.getCurrentUser();
            if (!currentUser) {
                alert('İstifadəçi məlumatı tapılmadı!');
                window.location.href = 'login.html';
                return;
            }
            
            const productName = document.getElementById('productName').value.trim();
            const productDescription = document.getElementById('productDescription').value.trim();
            const productPrice = parseFloat(document.getElementById('productPrice').value);
            const productCity = document.getElementById('productCity').value.trim();
            
            if (!productName) {
                alert('Zəhmət olmasa məhsul adını daxil edin!');
                return;
            }
            
            if (!productDescription) {
                alert('Zəhmət olmasa məhsul təsvirini daxil edin!');
                return;
            }
            
            if (isNaN(productPrice) || productPrice <= 0) {
                alert('Zəhmət olmasa düzgün qiymət daxil edin!');
                return;
            }
            
            if (!productCity) {
                alert('Zəhmət olmasa şəhər adını daxil edin!');
                return;
            }
            
            const imageInput = document.getElementById('productImage');
            let imageData = '';
            
            if (imageInput && imageInput.files && imageInput.files[0]) {
                try {
                    imageData = await FileUpload.uploadImage(imageInput.files[0]);
                } catch (error) {
                    alert(error);
                    return;
                }
            } else {
                alert('Zəhmət olmasa şəkil yükləyin!');
                return;
            }
            
            const products = Storage.get('products') || [];
            const newProduct = {
                id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
                name: productName,
                description: productDescription,
                category: document.getElementById('productCategory').value,
                price: productPrice,
                image: imageData,
                city: productCity,
                sellerId: currentUser.id,
                sellerName: currentUser.name,
                status: 'active'
            };
            
            products.push(newProduct);
            Storage.set('products', products);
            
            closeModal('productModal');
            productForm.reset();
            const preview = document.getElementById('imagePreview');
            if (preview) {
                preview.style.display = 'none';
                const previewImg = document.getElementById('previewImg');
                if (previewImg) previewImg.src = '';
            }
            
            if (window.location.pathname.includes('marketplace.html')) {
                loadMarketplace();
            }
            
            alert('Məhsul uğurla əlavə edildi!');
        });
    }
});

function loadProfile() {
    if (!Auth.isLoggedIn()) {
        alert('Profil səhifəsinə daxil olmaq üçün giriş etməlisiniz!');
        window.location.href = 'login.html';
        return;
    }
    
    const currentUser = Auth.getCurrentUser();
    if (!currentUser) {
        alert('İstifadəçi məlumatı tapılmadı!');
        window.location.href = 'index.html';
        return;
    }
    
    if (Auth.isAdmin()) {
        alert('Admin istifadəçiləri normal profil səhifəsindən istifadə edə bilməz!');
        window.location.href = 'admin.html';
        return;
    }
    
    const urlParams = new URLSearchParams(window.location.search);
    const userId = parseInt(urlParams.get('id')) || currentUser.id;
    
    const users = Storage.get('users') || [];
    const user = users.find(u => u.id === userId) || currentUser;
    
    if (user && user.isAdmin) {
        alert('Admin profili görüntülənə bilməz!');
        window.location.href = 'admin.html';
        return;
    }
    
    if (user) {
        const nameParts = user.name.split(' ');
        const fullName = nameParts.length > 1 ? `${nameParts[0]} ${nameParts[1]}` : user.name;
        const surname = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';
        
        document.getElementById('profileName').textContent = fullName;
        if (surname) {
            const nameElement = document.getElementById('profileName');
            nameElement.innerHTML = `${nameParts[0]} <span style="font-weight: 400;">${surname}</span>`;
        }
        document.getElementById('profileBio').textContent = user.bio || 'Bio məlumatı yoxdur.';
        document.getElementById('profileAvatar').src = user.avatar || 'image/logo-removebg-preview.png';
        document.getElementById('worksCount').textContent = user.works || 0;
        document.getElementById('salesCount').textContent = user.sales || 0;
        document.getElementById('followersCount').textContent = user.followers || 0;
    }

    loadPortfolio(userId);
    loadStore(userId);
    loadUserExhibitions(userId);
}

function loadPortfolio(userId) {
    const products = Storage.get('products') || [];
    const userProducts = products.filter(p => p.sellerId === userId);
    const grid = document.getElementById('portfolioGrid');
    
    if (!grid) return;
    
    grid.innerHTML = userProducts.map(product => `
        <div class="work-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="card-content">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
            </div>
        </div>
    `).join('');
}

function loadStore(userId) {
    const products = Storage.get('products') || [];
    const userProducts = products.filter(p => p.sellerId === userId && p.status === 'active');
    const grid = document.getElementById('storeGrid');
    
    if (!grid) return;
    
    grid.innerHTML = userProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <div class="card-content">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <p class="price">${product.price} AZN</p>
            </div>
        </div>
    `).join('');
}

function loadUserExhibitions(userId) {
    const exhibitions = Storage.get('exhibitions') || [];
    const userExhibitions = exhibitions.filter(e => e.creatorId === userId);
    const list = document.getElementById('userExhibitions');
    
    if (!list) return;
    
    list.innerHTML = userExhibitions.map(exhibition => `
        <div class="exhibition-item">
            <img src="${exhibition.image}" alt="${exhibition.name}">
            <div>
                <h3>${exhibition.name}</h3>
                <p>${exhibition.description}</p>
                <p><strong>Növ:</strong> ${exhibition.type === 'online' ? 'Online' : 'Offline'}</p>
                ${exhibition.date ? `<p><strong>Tarix:</strong> ${exhibition.date}</p>` : ''}
                ${exhibition.location ? `<p><strong>Yer:</strong> ${exhibition.location}</p>` : ''}
            </div>
        </div>
    `).join('');
}

function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.profile-content').forEach(tab => {
        tab.classList.add('hidden');
    });
    
    // Remove active class from buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab
    const selectedTab = document.getElementById(tabName + 'Tab');
    if (selectedTab) {
        selectedTab.classList.remove('hidden');
    }
    
    // Add active class to button
    event.target.classList.add('active');
}

function editProfile() {
    const modal = document.getElementById('editModal');
    if (modal) {
        const currentUser = Auth.getCurrentUser();
        if (!currentUser) {
            alert('İstifadəçi məlumatı tapılmadı!');
            return;
        }
        
        const nameElement = document.getElementById('profileName');
        const name = nameElement ? nameElement.textContent.replace(/<[^>]*>/g, '').trim() : currentUser.name;
        const bio = document.getElementById('profileBio') ? document.getElementById('profileBio').textContent : currentUser.bio;
        const avatar = document.getElementById('profileAvatar') ? document.getElementById('profileAvatar').src : currentUser.avatar;
        
        document.getElementById('editName').value = name;
        document.getElementById('editBio').value = bio;
        document.getElementById('editAvatar').value = avatar;
        document.getElementById('editCity').value = currentUser.city || '';
        document.getElementById('editEmail').value = currentUser.email || '';
        
        const avatarFileInput = document.getElementById('editAvatarFile');
        if (avatarFileInput) {
            avatarFileInput.value = '';
        }
        
        modal.style.display = 'block';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        const avatarFileInput = document.getElementById('editAvatarFile');
        if (avatarFileInput) {
            avatarFileInput.addEventListener('change', async (e) => {
                const file = e.target.files[0];
                if (file) {
                    try {
                        const imageData = await FileUpload.uploadImage(file);
                        document.getElementById('editAvatar').value = imageData;
                        const preview = document.getElementById('profileAvatar');
                        if (preview) preview.src = imageData;
                    } catch (error) {
                        alert(error);
                    }
                }
            });
        }
        
        profileForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const currentUser = Auth.getCurrentUser();
            if (!currentUser) {
                alert('İstifadəçi məlumatı tapılmadı!');
                return;
            }
            
            const name = document.getElementById('editName').value;
            const bio = document.getElementById('editBio').value;
            let avatar = document.getElementById('editAvatar').value;
            const city = document.getElementById('editCity').value;
            const email = document.getElementById('editEmail').value;
            
            const avatarFile = document.getElementById('editAvatarFile')?.files[0];
            if (avatarFile) {
                try {
                    avatar = await FileUpload.uploadImage(avatarFile);
                } catch (error) {
                    alert(error);
                    return;
                }
            }
            
            const users = Storage.get('users') || [];
            const userIndex = users.findIndex(u => u.id === currentUser.id);
            if (userIndex !== -1) {
                users[userIndex].name = name;
                users[userIndex].bio = bio;
                users[userIndex].avatar = avatar;
                users[userIndex].city = city;
                users[userIndex].email = email;
                Storage.set('users', users);
            }
            
            const nameParts = name.split(' ');
            const fullName = nameParts.length > 1 ? `${nameParts[0]} ${nameParts[1]}` : name;
            const surname = nameParts.length > 1 ? nameParts.slice(1).join(' ') : '';
            
            const nameElement = document.getElementById('profileName');
            if (nameElement) {
                if (surname) {
                    nameElement.innerHTML = `${nameParts[0]} <span style="font-weight: 400;">${surname}</span>`;
                } else {
                    nameElement.textContent = fullName;
                }
            }
            
            const bioElement = document.getElementById('profileBio');
            if (bioElement) bioElement.textContent = bio;
            
            const avatarElement = document.getElementById('profileAvatar');
            if (avatarElement) avatarElement.src = avatar;
            
            document.getElementById('editModal').style.display = 'none';
            updateNavigation();
            alert('Profil uğurla yeniləndi!');
        });
    }
});

function loadExhibitions() {
    loadOnlineExhibitions();
    loadOfflineExhibitions();
}

function loadOnlineExhibitions() {
    const exhibitions = Storage.get('exhibitions') || [];
    const online = exhibitions.filter(e => e.type === 'online' && e.status === 'active');
    const grid = document.getElementById('onlineExhibitionsGrid');
    
    if (!grid) return;
    
    grid.innerHTML = online.map(exhibition => `
        <div class="exhibition-card" onclick="openGallery(${exhibition.id})">
            <img src="${exhibition.image}" alt="${exhibition.name}">
            <div class="card-content">
                <h3>${exhibition.name}</h3>
                <p>${exhibition.description}</p>
                <p><strong>Yaradıcı:</strong> ${exhibition.creatorName}</p>
            </div>
        </div>
    `).join('');
}

function loadOfflineExhibitions() {
    const exhibitions = Storage.get('exhibitions') || [];
    const offline = exhibitions.filter(e => e.type === 'offline' && e.status === 'active');
    const list = document.getElementById('offlineExhibitionsList');
    
    if (!list) return;
    
    list.innerHTML = offline.map(exhibition => `
        <div class="exhibition-item">
            <img src="${exhibition.image}" alt="${exhibition.name}">
            <div>
                <h3>${exhibition.name}</h3>
                <p>${exhibition.description}</p>
                <p><strong>Tarix:</strong> ${exhibition.date}</p>
                <p><strong>Yer:</strong> ${exhibition.location}</p>
                <p><strong>Yaradıcı:</strong> ${exhibition.creatorName}</p>
            </div>
        </div>
    `).join('');
}

function showExhibitions(type) {
    if (type === 'online') {
        document.getElementById('onlineExhibitions').style.display = 'block';
        document.getElementById('offlineExhibitions').style.display = 'none';
        document.querySelectorAll('.exhibition-types .btn').forEach((btn, idx) => {
            if (idx === 0) btn.classList.add('btn-primary');
            else btn.classList.remove('btn-primary');
        });
    } else {
        document.getElementById('onlineExhibitions').style.display = 'none';
        document.getElementById('offlineExhibitions').style.display = 'block';
        document.querySelectorAll('.exhibition-types .btn').forEach((btn, idx) => {
            if (idx === 1) btn.classList.add('btn-primary');
            else btn.classList.remove('btn-primary');
        });
    }
}

function openGallery(exhibitionId) {
    const exhibitions = Storage.get('exhibitions') || [];
    const exhibition = exhibitions.find(e => e.id === exhibitionId);
    
    if (!exhibition) return;
    
    const modal = document.getElementById('galleryModal');
    const title = document.getElementById('galleryTitle');
    const gallery3D = document.getElementById('gallery3D');
    
    if (title) title.textContent = exhibition.name;
    if (gallery3D) {
        const products = Storage.get('products') || [];
        const artworks = exhibition.artworks || [];
        const exhibitionProducts = products.filter(p => artworks.includes(p.id));
        
        gallery3D.innerHTML = exhibitionProducts.map((product, index) => {
            const angle = (360 / exhibitionProducts.length) * index;
            return `
                <div class="gallery-item-3d" style="transform: rotateY(${angle}deg) translateZ(300px);">
                    <img src="${product.image}" alt="${product.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">
                </div>
            `;
        }).join('');
    }
    
    if (modal) modal.style.display = 'block';
}

let currentRotation = 0;
function rotateGallery(direction) {
    const items = document.querySelectorAll('.gallery-item-3d');
    currentRotation += direction === 'left' ? -45 : 45;
    items.forEach((item, index) => {
        const baseAngle = (360 / items.length) * index;
        item.style.transform = `rotateY(${baseAngle + currentRotation}deg) translateZ(300px)`;
    });
}

function zoomGallery() {
    const gallery = document.getElementById('gallery3D');
    if (gallery) {
        gallery.style.transform = gallery.style.transform.includes('scale') 
            ? gallery.style.transform.replace('scale(1.5)', 'scale(1)')
            : gallery.style.transform + ' scale(1.5)';
    }
}

function addExhibition() {
    const modal = document.getElementById('exhibitionModal');
    if (modal) {
        modal.style.display = 'block';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const exhibitionForm = document.getElementById('exhibitionForm');
    if (exhibitionForm) {
        const typeSelect = document.getElementById('exhibitionType');
        const dateLocationGroup = document.getElementById('dateLocationGroup');
        
        if (typeSelect && dateLocationGroup) {
            typeSelect.addEventListener('change', (e) => {
                dateLocationGroup.style.display = e.target.value === 'offline' ? 'block' : 'none';
            });
        }
        
        exhibitionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const exhibitions = Storage.get('exhibitions') || [];
            const type = document.getElementById('exhibitionType').value;
            
            const newExhibition = {
                id: exhibitions.length > 0 ? Math.max(...exhibitions.map(e => e.id)) + 1 : 1,
                name: document.getElementById('exhibitionName').value,
                description: document.getElementById('exhibitionDescription').value,
                type: type,
                image: document.getElementById('exhibitionImage').value,
                creatorId: 1,
                creatorName: 'Cari İstifadəçi',
                date: type === 'offline' ? document.getElementById('exhibitionDate').value : null,
                location: type === 'offline' ? document.getElementById('exhibitionLocation').value : null,
                status: 'active',
                artworks: []
            };
            
            exhibitions.push(newExhibition);
            Storage.set('exhibitions', exhibitions);
            
            document.getElementById('exhibitionModal').style.display = 'none';
            exhibitionForm.reset();
            loadExhibitions();
            alert('Sərgi uğurla əlavə edildi!');
        });
    }
});

function loadAdmin() {
    if (!Auth.isLoggedIn()) {
        alert('Admin paneline daxil olmaq üçün giriş etməlisiniz!');
        window.location.href = 'login.html';
        return;
    }
    
    if (!Auth.isAdmin()) {
        alert('Bu səhifəyə yalnız admin giriş edə bilər!');
        window.location.href = 'index.html';
        return;
    }
    
    loadAdminUsers();
    loadAdminProducts();
    loadAdminExhibitions();
    loadAdminStats();
}

function showAdminTab(tabName) {
    document.querySelectorAll('.admin-content').forEach(tab => {
        tab.classList.add('hidden');
    });
    
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    const selectedTab = document.getElementById(tabName + 'Tab');
    if (selectedTab) {
        selectedTab.classList.remove('hidden');
    }
    
    event.target.classList.add('active');
}

function loadAdminUsers() {
    const users = Storage.get('users') || [];
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.city}</td>
            <td><span class="status-badge active">Aktiv</span></td>
            <td>
                <div class="admin-actions">
                    <button class="btn-small btn-edit-small" onclick="editUser(${user.id})">Redaktə</button>
                    <button class="btn-small btn-delete" onclick="deleteUser(${user.id})">Sil</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function loadAdminProducts() {
    const products = Storage.get('products') || [];
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = products.map(product => `
        <tr>
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.price} AZN</td>
            <td>${product.sellerName}</td>
            <td><span class="status-badge ${product.status}">${product.status === 'active' ? 'Aktiv' : 'Qeyri-aktiv'}</span></td>
            <td>
                <div class="admin-actions">
                    <button class="btn-small btn-edit-small" onclick="editProduct(${product.id})">Redaktə</button>
                    <button class="btn-small btn-delete" onclick="deleteProduct(${product.id})">Sil</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function loadAdminExhibitions() {
    const exhibitions = Storage.get('exhibitions') || [];
    const tbody = document.getElementById('exhibitionsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = exhibitions.map(exhibition => `
        <tr>
            <td>${exhibition.id}</td>
            <td>${exhibition.name}</td>
            <td>${exhibition.type === 'online' ? 'Online' : 'Offline'}</td>
            <td>${exhibition.date || '-'}</td>
            <td>${exhibition.creatorName}</td>
            <td><span class="status-badge ${exhibition.status}">${exhibition.status === 'active' ? 'Aktiv' : 'Qeyri-aktiv'}</span></td>
            <td>
                <div class="admin-actions">
                    <button class="btn-small btn-edit-small" onclick="editExhibition(${exhibition.id})">Redaktə</button>
                    <button class="btn-small btn-delete" onclick="deleteExhibition(${exhibition.id})">Sil</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function loadAdminStats() {
    const users = Storage.get('users') || [];
    const products = Storage.get('products') || [];
    const exhibitions = Storage.get('exhibitions') || [];
    
    document.getElementById('totalUsers').textContent = users.length;
    document.getElementById('totalProducts').textContent = products.length;
    document.getElementById('totalExhibitions').textContent = exhibitions.filter(e => e.status === 'active').length;
    document.getElementById('totalSales').textContent = products.filter(p => p.status === 'sold').length;
}

function searchUsers() {
    const searchTerm = document.getElementById('userSearch').value.toLowerCase();
    const users = Storage.get('users') || [];
    const filtered = users.filter(user => 
        user.name.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm) ||
        user.city.toLowerCase().includes(searchTerm)
    );
    
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = filtered.map(user => `
        <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.city}</td>
            <td><span class="status-badge active">Aktiv</span></td>
            <td>
                <div class="admin-actions">
                    <button class="btn-small btn-edit-small" onclick="editUser(${user.id})">Redaktə</button>
                    <button class="btn-small btn-delete" onclick="deleteUser(${user.id})">Sil</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function searchProducts() {
    const searchTerm = document.getElementById('productSearch').value.toLowerCase();
    const products = Storage.get('products') || [];
    const filtered = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm) ||
        product.sellerName.toLowerCase().includes(searchTerm)
    );
    
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = filtered.map(product => `
        <tr>
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.price} AZN</td>
            <td>${product.sellerName}</td>
            <td><span class="status-badge ${product.status}">${product.status === 'active' ? 'Aktiv' : 'Qeyri-aktiv'}</span></td>
            <td>
                <div class="admin-actions">
                    <button class="btn-small btn-edit-small" onclick="editProduct(${product.id})">Redaktə</button>
                    <button class="btn-small btn-delete" onclick="deleteProduct(${product.id})">Sil</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function searchExhibitions() {
    const searchTerm = document.getElementById('exhibitionSearch').value.toLowerCase();
    const exhibitions = Storage.get('exhibitions') || [];
    const filtered = exhibitions.filter(exhibition => 
        exhibition.name.toLowerCase().includes(searchTerm) ||
        exhibition.type.toLowerCase().includes(searchTerm) ||
        exhibition.creatorName.toLowerCase().includes(searchTerm)
    );
    
    const tbody = document.getElementById('exhibitionsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = filtered.map(exhibition => `
        <tr>
            <td>${exhibition.id}</td>
            <td>${exhibition.name}</td>
            <td>${exhibition.type === 'online' ? 'Online' : 'Offline'}</td>
            <td>${exhibition.date || '-'}</td>
            <td>${exhibition.creatorName}</td>
            <td><span class="status-badge ${exhibition.status}">${exhibition.status === 'active' ? 'Aktiv' : 'Qeyri-aktiv'}</span></td>
            <td>
                <div class="admin-actions">
                    <button class="btn-small btn-edit-small" onclick="editExhibition(${exhibition.id})">Redaktə</button>
                    <button class="btn-small btn-delete" onclick="deleteExhibition(${exhibition.id})">Sil</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function deleteUser(userId) {
    if (confirm('Bu istifadəçini silmək istədiyinizə əminsiniz?')) {
        const users = Storage.get('users') || [];
        const filtered = users.filter(u => u.id !== userId);
        Storage.set('users', filtered);
        loadAdminUsers();
        loadAdminStats();
    }
}

function deleteProduct(productId) {
    if (confirm('Bu məhsulu silmək istədiyinizə əminsiniz?')) {
        const products = Storage.get('products') || [];
        const filtered = products.filter(p => p.id !== productId);
        Storage.set('products', filtered);
        loadAdminProducts();
        loadAdminStats();
    }
}

function deleteExhibition(exhibitionId) {
    if (confirm('Bu sərgini silmək istədiyinizə əminsiniz?')) {
        const exhibitions = Storage.get('exhibitions') || [];
        const filtered = exhibitions.filter(e => e.id !== exhibitionId);
        Storage.set('exhibitions', filtered);
        loadAdminExhibitions();
        loadAdminStats();
    }
}

function editUser(userId) {
    alert('Redaktə funksiyası tezliklə əlavə ediləcək.');
}

function editProduct(productId) {
    alert('Redaktə funksiyası tezliklə əlavə ediləcək.');
}

function editExhibition(exhibitionId) {
    alert('Redaktə funksiyası tezliklə əlavə ediləcək.');
}

function showAuthTab(tab) {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const loginBtn = document.querySelectorAll('.auth-tab-btn')[0];
    const signupBtn = document.querySelectorAll('.auth-tab-btn')[1];
    
    if (tab === 'login') {
        if (loginForm) loginForm.classList.remove('hidden');
        if (signupForm) signupForm.classList.add('hidden');
        if (loginBtn) loginBtn.classList.add('active');
        if (signupBtn) signupBtn.classList.remove('active');
    } else {
        if (loginForm) loginForm.classList.add('hidden');
        if (signupForm) signupForm.classList.remove('hidden');
        if (loginBtn) loginBtn.classList.remove('active');
        if (signupBtn) signupBtn.classList.add('active');
    }
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const errorElement = document.getElementById('loginError');
    
    if (!email || !password) {
        if (errorElement) {
            errorElement.textContent = 'Zəhmət olmasa email və şifrə daxil edin!';
            errorElement.style.display = 'block';
        }
        return;
    }
    
    const user = Auth.login(email, password);
    if (user) {
        if (errorElement) {
            errorElement.style.display = 'none';
        }
        updateNavigation();
        if (user.isAdmin) {
            window.location.href = 'admin.html';
        } else {
            window.location.href = 'index.html';
        }
    } else {
        if (errorElement) {
            errorElement.textContent = 'Email və ya şifrə yanlışdır! Zəhmət olmasa düzgün məlumatları daxil edin.';
            errorElement.style.display = 'block';
        }
    }
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const passwordConfirm = document.getElementById('signupPasswordConfirm').value;
    const city = document.getElementById('signupCity').value;
    const bio = document.getElementById('signupBio').value;
    const errorElement = document.getElementById('signupError');
    
    if (password !== passwordConfirm) {
        if (errorElement) {
            errorElement.textContent = 'Şifrələr uyğun gəlmir!';
            errorElement.style.display = 'block';
        }
        return;
    }
    
    if (password.length < 6) {
        if (errorElement) {
            errorElement.textContent = 'Şifrə ən azı 6 simvol olmalıdır!';
            errorElement.style.display = 'block';
        }
        return;
    }
    
    const users = Storage.get('users') || [];
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        if (errorElement) {
            errorElement.textContent = 'Bu email artıq istifadə olunur!';
            errorElement.style.display = 'block';
        }
        return;
    }
    
    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name: name,
        email: email,
        password: password,
        bio: bio,
        avatar: 'https://via.placeholder.com/150',
        city: city,
        works: 0,
        sales: 0,
        followers: 0,
        isAdmin: false
    };
    
    users.push(newUser);
    Storage.set('users', users);
    
    // Auto login
    localStorage.setItem('currentUserId', newUser.id);
    updateNavigation();
    alert('Qeydiyyat uğurla tamamlandı!');
    window.location.href = 'index.html';
}

function logout() {
    Auth.logout();
    updateNavigation();
    window.location.href = 'index.html';
}

function handleProfileClick(event) {
    event.preventDefault();
    
    if (!Auth.isLoggedIn()) {
        if (confirm('Profil səhifəsinə daxil olmaq üçün giriş etməlisiniz. Giriş səhifəsinə yönləndirilsiniz?')) {
            window.location.href = 'login.html';
        }
        return false;
    }
    
    const currentUser = Auth.getCurrentUser();
    if (!currentUser) {
        alert('İstifadəçi məlumatı tapılmadı!');
        window.location.href = 'login.html';
        return false;
    }
    
    if (Auth.isAdmin()) {
        window.location.href = 'admin.html';
        return false;
    } else {
        window.location.href = `profile.html?id=${currentUser.id}`;
        return false;
    }
}

function updateNavigation() {
    const navMenus = document.querySelectorAll('.nav-menu');
    const isLoggedIn = Auth.isLoggedIn();
    const currentUser = Auth.getCurrentUser();
    const isAdmin = Auth.isAdmin();
    
    navMenus.forEach(navMenu => {
        if (!navMenu) return;
        
        const existingAuth = navMenu.querySelector('.auth-buttons');
        if (existingAuth) {
            existingAuth.remove();
        }
        
        const existingProfileLink = navMenu.querySelector('li a[href="profile.html"]');
        if (existingProfileLink) {
            existingProfileLink.setAttribute('onclick', 'handleProfileClick(event)');
        }
        
        const authButtons = document.createElement('li');
        authButtons.className = 'auth-buttons';
        
        if (isLoggedIn && currentUser) {
            const nameParts = currentUser.name.split(' ');
            const displayName = nameParts.length > 1 ? `${nameParts[0]} ${nameParts[1]}` : currentUser.name;
            
            if (isAdmin) {
                authButtons.innerHTML = `
                    <a href="admin.html">${displayName}</a>
                    <a href="#" onclick="logout(); return false;" style="margin-left: 10px;">Çıxış</a>
                `;
            } else {
                authButtons.innerHTML = `
                    <a href="profile.html?id=${currentUser.id}">${displayName}</a>
                    <a href="#" onclick="logout(); return false;" style="margin-left: 10px;">Çıxış</a>
                `;
            }
        } else {
            authButtons.innerHTML = '<a href="login.html">Giriş / Qeydiyyat</a>';
        }
        
        navMenu.appendChild(authButtons);
    });
    
    updateCartCount();
}

const Cart = {
    get: () => {
        return Storage.get('cart') || [];
    },
    set: (cart) => {
        Storage.set('cart', cart);
        updateCartCount();
    },
    add: (productId) => {
        const products = Storage.get('products') || [];
        const product = products.find(p => p.id === productId);
        if (!product) return false;
        
        let cart = Cart.get();
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        Cart.set(cart);
        return true;
    },
    remove: (productId) => {
        let cart = Cart.get();
        cart = cart.filter(item => item.id !== productId);
        Cart.set(cart);
    },
    updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
            Cart.remove(productId);
            return;
        }
        
        let cart = Cart.get();
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity = quantity;
            Cart.set(cart);
        }
    },
    clear: () => {
        Cart.set([]);
    },
    getTotal: () => {
        const cart = Cart.get();
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.05;
        const total = subtotal + tax;
        return { subtotal, tax, total };
    }
};

function updateCartCount() {
    const cart = Cart.get();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(el => {
        if (el) el.textContent = count;
    });
}

function addToCart(productId, event) {
    if (event) {
        event.stopPropagation();
    }
    
    if (!Auth.isLoggedIn()) {
        alert('Səbətə əlavə etmək üçün giriş etməlisiniz!');
        window.location.href = 'login.html';
        return;
    }
    
    if (Cart.add(productId)) {
        alert('Məhsul səbətə əlavə edildi!');
    } else {
        alert('Məhsul tapılmadı!');
    }
}

function openCart(event) {
    if (event) {
        event.preventDefault();
    }
    
    if (!Auth.isLoggedIn()) {
        alert('Səbətə baxmaq üçün giriş etməlisiniz!');
        window.location.href = 'login.html';
        return;
    }
    
    const cart = Cart.get();
    const modal = document.getElementById('cartModal');
    const cartItems = document.getElementById('cartItems');
    
    if (!modal || !cartItems) return;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; padding: 2rem;">Səbətiniz boşdur.</p>';
        document.getElementById('cartSummary').style.display = 'none';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div style="display: flex; gap: 15px; padding: 15px; border-bottom: 1px solid #eee; align-items: center;">
                <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 8px;">
                <div style="flex: 1;">
                    <h4 style="margin: 0 0 5px 0;">${item.name}</h4>
                    <p style="margin: 0; color: #666;">${item.price} AZN</p>
                </div>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <button onclick="Cart.updateQuantity(${item.id}, ${item.quantity - 1}); renderCart();" style="width: 30px; height: 30px; border: none; background: #f0f0f0; border-radius: 4px; cursor: pointer;">-</button>
                    <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
                    <button onclick="Cart.updateQuantity(${item.id}, ${item.quantity + 1}); renderCart();" style="width: 30px; height: 30px; border: none; background: #f0f0f0; border-radius: 4px; cursor: pointer;">+</button>
                    <button onclick="Cart.remove(${item.id}); renderCart();" style="margin-left: 10px; padding: 5px 10px; background: #ff4444; color: white; border: none; border-radius: 4px; cursor: pointer;">Sil</button>
                </div>
            </div>
        `).join('');
        
        document.getElementById('cartSummary').style.display = 'block';
        const totals = Cart.getTotal();
        document.getElementById('cartSubtotal').textContent = totals.subtotal.toFixed(2) + ' AZN';
        document.getElementById('cartTax').textContent = totals.tax.toFixed(2) + ' AZN';
        document.getElementById('cartTotal').textContent = totals.total.toFixed(2) + ' AZN';
    }
    
    modal.style.display = 'block';
}

function renderCart() {
    openCart();
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

function openCheckout() {
    const cart = Cart.get();
    if (cart.length === 0) {
        alert('Səbətiniz boşdur!');
        return;
    }
    
    closeModal('cartModal');
    
    const modal = document.getElementById('checkoutModal');
    if (!modal) return;
    
    const totals = Cart.getTotal();
    document.getElementById('checkoutSubtotal').textContent = totals.subtotal.toFixed(2) + ' AZN';
    document.getElementById('checkoutTax').textContent = totals.tax.toFixed(2) + ' AZN';
    document.getElementById('checkoutTotal').textContent = totals.total.toFixed(2) + ' AZN';
    
    modal.style.display = 'block';
}

document.addEventListener('DOMContentLoaded', () => {
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
            const cardName = document.getElementById('cardName').value;
            const cardExpiry = document.getElementById('cardExpiry').value;
            const cardCVV = document.getElementById('cardCVV').value;
            
            if (cardNumber.length < 16 || cardNumber.length > 19) {
                alert('Zəhmət olmasa düzgün kart nömrəsi daxil edin!');
                return;
            }
            
            if (!cardName.trim()) {
                alert('Zəhmət olmasa kart sahibinin adını daxil edin!');
                return;
            }
            
            if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
                alert('Zəhmət olmasa düzgün son istifadə tarixi daxil edin (MM/YY)!');
                return;
            }
            
            if (!/^\d{3}$/.test(cardCVV)) {
                alert('Zəhmət olmasa düzgün CVV daxil edin!');
                return;
            }
            
            Cart.clear();
            closeModal('checkoutModal');
            alert('Ödəniş uğurla tamamlandı! Təşəkkür edirik!');
            updateCartCount();
            if (window.location.pathname.includes('marketplace.html')) {
                loadMarketplace();
            }
        });
    }
    
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s/g, '');
            value = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = value;
        });
    }
    
    const cardExpiryInput = document.getElementById('cardExpiry');
    if (cardExpiryInput) {
        cardExpiryInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            e.target.value = value;
        });
    }
    
    const cardCVVInput = document.getElementById('cardCVV');
    if (cardCVVInput) {
        cardCVVInput.addEventListener('input', (e) => {
            e.target.value = e.target.value.replace(/\D/g, '').substring(0, 3);
        });
    }
    
    window.onclick = (event) => {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
    };
});

