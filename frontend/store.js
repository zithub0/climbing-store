// 클라이밍 스토어 JavaScript 기능

// 전역 상태 관리
window.climbStore = {
    cart: JSON.parse(localStorage.getItem('cart') || '[]'),
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    products: []
};

// API 호출 함수
async function apiCall(endpoint, options = {}) {
    try {
        const response = await fetch(`http://localhost:8000/api${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error('API 호출 실패:', error);
        showNotification('서버 연결에 실패했습니다', 'error');
        return null;
    }
}

// 제품 데이터 로드
async function loadProducts() {
    const data = await apiCall('/products');
    if (data) {
        window.climbStore.products = data.products;
        updateProductDisplay();
        console.log('✅ 제품 데이터 로드 완료:', data.products.length + '개');
    }
}

// 제품 표시 업데이트
function updateProductDisplay() {
    const productContainer = document.querySelector('.product-grid');
    if (!productContainer) return;

    productContainer.innerHTML = window.climbStore.products.map(product => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="h-48 bg-gray-200 flex items-center justify-center text-6xl">
                ${getProductIcon(product.category)}
            </div>
            <div class="p-6">
                <h3 class="text-lg font-semibold mb-2">${product.name}</h3>
                <div class="flex items-center mb-2">
                    <div class="flex text-yellow-400">
                        ${'⭐'.repeat(Math.floor(product.rating))}
                    </div>
                    <span class="text-sm text-gray-600 ml-2">(${product.review_count})</span>
                </div>
                <div class="flex items-center justify-between">
                    <div>
                        <span class="text-2xl font-bold text-orange-600">
                            ${product.price.toLocaleString()}원
                        </span>
                        ${product.compare_price ? `
                            <span class="text-sm text-gray-500 line-through ml-2">
                                ${product.compare_price.toLocaleString()}원
                            </span>
                        ` : ''}
                    </div>
                    <button 
                        class="bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-lg transition-colors add-to-cart-btn"
                        onclick="addToCart(${product.id})"
                    >
                        장바구니
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// 제품 아이콘 매핑
function getProductIcon(category) {
    const iconMap = {
        '하네스': '🎽',
        '다이나믹 로프': '🪢',
        '클라이밍 슈즈': '👟',
        '헬멧': '⛑️',
        '카라비너': '🔗',
        '홀드': '🧗',
        '초크': '🤏'
    };
    return iconMap[category] || '📦';
}

// 장바구니에 추가
function addToCart(productId) {
    const product = window.climbStore.products.find(p => p.id === productId);
    if (!product) {
        showNotification('제품을 찾을 수 없습니다', 'error');
        return;
    }

    // 기존 장바구니에서 찾기
    const existingItem = window.climbStore.cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
        showNotification(`${product.name} 수량이 증가되었습니다`, 'success');
    } else {
        window.climbStore.cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: getProductIcon(product.category),
            quantity: 1
        });
        showNotification(`${product.name}이(가) 장바구니에 추가되었습니다`, 'success');
    }
    
    // 로컬 스토리지에 저장
    localStorage.setItem('cart', JSON.stringify(window.climbStore.cart));
    updateCartBadge();
}

// 장바구니 뱃지 업데이트
function updateCartBadge() {
    const cartCount = window.climbStore.cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartBtn = document.querySelector('.cart-btn');
    
    if (cartBtn) {
        cartBtn.innerHTML = `🛍️ ${cartCount > 0 ? `(${cartCount})` : ''}`;
    }
}

// 장바구니 보기 (완전 인라인 스타일)
function showCart() {
    const cartItems = window.climbStore.cart;
    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const cartHTML = `
        <div id="cart-overlay" onclick="closeCart()" style="
            position: fixed; 
            top: 0; 
            left: 0; 
            width: 100%; 
            height: 100%; 
            background: rgba(0,0,0,0.6); 
            z-index: 999999; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            padding: 20px;
            opacity: 0;
            transition: opacity 0.3s ease;
        ">
            <div id="cart-modal" onclick="event.stopPropagation()" style="
                background: white; 
                border-radius: 15px; 
                box-shadow: 0 20px 40px rgba(0,0,0,0.3); 
                width: 100%; 
                max-width: 600px; 
                max-height: 80vh; 
                overflow: hidden;
                transform: scale(0.9);
                transition: transform 0.3s ease;
            ">
                <!-- 헤더 -->
                <div style="
                    display: flex; 
                    justify-content: space-between; 
                    align-items: center; 
                    padding: 20px; 
                    border-bottom: 2px solid #f3f4f6; 
                    background: linear-gradient(45deg, #fff7ed, #ffedd5);
                ">
                    <div style="display: flex; align-items: center;">
                        <span style="font-size: 2rem; margin-right: 10px;">🛍️</span>
                        <div>
                            <h2 style="font-size: 1.5rem; font-weight: bold; color: #1f2937; margin: 0;">장바구니</h2>
                            ${cartItems.length > 0 ? `<p style="font-size: 0.9rem; color: #6b7280; margin: 0;">${cartItems.reduce((sum, item) => sum + item.quantity, 0)}개 상품</p>` : ''}
                        </div>
                    </div>
                    <button onclick="closeCart()" style="
                        background: none; 
                        border: none; 
                        font-size: 1.5rem; 
                        color: #6b7280; 
                        cursor: pointer; 
                        padding: 10px;
                        border-radius: 50%;
                        width: 40px;
                        height: 40px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    ">✕</button>
                </div>
                
                <!-- 내용 -->
                <div style="
                    padding: 20px; 
                    max-height: 50vh; 
                    overflow-y: auto;
                ">
                    ${cartItems.length === 0 ? `
                        <div style="text-align: center; padding: 40px 20px;">
                            <div style="font-size: 4rem; margin-bottom: 20px;">🛒</div>
                            <h3 style="font-size: 1.2rem; font-weight: 600; color: #1f2937; margin-bottom: 10px;">장바구니가 비어있습니다</h3>
                            <p style="color: #6b7280; margin-bottom: 20px;">마음에 드는 제품을 담아보세요!</p>
                            <button onclick="closeCart()" style="
                                background: #ea580c; 
                                color: white; 
                                padding: 12px 24px; 
                                border-radius: 8px; 
                                font-weight: 600; 
                                border: none; 
                                cursor: pointer;
                                font-size: 1rem;
                            ">쇼핑하러 가기</button>
                        </div>
                    ` : cartItems.map(item => `
                        <div style="
                            display: flex; 
                            align-items: center; 
                            padding: 15px; 
                            margin-bottom: 15px; 
                            background: #f9fafb; 
                            border-radius: 10px;
                            border: 1px solid #e5e7eb;
                        ">
                            <div style="
                                font-size: 2.5rem; 
                                margin-right: 15px; 
                                background: white; 
                                padding: 10px; 
                                border-radius: 8px; 
                                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                            ">${item.image}</div>
                            <div style="flex: 1;">
                                <h4 style="font-size: 1.1rem; font-weight: 600; color: #1f2937; margin: 0 0 5px 0;">${item.name}</h4>
                                <p style="font-size: 1.2rem; font-weight: bold; color: #ea580c; margin: 0 0 5px 0;">${item.price.toLocaleString()}원</p>
                                <p style="font-size: 0.9rem; color: #6b7280; margin: 0;">소계: ${(item.price * item.quantity).toLocaleString()}원</p>
                            </div>
                            <div style="display: flex; flex-direction: column; align-items: center; gap: 10px;">
                                <div style="
                                    display: flex; 
                                    align-items: center; 
                                    background: white; 
                                    border-radius: 8px; 
                                    border: 2px solid #e5e7eb;
                                ">
                                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})" style="
                                        background: none; 
                                        border: none; 
                                        padding: 10px 15px; 
                                        cursor: pointer; 
                                        font-size: 1.2rem; 
                                        font-weight: bold;
                                        color: #6b7280;
                                    ">-</button>
                                    <span style="
                                        padding: 10px 15px; 
                                        font-weight: bold; 
                                        color: #1f2937; 
                                        min-width: 40px; 
                                        text-align: center;
                                    ">${item.quantity}</span>
                                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})" style="
                                        background: none; 
                                        border: none; 
                                        padding: 10px 15px; 
                                        cursor: pointer; 
                                        font-size: 1.2rem; 
                                        font-weight: bold;
                                        color: #6b7280;
                                    ">+</button>
                                </div>
                                <button onclick="removeFromCart(${item.id})" style="
                                    background: #fef2f2; 
                                    color: #dc2626; 
                                    border: none; 
                                    padding: 5px 10px; 
                                    border-radius: 5px; 
                                    font-size: 0.8rem; 
                                    cursor: pointer;
                                ">🗑️ 삭제</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <!-- 푸터 -->
                ${cartItems.length > 0 ? `
                    <div style="
                        border-top: 2px solid #f3f4f6; 
                        background: #f9fafb; 
                        padding: 20px;
                    ">
                        <div style="
                            background: white; 
                            border-radius: 10px; 
                            padding: 15px; 
                            margin-bottom: 15px; 
                            border: 1px solid #e5e7eb;
                        ">
                            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                                <span style="color: #6b7280;">상품 합계:</span>
                                <span style="font-weight: 600; color: #1f2937;">${total.toLocaleString()}원</span>
                            </div>
                            <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                                <span style="color: #6b7280;">배송비:</span>
                                <span style="font-weight: 600; color: ${total >= 50000 ? '#059669' : '#1f2937'};">${total >= 50000 ? '무료' : '3,000원'}</span>
                            </div>
                            ${total < 50000 ? `
                                <div style="
                                    font-size: 0.9rem; 
                                    color: #ea580c; 
                                    background: #fff7ed; 
                                    padding: 8px; 
                                    border-radius: 6px; 
                                    margin-bottom: 8px;
                                ">💡 ${(50000 - total).toLocaleString()}원 더 구매하시면 무료배송!</div>
                            ` : ''}
                            <div style="border-top: 1px solid #e5e7eb; padding-top: 8px;">
                                <div style="display: flex; justify-content: space-between; align-items: center;">
                                    <span style="font-size: 1.1rem; font-weight: bold; color: #1f2937;">총 결제금액:</span>
                                    <span style="font-size: 1.4rem; font-weight: bold; color: #ea580c;">${(total >= 50000 ? total : total + 3000).toLocaleString()}원</span>
                                </div>
                            </div>
                        </div>
                        <div style="display: flex; gap: 10px;">
                            <button onclick="closeCart()" style="
                                flex: 1; 
                                background: #f3f4f6; 
                                color: #374151; 
                                border: none; 
                                padding: 15px; 
                                border-radius: 8px; 
                                font-weight: 600; 
                                cursor: pointer;
                                font-size: 1rem;
                            ">쇼핑 계속하기</button>
                            <button onclick="goToCheckout()" style="
                                flex: 1; 
                                background: #ea580c; 
                                color: white; 
                                border: none; 
                                padding: 15px; 
                                border-radius: 8px; 
                                font-weight: 600; 
                                cursor: pointer;
                                font-size: 1rem;
                                box-shadow: 0 4px 8px rgba(234, 88, 12, 0.3);
                            ">주문하기</button>
                        </div>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', cartHTML);
    
    // 애니메이션
    setTimeout(() => {
        document.getElementById('cart-overlay').style.opacity = '1';
        document.getElementById('cart-modal').style.transform = 'scale(1)';
    }, 10);
}

// 장바구니 닫기
function closeCart() {
    const cartModal = document.getElementById('cart-modal');
    const cartOverlay = document.getElementById('cart-overlay');
    
    if (cartModal && cartOverlay) {
        cartModal.style.transform = 'scale(0.9)';
        cartOverlay.style.opacity = '0';
        
        setTimeout(() => {
            const overlay = document.getElementById('cart-overlay');
            if (overlay) {
                overlay.remove();
            }
        }, 300);
    }
}

// 장바구니에서 제품 제거
function removeFromCart(productId) {
    window.climbStore.cart = window.climbStore.cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(window.climbStore.cart));
    updateCartBadge();
    
    const product = window.climbStore.products.find(p => p.id === productId);
    if (product) {
        showNotification(`${product.name}이(가) 장바구니에서 제거되었습니다`, 'info');
    }
    
    // 장바구니 다시 열기
    closeCart();
    setTimeout(() => showCart(), 100);
}

// 장바구니 수량 업데이트
function updateCartQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    const item = window.climbStore.cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(window.climbStore.cart));
        updateCartBadge();
        
        // 장바구니 다시 열기 (부드러운 업데이트)
        closeCart();
        setTimeout(() => showCart(), 100);
    }
}

// 결제 페이지로 이동
function goToCheckout() {
    showNotification('결제 기능은 개발 중입니다', 'info');
    console.log('주문 상품:', window.climbStore.cart);
}

// 검색 기능
async function searchProducts(query) {
    if (!query.trim()) {
        loadProducts(); // 전체 제품 로드
        return;
    }
    
    const data = await apiCall(`/products/search?q=${encodeURIComponent(query)}`);
    if (data) {
        window.climbStore.products = data.products;
        updateProductDisplay();
        showNotification(`"${query}" 검색 결과: ${data.products.length}개`, 'info');
    }
}

// 알림 표시
function showNotification(message, type = 'info') {
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        info: '#3b82f6'
    };
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colors[type]};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 999999;
        font-weight: 500;
        transition: all 0.3s ease;
        opacity: 0;
        transform: translateX(100px);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // 애니메이션
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // 3초 후 제거
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100px)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// 로그인 기능
async function login(email, password) {
    const data = await apiCall('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
    });
    
    if (data && data.user) {
        window.climbStore.user = data.user;
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('token', data.token);
        showNotification(`환영합니다, ${data.user.first_name}님!`, 'success');
        updateUserDisplay();
        return true;
    }
    return false;
}

// 로그아웃
function logout() {
    window.climbStore.user = null;
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    showNotification('로그아웃되었습니다', 'info');
    updateUserDisplay();
}

// 사용자 표시 업데이트
function updateUserDisplay() {
    const userBtn = document.querySelector('.user-btn');
    if (userBtn) {
        if (window.climbStore.user) {
            userBtn.innerHTML = `👤 ${window.climbStore.user.first_name}`;
            userBtn.onclick = logout;
        } else {
            userBtn.innerHTML = '👤';
            userBtn.onclick = showLoginModal;
        }
    }
}

// 로그인 모달 표시
function showLoginModal() {
    const modalHTML = `
        <div style="
            position: fixed; 
            top: 0; 
            left: 0; 
            width: 100%; 
            height: 100%; 
            background: rgba(0,0,0,0.6); 
            z-index: 999999; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            padding: 20px;
        " onclick="closeLoginModal()">
            <div onclick="event.stopPropagation()" style="
                background: white; 
                border-radius: 15px; 
                padding: 30px; 
                width: 100%; 
                max-width: 400px;
                box-shadow: 0 20px 40px rgba(0,0,0,0.3);
            ">
                <div style="
                    display: flex; 
                    justify-content: space-between; 
                    align-items: center; 
                    margin-bottom: 25px;
                ">
                    <h2 style="font-size: 1.5rem; font-weight: bold; margin: 0;">로그인</h2>
                    <button onclick="closeLoginModal()" style="
                        background: none; 
                        border: none; 
                        font-size: 1.2rem; 
                        color: #6b7280; 
                        cursor: pointer;
                    ">✕</button>
                </div>
                
                <form onsubmit="handleLogin(event)">
                    <div style="margin-bottom: 20px;">
                        <label style="display: block; font-weight: 500; margin-bottom: 8px;">이메일</label>
                        <input type="email" id="loginEmail" required style="
                            width: 100%; 
                            padding: 12px; 
                            border: 2px solid #e5e7eb; 
                            border-radius: 8px; 
                            font-size: 1rem;
                            box-sizing: border-box;
                        " placeholder="test@example.com">
                    </div>
                    
                    <div style="margin-bottom: 25px;">
                        <label style="display: block; font-weight: 500; margin-bottom: 8px;">비밀번호</label>
                        <input type="password" id="loginPassword" required style="
                            width: 100%; 
                            padding: 12px; 
                            border: 2px solid #e5e7eb; 
                            border-radius: 8px; 
                            font-size: 1rem;
                            box-sizing: border-box;
                        " placeholder="password123">
                    </div>
                    
                    <button type="submit" style="
                        width: 100%; 
                        background: #ea580c; 
                        color: white; 
                        padding: 15px; 
                        border-radius: 8px; 
                        font-weight: 600; 
                        border: none; 
                        cursor: pointer;
                        font-size: 1rem;
                    ">로그인</button>
                </form>
                
                <p style="
                    margin-top: 20px; 
                    font-size: 0.9rem; 
                    color: #6b7280; 
                    text-align: center;
                ">테스트 계정: test@example.com / password123</p>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

// 로그인 모달 닫기
function closeLoginModal() {
    const modal = document.querySelector('div[style*="position: fixed"][style*="z-index: 999999"]');
    if (modal && modal.innerHTML.includes('로그인')) {
        modal.remove();
    }
}

// 로그인 처리
async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const success = await login(email, password);
    if (success) {
        closeLoginModal();
    } else {
        showNotification('로그인에 실패했습니다', 'error');
    }
}

// 페이지 로드 시 초기화
document.addEventListener('DOMContentLoaded', function() {
    console.log('🧗‍♀️ ClimbStore 초기화 중...');
    
    // 제품 데이터 로드
    loadProducts();
    
    // 장바구니 뱃지 업데이트
    updateCartBadge();
    
    // 사용자 표시 업데이트
    updateUserDisplay();
    
    // 검색 기능 바인딩
    const searchInput = document.querySelector('input[placeholder="제품 검색..."]');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchProducts(this.value);
            }
        });
    }
    
    // 장바구니 버튼 클릭 이벤트
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.onclick = showCart;
    }
    
    // 사용자 버튼 클릭 이벤트
    const userBtn = document.querySelector('.user-btn');
    if (userBtn) {
        userBtn.onclick = window.climbStore.user ? logout : showLoginModal;
    }
    
    console.log('✅ ClimbStore 초기화 완료');
});