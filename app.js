// 全局变量
let currentTypeFilter = 'all';
let currentUniFilter = 'all';
let currentCategoryFilter = 'all';
let searchQuery = '';
let currentForumTab = 'all';
let carouselCurrentIndex = 0;
let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
let currentReviewMerchantId = null;
let mapUniversityFilter = 'all';
let mapTypeFilter = 'all';
let mapMarkers = [];
let activeMarkerId = null;
let currentUserLocation = null;

// 模拟学校位置坐标 (相对于地图中心的百分比)
const universityLocations = {
    'A大': { x: 25, y: 25 },
    'B大': { x: 75, y: 30 },
    'C大': { x: 30, y: 70 },
    'D大': { x: 70, y: 75 }
};

// 模拟用户当前位置 (默认在大学城中心)
const defaultUserLocation = { x: 50, y: 50 };

// 商家活动数据
const activitiesData = [
    {
        id: 1,
        merchantId: 1,
        type: 'discount',
        title: '学生专属88折',
        description: '凭学生证享受全场菜品88折优惠',
        icon: '🎓',
        color: '#e74c3c',
        startTime: '2024-01-01',
        endTime: '2024-12-31',
        merchantName: '川味江湖·重庆火锅'
    },
    {
        id: 2,
        merchantId: 2,
        type: 'gift',
        title: '四人同行送肥牛',
        description: '四人同行赠送雪花肥牛一份',
        icon: '🎁',
        color: '#3498db',
        startTime: '2024-01-01',
        endTime: '2024-12-31',
        merchantName: '知味轩·精品学生食堂'
    },
    {
        id: 3,
        merchantId: 5,
        type: 'new',
        title: '新品尝鲜价',
        description: '新品菜品8折尝鲜,限购2份',
        icon: '🆕',
        color: '#f39c12',
        startTime: '2024-01-01',
        endTime: '2024-06-30',
        merchantName: '韩香阁·正宗韩式料理'
    },
    {
        id: 4,
        merchantId: 8,
        type: 'coupon',
        title: '满50减10',
        description: '消费满50元立减10元',
        icon: '🎫',
        color: '#9b59b6',
        startTime: '2024-01-01',
        endTime: '2024-12-31',
        merchantName: '甜品时光·手工烘焙'
    }
];

// DOM 元素
let foodGrid, modal, modalBody, closeBtn;
let forumBtn, forumPage, backBtn, forumPostsEl, forumTabs, newPostBtn, postModal, submitPostBtn;
let voteBtn, votePage, voteFloatBtn, forumFloatBtn, backFromVote;
let complaintFloatBtn, complaintModal;
let carousel, carouselPrev, carouselNext, carouselDots;
let voteGrid, voteTabs, voteRankings;
let searchInput, searchBtn;
let favoritesFloatBtn, favoritesPage, backFromFavorites, favoritesGrid;
let reviewModal, reviewRating, reviewContent, submitReviewBtn;
let mapBtn, mapPage, backFromMap, mapSidebar, mapUniversityFilterEl, mapTypeFilterEl;
let activitiesGrid, guessGrid, rankingList, rankingTabs, discoverTabs, rankingSubtabs, purposeGrid, purposeSubtabs;
let currentRankingType = 'overall';
let currentDiscoverTab = 'purpose';
let currentPurpose = 'solo';

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    // 获取DOM元素
    foodGrid = document.getElementById('foodGrid');
    modal = document.getElementById('detailModal');
    modalBody = document.getElementById('modalBody');
    closeBtn = document.querySelector('#detailModal .close-btn');
    forumBtn = document.getElementById('forumBtn');
    forumPage = document.getElementById('forumPage');
    backBtn = document.getElementById('backBtn');
    forumPostsEl = document.getElementById('forumPosts');
    forumTabs = document.querySelectorAll('.forum-tab');
    newPostBtn = document.getElementById('newPostBtn');
    postModal = document.getElementById('postModal');
    submitPostBtn = document.getElementById('submitPost');
    voteBtn = document.getElementById('voteBtn');
    votePage = document.getElementById('votePage');
    voteFloatBtn = document.getElementById('voteFloatBtn');
    forumFloatBtn = document.getElementById('forumFloatBtn');
    backFromVote = document.getElementById('backFromVote');
    complaintFloatBtn = document.getElementById('complaintFloatBtn');
    complaintModal = document.getElementById('complaintModal');
    carousel = document.getElementById('carousel');
    carouselPrev = document.getElementById('carouselPrev');
    carouselNext = document.getElementById('carouselNext');
    carouselDots = document.getElementById('carouselDots');
    voteGrid = document.getElementById('voteGrid');
    voteTabs = document.querySelectorAll('.vote-tab');
    voteRankings = document.getElementById('voteRankings');
    searchInput = document.getElementById('searchInput');
    searchBtn = document.getElementById('searchBtn');
    favoritesFloatBtn = document.getElementById('favoritesFloatBtn');
    favoritesPage = document.getElementById('favoritesPage');
    backFromFavorites = document.getElementById('backFromFavorites');
    favoritesGrid = document.getElementById('favoritesGrid');
    reviewModal = document.getElementById('reviewModal');
    reviewRating = document.getElementById('reviewRating');
    reviewContent = document.getElementById('reviewContent');
    submitReviewBtn = document.getElementById('submitReview');
    mapBtn = document.getElementById('mapBtn');
    mapPage = document.getElementById('mapPage');
    backFromMap = document.getElementById('backFromMap');
    mapSidebar = document.getElementById('mapSidebar');
    mapUniversityFilterEl = document.getElementById('mapUniversityFilter');
    mapTypeFilterEl = document.getElementById('mapTypeFilter');
    activitiesGrid = document.getElementById('activitiesGrid');
    guessGrid = document.getElementById('guessGrid');
    rankingList = document.getElementById('rankingList');
    rankingTabs = document.querySelectorAll('.ranking-subtab');
    discoverTabs = document.querySelectorAll('.discover-tab');
    purposeGrid = document.getElementById('purposeGrid');
    purposeSubtabs = document.querySelectorAll('.purpose-subtab');

    renderRecommendCards();
    renderFoodCards();
    renderActivities();
    renderGuessYouLike();
    renderRanking();
    renderPurpose();
    setupEventListeners();
    renderForumPosts();
    initCarousel();
    renderVotePage();
    renderFavorites();
});

// 渲染推荐卡片（改为轮播图）
function renderRecommendCards() {
    const recommended = foodData.filter(item => item.featured).slice(0, 5);

    if (carousel) {
        carousel.innerHTML = recommended.map(item => `
            <div class="carousel-item" data-id="${item.id}">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/1200x350?text=美食图片'">
                <div class="carousel-info">
                    <h3>${item.name}</h3>
                    <p>📍 ${item.location} | 💰 ${item.price} | ⭐ ${item.rating} | ${item.tags.slice(0, 2).join(' · ')}</p>
                </div>
            </div>
        `).join('');

        // 生成轮播点
        if (carouselDots) {
            carouselDots.innerHTML = recommended.map((_, index) => `
                <button class="carousel-dot ${index === 0 ? 'active' : ''}" data-index="${index}"></button>
            `).join('');

            // 轮播点点击事件
            carouselDots.querySelectorAll('.carousel-dot').forEach(dot => {
                dot.addEventListener('click', () => {
                    const index = parseInt(dot.dataset.index);
                    goToSlide(index);
                });
            });
        }
    }
}

// 初始化轮播图
function initCarousel() {
    if (!carousel || !carouselPrev || !carouselNext) return;

    if (carouselPrev) {
        carouselPrev.addEventListener('click', () => {
            goToSlide(carouselCurrentIndex - 1);
        });
    }

    if (carouselNext) {
        carouselNext.addEventListener('click', () => {
            goToSlide(carouselCurrentIndex + 1);
        });
    }

    // 自动播放
    setInterval(() => {
        goToSlide(carouselCurrentIndex + 1);
    }, 5000);
}

// 跳转到指定幻灯片
function goToSlide(index) {
    const items = carousel.querySelectorAll('.carousel-item');
    if (!items.length) return;

    if (index < 0) {
        index = items.length - 1;
    } else if (index >= items.length) {
        index = 0;
    }

    carouselCurrentIndex = index;

    // 更新轮播图位置
    carousel.style.transform = `translateX(-${index * 100}%)`;
    carousel.style.transition = 'transform 0.5s ease-in-out';

    // 更新轮播点
    if (carouselDots) {
        carouselDots.querySelectorAll('.carousel-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }
}

// 获取商家的默认category（如果没有设置）
function getDefaultCategory(item) {
    if (item.category) return item.category;

    // 根据名称和类型推断category
    const name = item.name.toLowerCase();
    const type = item.type;

    if (type === '奶茶' || name.includes('茶饮') || name.includes('茶')) return 'drink';
    if (type === '小吃') {
        if (name.includes('炸鸡') || name.includes('烧烤')) return 'bbq';
        return 'snack';
    }
    if (name.includes('火锅') || name.includes('串串')) return 'hotpot';
    if (name.includes('寿司') || name.includes('日料')) return 'japanese';
    if (name.includes('韩') || name.includes('烤肉')) return 'korean';
    if (name.includes('泰') || name.includes('冬阴功')) return 'thai';
    if (name.includes('披萨') || name.includes('汉堡') || name.includes('意式')) return 'western';
    if (name.includes('甜点') || name.includes('蛋糕') || name.includes('面包')) return 'dessert';

    return 'chinese'; // 默认中餐
}

// 渲染美食卡片
function renderFoodCards() {
    let filteredData = [...foodData];

    // 应用类型筛选
    if (currentTypeFilter !== 'all') {
        filteredData = filteredData.filter(item => item.type === currentTypeFilter);
    }

    // 应用学校筛选
    if (currentUniFilter !== 'all') {
        filteredData = filteredData.filter(item => item.university === currentUniFilter);
    }

    // 应用菜系分类筛选
    if (currentCategoryFilter !== 'all') {
        filteredData = filteredData.filter(item => getDefaultCategory(item) === currentCategoryFilter);
    }

    // 应用搜索
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        filteredData = filteredData.filter(item =>
            item.name.toLowerCase().includes(query) ||
            item.location.toLowerCase().includes(query) ||
            item.type.toLowerCase().includes(query) ||
            item.tags.some(tag => tag.toLowerCase().includes(query)) ||
            item.description.toLowerCase().includes(query)
        );
    }

    if (filteredData.length === 0) {
        foodGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🍽️</div>
                <div class="empty-state-text">没有找到符合条件的美食</div>
                ${searchQuery || currentCategoryFilter !== 'all' ? `<div class="empty-state-hint">试试其他筛选条件？<button onclick="clearAllFilters()" style="margin-left:10px;padding:0.4rem 0.8rem;background:var(--primary-color);color:white;border:none;border-radius:8px;cursor:pointer;">重置筛选</button></div>` : ''}
            </div>
        `;
        return;
    }

    foodGrid.innerHTML = filteredData.map(item => `
        <div class="food-card" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="food-card-img" onerror="this.src='https://via.placeholder.com/400x300?text=美食图片'">
            <div class="food-card-body">
                <div class="food-card-header">
                    <h3 class="food-card-title">${item.name}</h3>
                    <button class="favorite-btn ${favorites.includes(item.id) ? 'active' : ''}" onclick="toggleFavorite(event, ${item.id})">
                        ${favorites.includes(item.id) ? '❤️' : '🤍'}
                    </button>
                </div>
                <div class="food-card-location">
                    📍 ${item.location}
                </div>
                <div class="food-card-footer">
                    <span class="food-card-price">${item.price}</span>
                    <span class="food-card-rating">
                        ⭐ ${item.rating}
                    </span>
                </div>
                <div style="margin-top: 0.8rem; display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap;">
                    <span class="food-card-type">${item.type}</span>
                    ${item.supportReservation ? `<span class="card-action reservation">📞 预约</span>` : ''}
                    ${item.supportChat ? `<span class="card-action chat">💬 咨询</span>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// 渲染用餐目的推荐
function renderPurpose() {
    if (!purposeGrid) return;

    let filteredData = [...foodData];

    // 根据不同用餐目的筛选
    switch (currentPurpose) {
        case 'solo':
            // 单人快餐: 便宜、快、评分不低
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return priceMin <= 30 && item.rating >= 4.0;
                })
                .sort((a, b) => extractMinPrice(a.price) - extractMinPrice(b.price));
            break;
        case 'couple':
            // 情侣约会: 环境好、评分高、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceAvg = extractAvgPrice(item.price);
                    return item.rating >= 4.5 && priceAvg >= 40 && priceAvg <= 100;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'friends':
            // 朋友聚餐: 适合多人、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return item.rating >= 4.0 && priceMin >= 30;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'treat':
            // 吃点好的: 评分最高、品质好
            filteredData = filteredData
                .filter(item => item.rating >= 4.7)
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'budget':
            // 性价比: 评分/价格
            filteredData = [...foodData]
                .sort((a, b) => {
                    const priceA = extractAvgPrice(a.price);
                    const priceB = extractAvgPrice(b.price);
                    return (b.rating / priceB) - (a.rating / priceA);
                });
            break;
    }

    // 限制显示数量
    const displayData = filteredData.slice(0, 8);

    // 调试输出
    console.log('用餐目的:', currentPurpose);
    console.log('筛选后商家数量:', filteredData.length);
    console.log('显示商家:', displayData.map(i => `${i.name}(${i.price})`));

    if (displayData.length === 0) {
        purposeGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🍽️</div>
                <div class="empty-state-text">没有找到符合条件的美食</div>
                <div class="empty-state-hint">试试其他用餐目的？</div>
            </div>
        `;
        return;
    }

    purposeGrid.innerHTML = displayData.map(item => `
        <div class="purpose-item" onclick="showDetail(${item.id})">
            <img src="${item.image}" alt="${item.name}" class="purpose-item-img" onerror="this.src='https://via.placeholder.com/300x220?text=美食'">
            <div class="purpose-item-content">
                <div class="purpose-item-header">
                    <h3 class="purpose-item-name">${item.name}</h3>
                    <div class="purpose-item-rating">⭐ ${item.rating}</div>
                </div>
                <div class="purpose-item-location">📍 ${item.location}</div>
                <div class="purpose-item-tags">
                    <span class="purpose-item-type">${item.type}</span>
                    <span class="purpose-item-price">${item.price}</span>
                </div>
                <div class="purpose-item-recommend-reason">
                    ${getPurposeRecommendReason(item, currentPurpose)}
                </div>
            </div>
        </div>
    `).join('');
}

// 获取推荐理由
function getPurposeRecommendReason(item, purpose) {
    const reasons = {
        solo: '💡 适合单人用餐,快捷实惠',
        couple: '💕 环境优雅,适合约会',
        friends: '👥 空间宽敞,适合聚餐',
        treat: '✨ 高评分,品质保证',
        budget: '💰 超高性价比,物美价廉'
    };
    return reasons[purpose] || '';
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 重置所有筛选
function clearAllFilters() {
    if (searchInput) {
        searchInput.value = '';
        searchQuery = '';
    }
    currentTypeFilter = 'all';
    currentUniFilter = 'all';
    currentCategoryFilter = 'all';

    // 重置导航标签
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.filter === 'all');
    });

    // 重置学校标签
    document.querySelectorAll('.filter-tag').forEach(tag => {
        tag.classList.toggle('active', tag.dataset.filter === 'all');
    });

    // 重置菜系标签
    document.querySelectorAll('.category-filter').forEach(cat => {
        cat.classList.toggle('active', cat.dataset.category === 'all');
    });

    renderFoodCards();
}

// 清空搜索
function clearSearch() {
    if (searchInput) {
        searchInput.value = '';
        searchQuery = '';
        renderFoodCards();
    }
}

// 收藏功能
function toggleFavorite(event, id) {
    event.stopPropagation();
    const index = favorites.indexOf(id);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(id);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    renderFoodCards();
    renderFavorites();
}

// 渲染收藏页面
function renderFavorites() {
    if (!favoritesGrid) return;

    if (favorites.length === 0) {
        favoritesGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">❤️</div>
                <div class="empty-state-text">还没有收藏任何美食</div>
                <div class="empty-state-hint">去美食列表添加收藏吧！</div>
            </div>
        `;
        return;
    }

    const favoriteItems = foodData.filter(item => favorites.includes(item.id));
    favoritesGrid.innerHTML = favoriteItems.map(item => `
        <div class="food-card" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" class="food-card-img" onerror="this.src='https://via.placeholder.com/400x300?text=美食图片'">
            <div class="food-card-body">
                <div class="food-card-header">
                    <h3 class="food-card-title">${item.name}</h3>
                    <button class="favorite-btn active" onclick="toggleFavorite(event, ${item.id})">
                        ❤️
                    </button>
                </div>
                <div class="food-card-location">
                    📍 ${item.location}
                </div>
                <div class="food-card-footer">
                    <span class="food-card-price">${item.price}</span>
                    <span class="food-card-rating">
                        ⭐ ${item.rating}
                    </span>
                </div>
                <div style="margin-top: 0.8rem; display: flex; gap: 0.5rem; align-items: center; flex-wrap: wrap;">
                    <span class="food-card-type">${item.type}</span>
                    ${item.supportReservation ? `<span class="card-action reservation">📞 预约</span>` : ''}
                    ${item.supportChat ? `<span class="card-action chat">💬 咨询</span>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// 渲染用餐目的推荐
function renderPurpose() {
    if (!purposeGrid) return;

    let filteredData = [...foodData];

    // 根据不同用餐目的筛选
    switch (currentPurpose) {
        case 'solo':
            // 单人快餐: 便宜、快、评分不低
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return priceMin <= 30 && item.rating >= 4.0;
                })
                .sort((a, b) => extractMinPrice(a.price) - extractMinPrice(b.price));
            break;
        case 'couple':
            // 情侣约会: 环境好、评分高、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceAvg = extractAvgPrice(item.price);
                    return item.rating >= 4.5 && priceAvg >= 40 && priceAvg <= 100;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'friends':
            // 朋友聚餐: 适合多人、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return item.rating >= 4.0 && priceMin >= 30;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'treat':
            // 吃点好的: 评分最高、品质好
            filteredData = filteredData
                .filter(item => item.rating >= 4.7)
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'budget':
            // 性价比: 评分/价格
            filteredData = [...foodData]
                .sort((a, b) => {
                    const priceA = extractAvgPrice(a.price);
                    const priceB = extractAvgPrice(b.price);
                    return (b.rating / priceB) - (a.rating / priceA);
                });
            break;
    }

    // 限制显示数量
    const displayData = filteredData.slice(0, 8);

    // 调试输出
    console.log('用餐目的:', currentPurpose);
    console.log('筛选后商家数量:', filteredData.length);
    console.log('显示商家:', displayData.map(i => `${i.name}(${i.price})`));

    if (displayData.length === 0) {
        purposeGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🍽️</div>
                <div class="empty-state-text">没有找到符合条件的美食</div>
                <div class="empty-state-hint">试试其他用餐目的？</div>
            </div>
        `;
        return;
    }

    purposeGrid.innerHTML = displayData.map(item => `
        <div class="purpose-item" onclick="showDetail(${item.id})">
            <img src="${item.image}" alt="${item.name}" class="purpose-item-img" onerror="this.src='https://via.placeholder.com/300x220?text=美食'">
            <div class="purpose-item-content">
                <div class="purpose-item-header">
                    <h3 class="purpose-item-name">${item.name}</h3>
                    <div class="purpose-item-rating">⭐ ${item.rating}</div>
                </div>
                <div class="purpose-item-location">📍 ${item.location}</div>
                <div class="purpose-item-tags">
                    <span class="purpose-item-type">${item.type}</span>
                    <span class="purpose-item-price">${item.price}</span>
                </div>
                <div class="purpose-item-recommend-reason">
                    ${getPurposeRecommendReason(item, currentPurpose)}
                </div>
            </div>
        </div>
    `).join('');
}

// 获取推荐理由
function getPurposeRecommendReason(item, purpose) {
    const reasons = {
        solo: '💡 适合单人用餐,快捷实惠',
        couple: '💕 环境优雅,适合约会',
        friends: '👥 空间宽敞,适合聚餐',
        treat: '✨ 高评分,品质保证',
        budget: '💰 超高性价比,物美价廉'
    };
    return reasons[purpose] || '';
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 打开评价弹窗
function openReviewModal(merchantId) {
    currentReviewMerchantId = merchantId;
    if (reviewModal) {
        reviewModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        // 重置评分
        document.querySelectorAll('.rating-star').forEach((star, index) => {
            star.classList.toggle('active', index < 5);
        });
        document.getElementById('reviewRating').value = 5;
        document.getElementById('reviewContent').value = '';
    }
}

// 提交评价
function submitReview() {
    if (!reviewModal) return;

    const rating = parseInt(document.getElementById('reviewRating').value);
    const content = document.getElementById('reviewContent').value.trim();

    if (!content) {
        alert('请填写评价内容');
        return;
    }

    const merchant = foodData.find(f => f.id === currentReviewMerchantId);
    if (merchant) {
        const newReview = {
            author: "我",
            rating: rating,
            text: content
        };
        merchant.reviews.unshift(newReview);

        // 更新评分
        const avgRating = merchant.reviews.reduce((sum, r) => sum + r.rating, 0) / merchant.reviews.length;
        merchant.rating = avgRating.toFixed(1);

        alert('评价成功！感谢您的反馈');
        reviewModal.classList.remove('active');
        document.body.style.overflow = '';

        // 重新渲染
        renderFoodCards();
        renderFavorites();
        showDetail(currentReviewMerchantId);
    }
}

// 设置事件监听
function setupEventListeners() {
    // 搜索功能
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            searchQuery = searchInput.value.trim();
            renderFoodCards();
        });
    }

    // 搜索框回车事件
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchQuery = searchInput.value.trim();
                renderFoodCards();
            }
        });

        // 实时搜索
        searchInput.addEventListener('input', () => {
            searchQuery = searchInput.value.trim();
            renderFoodCards();
        });
    }

    // 导航筛选（类型）
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            currentTypeFilter = link.dataset.filter;
            renderFoodCards();
        });
    });

    // 菜系分类筛选
    document.querySelectorAll('.category-filter').forEach(filter => {
        filter.addEventListener('click', () => {
            document.querySelectorAll('.category-filter').forEach(f => f.classList.remove('active'));
            filter.classList.add('active');
            currentCategoryFilter = filter.dataset.category;
            renderFoodCards();
        });
    });

    // 收藏浮动按钮
    if (favoritesFloatBtn) {
        favoritesFloatBtn.addEventListener('click', () => {
            if (favoritesPage) {
                favoritesPage.classList.add('active');
                document.body.style.overflow = 'hidden';
                renderFavorites();
            }
        });
    }

    // 从收藏页面返回
    if (backFromFavorites) {
        backFromFavorites.addEventListener('click', () => {
            if (favoritesPage) {
                favoritesPage.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // 收藏页面卡片点击事件
    if (favoritesGrid) {
        favoritesGrid.addEventListener('click', (e) => {
            const card = e.target.closest('.food-card');
            if (card) {
                const id = parseInt(card.dataset.id);
                showDetail(id);
            }
        });
    }

    // 评分星星点击
    const ratingStars = document.querySelectorAll('.rating-star');
    ratingStars.forEach(star => {
        star.addEventListener('click', () => {
            const rating = parseInt(star.dataset.rating);
            document.getElementById('reviewRating').value = rating;
            ratingStars.forEach((s, index) => {
                s.classList.toggle('active', index < rating);
                s.textContent = index < rating ? '★' : '☆';
            });
        });

        star.addEventListener('mouseenter', () => {
            const rating = parseInt(star.dataset.rating);
            ratingStars.forEach((s, index) => {
                s.style.color = index < rating ? '#f39c12' : '';
            });
        });

        star.addEventListener('mouseleave', () => {
            ratingStars.forEach(s => {
                s.style.color = '';
            });
        });
    });

    // 提交评价按钮
    if (submitReviewBtn) {
        submitReviewBtn.addEventListener('click', submitReview);
    }

    // 关闭评价弹窗
    if (reviewModal) {
        const reviewCloseBtn = reviewModal.querySelector('.close-btn');
        if (reviewCloseBtn) {
            reviewCloseBtn.addEventListener('click', () => {
                reviewModal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
        reviewModal.addEventListener('click', (e) => {
            if (e.target === reviewModal) {
                reviewModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // 标签筛选（学校）
    document.querySelectorAll('.filter-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
            tag.classList.add('active');
            currentUniFilter = tag.dataset.filter;
            renderFoodCards();
        });
    });

    // 卡片点击事件
    foodGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.food-card');
        if (card) {
            const id = parseInt(card.dataset.id);
            showDetail(id);
        }
    });

    // 关闭弹窗
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // ESC 键关闭弹窗
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
        if (e.key === 'Escape' && postModal && postModal.classList.contains('active')) {
            postModal.classList.remove('active');
        }
        if (e.key === 'Escape' && complaintModal && complaintModal.classList.contains('active')) {
            complaintModal.classList.remove('active');
            document.body.style.overflow = '';
        }
        if (e.key === 'Escape' && reviewModal && reviewModal.classList.contains('active')) {
            reviewModal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // 论坛按钮
    if (forumBtn) {
        forumBtn.addEventListener('click', () => {
            if (forumPage) {
                forumPage.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    // 返回按钮
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            if (forumPage) {
                forumPage.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // 论坛标签切换
    if (forumTabs.length > 0) {
        forumTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                forumTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                currentForumTab = tab.dataset.tab;
                renderForumPosts();
            });
        });
    }

    // 发帖按钮
    if (newPostBtn) {
        newPostBtn.addEventListener('click', () => {
            if (postModal) {
                postModal.classList.add('active');
            }
        });
    }

    // 关闭发帖弹窗
    if (postModal) {
        const postCloseBtn = postModal.querySelector('.close-btn');
        if (postCloseBtn) {
            postCloseBtn.addEventListener('click', () => {
                postModal.classList.remove('active');
            });
        }
        postModal.addEventListener('click', (e) => {
            if (e.target === postModal) {
                postModal.classList.remove('active');
            }
        });
    }

    // 提交发帖
    if (submitPostBtn) {
        submitPostBtn.addEventListener('click', submitPost);
    }

    // 投票按钮
    if (voteBtn) {
        voteBtn.addEventListener('click', () => {
            if (votePage) {
                votePage.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    // 投票浮动按钮
    if (voteFloatBtn) {
        voteFloatBtn.addEventListener('click', () => {
            if (votePage) {
                votePage.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    // 论坛浮动按钮
    if (forumFloatBtn) {
        forumFloatBtn.addEventListener('click', () => {
            if (forumPage) {
                forumPage.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    // 投诉建议浮动按钮
    if (complaintFloatBtn) {
        complaintFloatBtn.addEventListener('click', () => {
            if (complaintModal) {
                complaintModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    // 关闭投诉建议弹窗
    if (complaintModal) {
        const complaintCloseBtn = complaintModal.querySelector('.close-btn');
        if (complaintCloseBtn) {
            complaintCloseBtn.addEventListener('click', () => {
                complaintModal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
        complaintModal.addEventListener('click', (e) => {
            if (e.target === complaintModal) {
                complaintModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // 提交投诉建议
    const submitComplaintBtn = document.getElementById('submitComplaint');
    if (submitComplaintBtn) {
        submitComplaintBtn.addEventListener('click', submitComplaint);
    }

    // 从投票页面返回
    if (backFromVote) {
        backFromVote.addEventListener('click', () => {
            if (votePage) {
                votePage.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // 投票分类标签
    if (voteTabs.length > 0) {
        voteTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                voteTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                currentVoteCategory = tab.dataset.category;
                renderVotePage();
            });
        });
    }

    // 地图按钮
    if (mapBtn) {
        mapBtn.addEventListener('click', () => {
            if (mapPage) {
                mapPage.classList.add('active');
                document.body.style.overflow = 'hidden';
                renderMap();
            }
        });
    }

    // 从地图页面返回
    if (backFromMap) {
        backFromMap.addEventListener('click', () => {
            if (mapPage) {
                mapPage.classList.remove('active');
                document.body.style.overflow = '';
                clearMapMarkers();
            }
        });
    }

    // 地图学校筛选
    if (mapUniversityFilterEl) {
        mapUniversityFilterEl.addEventListener('change', (e) => {
            mapUniversityFilter = e.target.value;
            renderMap();
        });
    }

    // 地图类型筛选
    if (mapTypeFilterEl) {
        mapTypeFilterEl.addEventListener('change', (e) => {
            mapTypeFilter = e.target.value;
            renderMap();
        });
    }

    // 排行榜标签切换
    if (rankingTabs.length > 0) {
        rankingTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                rankingTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                currentRankingType = tab.dataset.type;
                renderRanking();
            });
        });
    }

    // 用餐目的标签切换
    if (purposeSubtabs.length > 0) {
        purposeSubtabs.forEach(tab => {
            tab.addEventListener('click', () => {
                purposeSubtabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                currentPurpose = tab.dataset.purpose;
                renderPurpose();
            });
        });
    }

    // 发现美食标签切换
    if (discoverTabs.length > 0) {
        discoverTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                discoverTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                currentDiscoverTab = tab.dataset.tab;

                // 切换内容区域
                document.querySelectorAll('.discover-tab-content').forEach(content => {
                    content.classList.remove('active');
                });
                const targetContent = document.getElementById(`${tab.dataset.tab}Content`);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
            });
        });
    }
}

// 显示详情弹窗
function showDetail(id) {
    const item = foodData.find(f => f.id === id);
    if (!item) return;

    modalBody.innerHTML = `
        <div class="modal-header">
            <img src="${item.image}" alt="${item.name}" style="width:100%;height:250px;object-fit:cover;border-radius:8px;margin-bottom:1rem;" onerror="this.src='https://via.placeholder.com/600x250?text=美食图片'">
            <div style="display:flex;justify-content:space-between;align-items:start;">
                <div>
                    <h2 class="modal-title">${item.name}</h2>
                    <div class="modal-tags">
                        ${item.tags.map(tag => `<span class="card-tag">${tag}</span>`).join('')}
                    </div>
                </div>
                <button class="favorite-btn ${favorites.includes(item.id) ? 'active' : ''}" onclick="toggleFavorite(event, ${item.id})" style="font-size:2rem;">
                    ${favorites.includes(item.id) ? '❤️' : '🤍'}
                </button>
            </div>
        </div>

        <div class="modal-section">
            <p style="color:var(--text-secondary);">${item.description}</p>
        </div>

        <div class="modal-section">
            <h3 class="modal-section-title">📋 基本信息</h3>
            <div class="modal-info-grid">
                <div class="modal-info-item">
                    <span class="modal-info-label">类型</span>
                    <span class="modal-info-value">${item.type}</span>
                </div>
                <div class="modal-info-item">
                    <span class="modal-info-label">所属学校</span>
                    <span class="modal-info-value">${item.university}</span>
                </div>
                <div class="modal-info-item">
                    <span class="modal-info-label">价格区间</span>
                    <span class="modal-info-value">${item.price}</span>
                </div>
                <div class="modal-info-item">
                    <span class="modal-info-label">评分</span>
                    <span class="modal-info-value">⭐ ${item.rating}</span>
                </div>
                <div class="modal-info-item">
                    <span class="modal-info-label">营业时间</span>
                    <span class="modal-info-value">${item.openingHours}</span>
                </div>
                <div class="modal-info-item">
                    <span class="modal-info-label">联系电话</span>
                    <span class="modal-info-value">${item.phone}</span>
                </div>
            </div>
        </div>

        <div class="modal-section">
            <h3 class="modal-section-title">📍 详细地址</h3>
            <p>${item.location}</p>
            <div class="navigation-info" id="navigationInfo-${item.id}">
                ${getNavigationHTML(item)}
            </div>
            <button class="navigate-btn" onclick="navigateToMerchant(${item.id})">
                🗺️ 导航到这家店
            </button>
        </div>

        <div class="modal-section">
            <h3 class="modal-section-title">🛎️ 在线服务</h3>
            <div class="modal-services">
                ${item.supportReservation ? `
                    <div class="service-item">
                        <div class="service-icon">📞</div>
                        <div class="service-info">
                            <div class="service-name">预约服务</div>
                            <div class="service-desc">可提前预约座位，避免排队等候</div>
                        </div>
                        <button class="service-btn" onclick="makeReservation(${item.id})">立即预约</button>
                    </div>
                ` : ''}
                ${item.supportChat ? `
                    <div class="service-item">
                        <div class="service-icon">💬</div>
                        <div class="service-info">
                            <div class="service-name">在线咨询</div>
                            <div class="service-desc">与商家在线交流，了解更多信息</div>
                        </div>
                        <button class="service-btn" onclick="startChat(${item.id})">开始咨询</button>
                    </div>
                ` : ''}
            </div>
        </div>

        <div class="modal-reviews">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem;">
                <h3 class="modal-section-title" style="margin-bottom:0;">💬 学生评价 (${item.reviews.length})</h3>
                <button class="service-btn" onclick="openReviewModal(${item.id})" style="padding:0.5rem 1rem;font-size:0.9rem;">写评价</button>
            </div>
            ${item.reviews.map(review => `
                <div class="review-item">
                    <div class="review-author">
                        ${review.author}
                        <span class="review-rating">${'⭐'.repeat(review.rating)}</span>
                    </div>
                    <p class="review-text">${review.text}</p>
                </div>
            `).join('')}
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// 关闭弹窗
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// 预约功能
function makeReservation(id) {
    const item = foodData.find(f => f.id === id);
    if (!item) return;

    const date = prompt('请选择预约日期（格式：YYYY-MM-DD，例如：2024-03-15）：');
    if (!date) return;

    const time = prompt('请选择预约时间（格式：HH:MM，例如：18:00）：');
    if (!time) return;

    const people = prompt('请选择用餐人数：');
    if (!people) return;

    const phone = prompt('请输入联系电话（方便商家联系您）：');
    if (!phone) return;

    // 模拟预约成功
    alert(`预约成功！\n\n餐厅：${item.name}\n日期：${date}\n时间：${time}\n人数：${people}人\n联系电话：${phone}\n\n商家会尽快与您确认预约信息，请保持电话畅通。`);
}

// 在线咨询功能
function startChat(id) {
    const item = foodData.find(f => f.id === id);
    if (!item) return;

    const chatModal = document.createElement('div');
    chatModal.className = 'chat-modal';
    chatModal.innerHTML = `
        <div class="chat-modal-content">
            <div class="chat-header">
                <h3>💬 咨询商家</h3>
                <button class="chat-close-btn">&times;</button>
            </div>
            <div class="chat-body">
                <div class="chat-messages" id="chatMessages">
                    <div class="chat-message merchant">
                        <div class="chat-avatar">👨‍🍳</div>
                        <div class="chat-content">
                            <div class="chat-name">${item.name}</div>
                            <div class="chat-text">您好！欢迎咨询${item.name}，请问有什么可以帮到您的？</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="chat-footer">
                <input type="text" class="chat-input" placeholder="输入您的问题...">
                <button class="chat-send-btn">发送</button>
            </div>
        </div>
    `;

    document.body.appendChild(chatModal);
    document.body.style.overflow = 'hidden';

    const closeBtn = chatModal.querySelector('.chat-close-btn');
    const sendBtn = chatModal.querySelector('.chat-send-btn');
    const input = chatModal.querySelector('.chat-input');
    const messages = chatModal.querySelector('#chatMessages');

    closeBtn.addEventListener('click', () => {
        document.body.removeChild(chatModal);
        document.body.style.overflow = '';
    });

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    function sendMessage() {
        const text = input.value.trim();
        if (!text) return;

        // 用户消息
        const userMsg = document.createElement('div');
        userMsg.className = 'chat-message user';
        userMsg.innerHTML = `
            <div class="chat-content">
                <div class="chat-text">${text}</div>
            </div>
        `;
        messages.appendChild(userMsg);
        input.value = '';

        // 模拟商家回复
        setTimeout(() => {
            const replies = [
                '好的，我明白了。请问还有其他问题吗？',
                '感谢您的咨询！我们会尽快为您安排。',
                '这个时间可以，我们会为您预留位置。',
                '没问题，欢迎光临！',
                '好的，期待您的光临！'
            ];
            const reply = replies[Math.floor(Math.random() * replies.length)];

            const merchantMsg = document.createElement('div');
            merchantMsg.className = 'chat-message merchant';
            merchantMsg.innerHTML = `
                <div class="chat-avatar">👨‍🍳</div>
                <div class="chat-content">
                    <div class="chat-name">${item.name}</div>
                    <div class="chat-text">${reply}</div>
                </div>
            `;
            messages.appendChild(merchantMsg);
            messages.scrollTop = messages.scrollHeight;
        }, 1000);

        messages.scrollTop = messages.scrollHeight;
    }
}

// 渲染论坛帖子
function renderForumPosts() {
    if (!forumPostsEl) return;

    let filteredPosts = forumPosts;

    if (currentForumTab !== 'all') {
        filteredPosts = forumPosts.filter(post => post.type === currentForumTab);
    }

    if (filteredPosts.length === 0) {
        forumPostsEl.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">💬</div>
                <div class="empty-state-text">暂无帖子</div>
            </div>
        `;
        return;
    }

    forumPostsEl.innerHTML = filteredPosts.map(post => `
        <div class="forum-post" data-id="${post.id}">
            <div class="forum-post-header">
                <div>
                    <h3 class="forum-post-title">${post.title}</h3>
                    <div class="forum-post-meta">
                        <div class="forum-post-author">
                            <div class="forum-post-avatar">${post.author.charAt(0)}</div>
                            <span class="forum-post-name">${post.author}</span>
                            <span class="forum-post-role ${post.role}">
                                ${post.role === 'student' ? '学生' : '商家'}
                            </span>
                        </div>
                        <span class="forum-post-type ${post.type}">
                            ${post.type === 'food' ? '美食推荐' : post.type === 'merchant' ? '商家专区' : '反馈建议'}
                        </span>
                        <span class="forum-post-time">${post.time}</span>
                    </div>
                </div>
            </div>
            <div class="forum-post-content">${post.content}</div>
            <div class="forum-post-footer">
                <span class="forum-post-action" onclick="likePost(${post.id})">
                    👍 ${post.likes}
                </span>
                <span class="forum-post-action" onclick="toggleComments(${post.id})">
                    💬 ${post.comments.length}
                </span>
            </div>
            <div class="forum-post-comments" id="comments-${post.id}" style="display: ${post.id === showCommentsId ? 'block' : 'none'}">
                ${post.comments.map(comment => `
                    <div class="forum-comment">
                        <div class="forum-comment-header">
                            <div class="forum-comment-avatar">${comment.author.charAt(0)}</div>
                            <span class="forum-comment-name">${comment.author}</span>
                            <span class="forum-comment-time">${comment.time}</span>
                        </div>
                        <div class="forum-comment-content">${comment.content}</div>
                    </div>
                `).join('')}
                <div class="forum-comment-input">
                    <input type="text" placeholder="发表评论..." id="comment-input-${post.id}">
                    <button onclick="addComment(${post.id})">发送</button>
                </div>
            </div>
        </div>
    `).join('');
}

// 渲染用餐目的推荐
function renderPurpose() {
    if (!purposeGrid) return;

    let filteredData = [...foodData];

    // 根据不同用餐目的筛选
    switch (currentPurpose) {
        case 'solo':
            // 单人快餐: 便宜、快、评分不低
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return priceMin <= 30 && item.rating >= 4.0;
                })
                .sort((a, b) => extractMinPrice(a.price) - extractMinPrice(b.price));
            break;
        case 'couple':
            // 情侣约会: 环境好、评分高、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceAvg = extractAvgPrice(item.price);
                    return item.rating >= 4.5 && priceAvg >= 40 && priceAvg <= 100;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'friends':
            // 朋友聚餐: 适合多人、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return item.rating >= 4.0 && priceMin >= 30;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'treat':
            // 吃点好的: 评分最高、品质好
            filteredData = filteredData
                .filter(item => item.rating >= 4.7)
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'budget':
            // 性价比: 评分/价格
            filteredData = [...foodData]
                .sort((a, b) => {
                    const priceA = extractAvgPrice(a.price);
                    const priceB = extractAvgPrice(b.price);
                    return (b.rating / priceB) - (a.rating / priceA);
                });
            break;
    }

    // 限制显示数量
    const displayData = filteredData.slice(0, 8);

    // 调试输出
    console.log('用餐目的:', currentPurpose);
    console.log('筛选后商家数量:', filteredData.length);
    console.log('显示商家:', displayData.map(i => `${i.name}(${i.price})`));

    if (displayData.length === 0) {
        purposeGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🍽️</div>
                <div class="empty-state-text">没有找到符合条件的美食</div>
                <div class="empty-state-hint">试试其他用餐目的？</div>
            </div>
        `;
        return;
    }

    purposeGrid.innerHTML = displayData.map(item => `
        <div class="purpose-item" onclick="showDetail(${item.id})">
            <img src="${item.image}" alt="${item.name}" class="purpose-item-img" onerror="this.src='https://via.placeholder.com/300x220?text=美食'">
            <div class="purpose-item-content">
                <div class="purpose-item-header">
                    <h3 class="purpose-item-name">${item.name}</h3>
                    <div class="purpose-item-rating">⭐ ${item.rating}</div>
                </div>
                <div class="purpose-item-location">📍 ${item.location}</div>
                <div class="purpose-item-tags">
                    <span class="purpose-item-type">${item.type}</span>
                    <span class="purpose-item-price">${item.price}</span>
                </div>
                <div class="purpose-item-recommend-reason">
                    ${getPurposeRecommendReason(item, currentPurpose)}
                </div>
            </div>
        </div>
    `).join('');
}

// 获取推荐理由
function getPurposeRecommendReason(item, purpose) {
    const reasons = {
        solo: '💡 适合单人用餐,快捷实惠',
        couple: '💕 环境优雅,适合约会',
        friends: '👥 空间宽敞,适合聚餐',
        treat: '✨ 高评分,品质保证',
        budget: '💰 超高性价比,物美价廉'
    };
    return reasons[purpose] || '';
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

let showCommentsId = null;

// 点赞帖子
function likePost(postId) {
    const post = forumPosts.find(p => p.id === postId);
    if (post) {
        post.likes++;
        renderForumPosts();
    }
}

// 显示/隐藏评论
function toggleComments(postId) {
    showCommentsId = showCommentsId === postId ? null : postId;
    renderForumPosts();
}

// 添加评论
function addComment(postId) {
    const input = document.getElementById(`comment-input-${postId}`);
    if (!input) return;

    const content = input.value.trim();
    if (!content) return;

    const post = forumPosts.find(p => p.id === postId);
    if (post) {
        post.comments.push({
            author: "我",
            content: content,
            time: "刚刚"
        });
        renderForumPosts();
    }
}

// 提交新帖
function submitPost() {
    if (!postModal) return;

    const type = document.getElementById('postType').value;
    const title = document.getElementById('postTitle').value.trim();
    const content = document.getElementById('postContent').value.trim();
    const role = document.getElementById('postRole').value;

    if (!title || !content) {
        alert('请填写标题和内容');
        return;
    }

    const newPost = {
        id: nextPostId++,
        title: title,
        content: content,
        author: role === 'student' ? '匿名学生' : '匿名商家',
        role: role,
        type: type,
        time: "刚刚",
        likes: 0,
        comments: []
    };

    forumPosts.unshift(newPost);
    renderForumPosts();

    if (postModal) {
        postModal.classList.remove('active');
    }

    // 清空表单
    document.getElementById('postTitle').value = '';
    document.getElementById('postContent').value = '';

    alert('发帖成功！');
}

// 渲染投票页面
function renderVotePage() {
    if (!voteGrid || !voteRankings) return;

    const categoryData = voteData[currentVoteCategory];

    // 渲染投票项
    voteGrid.innerHTML = categoryData.map(item => `
        <div class="vote-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/300x200?text=商家图片'">
            <div class="vote-item-info">
                <h3 class="vote-item-name">${item.name}</h3>
                <div class="vote-item-stats">
                    <span class="vote-count">${item.votes}票</span>
                    <button class="vote-btn-item ${userVotes[currentVoteCategory] === item.id ? 'voted' : ''}" onclick="voteForItem(${item.id})">
                        ${userVotes[currentVoteCategory] === item.id ? '已投票' : '投票'}
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // 渲染排行榜
    const sortedData = [...categoryData].sort((a, b) => b.votes - a.votes);
    voteRankings.innerHTML = sortedData.slice(0, 4).map((item, index) => `
        <div class="ranking-item">
            <div class="ranking-number">#${index + 1}</div>
            <div class="ranking-name">${item.name}</div>
            <div class="ranking-votes">${item.votes} 票</div>
        </div>
    `).join('');
}

// 渲染用餐目的推荐
function renderPurpose() {
    if (!purposeGrid) return;

    let filteredData = [...foodData];

    // 根据不同用餐目的筛选
    switch (currentPurpose) {
        case 'solo':
            // 单人快餐: 便宜、快、评分不低
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return priceMin <= 30 && item.rating >= 4.0;
                })
                .sort((a, b) => extractMinPrice(a.price) - extractMinPrice(b.price));
            break;
        case 'couple':
            // 情侣约会: 环境好、评分高、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceAvg = extractAvgPrice(item.price);
                    return item.rating >= 4.5 && priceAvg >= 40 && priceAvg <= 100;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'friends':
            // 朋友聚餐: 适合多人、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return item.rating >= 4.0 && priceMin >= 30;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'treat':
            // 吃点好的: 评分最高、品质好
            filteredData = filteredData
                .filter(item => item.rating >= 4.7)
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'budget':
            // 性价比: 评分/价格
            filteredData = [...foodData]
                .sort((a, b) => {
                    const priceA = extractAvgPrice(a.price);
                    const priceB = extractAvgPrice(b.price);
                    return (b.rating / priceB) - (a.rating / priceA);
                });
            break;
    }

    // 限制显示数量
    const displayData = filteredData.slice(0, 8);

    // 调试输出
    console.log('用餐目的:', currentPurpose);
    console.log('筛选后商家数量:', filteredData.length);
    console.log('显示商家:', displayData.map(i => `${i.name}(${i.price})`));

    if (displayData.length === 0) {
        purposeGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🍽️</div>
                <div class="empty-state-text">没有找到符合条件的美食</div>
                <div class="empty-state-hint">试试其他用餐目的？</div>
            </div>
        `;
        return;
    }

    purposeGrid.innerHTML = displayData.map(item => `
        <div class="purpose-item" onclick="showDetail(${item.id})">
            <img src="${item.image}" alt="${item.name}" class="purpose-item-img" onerror="this.src='https://via.placeholder.com/300x220?text=美食'">
            <div class="purpose-item-content">
                <div class="purpose-item-header">
                    <h3 class="purpose-item-name">${item.name}</h3>
                    <div class="purpose-item-rating">⭐ ${item.rating}</div>
                </div>
                <div class="purpose-item-location">📍 ${item.location}</div>
                <div class="purpose-item-tags">
                    <span class="purpose-item-type">${item.type}</span>
                    <span class="purpose-item-price">${item.price}</span>
                </div>
                <div class="purpose-item-recommend-reason">
                    ${getPurposeRecommendReason(item, currentPurpose)}
                </div>
            </div>
        </div>
    `).join('');
}

// 获取推荐理由
function getPurposeRecommendReason(item, purpose) {
    const reasons = {
        solo: '💡 适合单人用餐,快捷实惠',
        couple: '💕 环境优雅,适合约会',
        friends: '👥 空间宽敞,适合聚餐',
        treat: '✨ 高评分,品质保证',
        budget: '💰 超高性价比,物美价廉'
    };
    return reasons[purpose] || '';
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 投票
function voteForItem(itemId) {
    // 检查是否已经投过票
    if (userVotes[currentVoteCategory] === itemId) {
        alert('您已经投过票了！');
        return;
    }

    // 取消之前的投票
    if (userVotes[currentVoteCategory]) {
        const oldItem = voteData[currentVoteCategory].find(item => item.id === userVotes[currentVoteCategory]);
        if (oldItem) {
            oldItem.votes--;
        }
    }

    // 投给新的商家
    const newItem = voteData[currentVoteCategory].find(item => item.id === itemId);
    if (newItem) {
        newItem.votes++;
        userVotes[currentVoteCategory] = itemId;
    }

    renderVotePage();
    alert('投票成功！');
}

// 提交投诉建议
function submitComplaint() {
    if (!complaintModal) return;

    const type = document.getElementById('complaintType').value;
    const merchant = document.getElementById('complaintMerchant').value.trim();
    const title = document.getElementById('complaintTitle').value.trim();
    const content = document.getElementById('complaintContent').value.trim();
    const contact = document.getElementById('complaintContact').value.trim();

    if (!title || !content) {
        alert('请填写标题和详细描述');
        return;
    }

    // 根据投诉类型显示不同的确认信息
    const typeLabels = {
        merchant: '商家投诉',
        food: '食品安全',
        price: '价格问题',
        service: '服务质量',
        suggestion: '其他建议'
    };

    alert(`✅ 提交成功！\n\n投诉类型：${typeLabels[type]}\n${merchant ? `商家名称：${merchant}\n` : ''}标题：${title}\n\n感谢您的反馈，我们会尽快处理！${contact ? '\n\n我们会通过您提供的联系方式与您联系。' : ''}`);

    // 清空表单
    document.getElementById('complaintTitle').value = '';
    document.getElementById('complaintContent').value = '';
    document.getElementById('complaintMerchant').value = '';
    document.getElementById('complaintContact').value = '';

    // 关闭弹窗
    complaintModal.classList.remove('active');
    document.body.style.overflow = '';
}

// 渲染地图
function renderMap() {
    const mapContainer = document.getElementById('universityMap');
    if (!mapContainer || !mapSidebar) return;

    // 清空旧标记
    clearMapMarkers();

    // 构建地图背景和区域
    mapContainer.innerHTML = `
        <div class="map-background"></div>
        ${renderUniversityAreas()}
        ${renderRoads()}
    `;

    // 筛选商家
    let filteredFood = [...foodData];
    if (mapUniversityFilter !== 'all') {
        filteredFood = filteredFood.filter(item => item.university === mapUniversityFilter);
    }
    if (mapTypeFilter !== 'all') {
        filteredFood = filteredFood.filter(item => item.type === mapTypeFilter);
    }

    // 渲染商家标记
    filteredFood.forEach((item, index) => {
        const marker = createMapMarker(item, index, filteredFood.length);
        mapContainer.appendChild(marker);
        mapMarkers.push(marker);
    });

    // 渲染侧边栏列表
    renderMapSidebar(filteredFood);
}

// 创建地图标记
function createMapMarker(item, index, total) {
    const marker = document.createElement('div');
    marker.className = 'map-marker';
    marker.dataset.id = item.id;

    // 根据学校分配位置
    const positions = {
        'A大': { x: 20 + (index % 3) * 15, y: 20 + Math.floor(index / 3) * 15 },
        'B大': { x: 55 + (index % 3) * 12, y: 25 + Math.floor(index / 3) * 12 },
        'C大': { x: 30 + (index % 3) * 12, y: 55 + Math.floor(index / 3) * 12 },
        'D大': { x: 65 + (index % 3) * 10, y: 60 + Math.floor(index / 3) * 10 }
    };

    const pos = positions[item.university] || { x: 50, y: 50 };

    // 根据类型设置颜色
    const typeColors = {
        '食堂': '#e74c3c',
        '餐厅': '#3498db',
        '小吃': '#f39c12',
        '奶茶': '#9b59b6'
    };

    marker.style.left = `${pos.x}%`;
    marker.style.top = `${pos.y}%`;
    marker.style.background = typeColors[item.type] || '#e74c3c';

    marker.innerHTML = `
        <span class="map-marker-icon">${getTypeIcon(item.type)}</span>
        <div class="map-marker-tooltip">${item.name}</div>
        <div class="map-marker-rating">${item.rating}</div>
    `;

    marker.addEventListener('click', (e) => {
        e.stopPropagation();
        selectMapMarker(item.id);
    });

    return marker;
}

// 获取类型图标
function getTypeIcon(type) {
    const icons = {
        '食堂': '🍚',
        '餐厅': '🍜',
        '小吃': '🍢',
        '奶茶': '🧋'
    };
    return icons[type] || '🍴';
}

// 选择地图标记
function selectMapMarker(id) {
    // 移除之前的激活状态
    mapMarkers.forEach(marker => {
        marker.classList.remove('active');
    });

    // 激活当前标记
    const activeMarker = mapMarkers.find(m => parseInt(m.dataset.id) === id);
    if (activeMarker) {
        activeMarker.classList.add('active');
    }

    activeMarkerId = id;

    // 更新侧边栏
    const sidebarItems = document.querySelectorAll('.map-food-item');
    sidebarItems.forEach(item => {
        item.classList.toggle('active', parseInt(item.dataset.id) === id);
    });

    // 滚动到对应的侧边栏项目
    const activeSidebarItem = document.querySelector(`.map-food-item[data-id="${id}"]`);
    if (activeSidebarItem) {
        activeSidebarItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// 渲染大学区域
function renderUniversityAreas() {
    const universities = [
        { name: 'A大', x: 5, y: 5, width: 40, height: 40 },
        { name: 'B大', x: 50, y: 10, width: 45, height: 35 },
        { name: 'C大', x: 15, y: 50, width: 35, height: 45 },
        { name: 'D大', x: 55, y: 55, width: 40, height: 40 }
    ];

    return universities.map(uni => `
        <div class="map-university-area" style="left:${uni.x}%;top:${uni.y}%;width:${uni.width}%;height:${uni.height}%;">
            <div class="map-university-label" style="left:${uni.x + uni.width/2}%;top:${uni.y + uni.height/2}%;transform:translate(-50%,-50%);">${uni.name}</div>
        </div>
    `).join('');
}

// 渲染用餐目的推荐
function renderPurpose() {
    if (!purposeGrid) return;

    let filteredData = [...foodData];

    // 根据不同用餐目的筛选
    switch (currentPurpose) {
        case 'solo':
            // 单人快餐: 便宜、快、评分不低
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return priceMin <= 30 && item.rating >= 4.0;
                })
                .sort((a, b) => extractMinPrice(a.price) - extractMinPrice(b.price));
            break;
        case 'couple':
            // 情侣约会: 环境好、评分高、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceAvg = extractAvgPrice(item.price);
                    return item.rating >= 4.5 && priceAvg >= 40 && priceAvg <= 100;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'friends':
            // 朋友聚餐: 适合多人、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return item.rating >= 4.0 && priceMin >= 30;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'treat':
            // 吃点好的: 评分最高、品质好
            filteredData = filteredData
                .filter(item => item.rating >= 4.7)
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'budget':
            // 性价比: 评分/价格
            filteredData = [...foodData]
                .sort((a, b) => {
                    const priceA = extractAvgPrice(a.price);
                    const priceB = extractAvgPrice(b.price);
                    return (b.rating / priceB) - (a.rating / priceA);
                });
            break;
    }

    // 限制显示数量
    const displayData = filteredData.slice(0, 8);

    // 调试输出
    console.log('用餐目的:', currentPurpose);
    console.log('筛选后商家数量:', filteredData.length);
    console.log('显示商家:', displayData.map(i => `${i.name}(${i.price})`));

    if (displayData.length === 0) {
        purposeGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🍽️</div>
                <div class="empty-state-text">没有找到符合条件的美食</div>
                <div class="empty-state-hint">试试其他用餐目的？</div>
            </div>
        `;
        return;
    }

    purposeGrid.innerHTML = displayData.map(item => `
        <div class="purpose-item" onclick="showDetail(${item.id})">
            <img src="${item.image}" alt="${item.name}" class="purpose-item-img" onerror="this.src='https://via.placeholder.com/300x220?text=美食'">
            <div class="purpose-item-content">
                <div class="purpose-item-header">
                    <h3 class="purpose-item-name">${item.name}</h3>
                    <div class="purpose-item-rating">⭐ ${item.rating}</div>
                </div>
                <div class="purpose-item-location">📍 ${item.location}</div>
                <div class="purpose-item-tags">
                    <span class="purpose-item-type">${item.type}</span>
                    <span class="purpose-item-price">${item.price}</span>
                </div>
                <div class="purpose-item-recommend-reason">
                    ${getPurposeRecommendReason(item, currentPurpose)}
                </div>
            </div>
        </div>
    `).join('');
}

// 获取推荐理由
function getPurposeRecommendReason(item, purpose) {
    const reasons = {
        solo: '💡 适合单人用餐,快捷实惠',
        couple: '💕 环境优雅,适合约会',
        friends: '👥 空间宽敞,适合聚餐',
        treat: '✨ 高评分,品质保证',
        budget: '💰 超高性价比,物美价廉'
    };
    return reasons[purpose] || '';
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 渲染道路
function renderRoads() {
    return `
        <div class="map-road map-road-main" style="left:48%;top:0;width:4%;height:100%;"></div>
        <div class="map-road map-road-main" style="left:0;top:48%;width:100%;height:4%;"></div>
        <div class="map-road map-road-secondary" style="left:25%;top:0;width:2%;height:100%;"></div>
        <div class="map-road map-road-secondary" style="left:73%;top:0;width:2%;height:100%;"></div>
    `;
}

// 渲染地图侧边栏
function renderMapSidebar(foodList) {
    if (!mapSidebar) return;

    if (foodList.length === 0) {
        mapSidebar.innerHTML = `
            <div class="map-empty-state">
                <div class="map-empty-state-icon">🗺️</div>
                <div class="empty-state-text">没有找到符合条件的美食</div>
            </div>
        `;
        return;
    }

    mapSidebar.innerHTML = foodList.map(item => `
        <div class="map-food-item" data-id="${item.id}">
            <div class="map-food-item-header">
                <img src="${item.image}" alt="${item.name}" class="map-food-item-img" onerror="this.src='https://via.placeholder.com/60x60?text=美食'">
                <div class="map-food-item-info">
                    <div class="map-food-item-name">${item.name}</div>
                    <div class="map-food-item-location">📍 ${item.location}</div>
                </div>
            </div>
            <div class="map-food-item-footer">
                <span class="map-food-item-price">${item.price}</span>
                <span class="map-food-item-rating">⭐ ${item.rating}</span>
            </div>
        </div>
    `).join('');

    // 添加点击事件
    const sidebarItems = mapSidebar.querySelectorAll('.map-food-item');
    sidebarItems.forEach(item => {
        item.addEventListener('click', () => {
            const id = parseInt(item.dataset.id);
            selectMapMarker(id);
            showDetail(id);
        });
    });
}

// 清空地图标记
function clearMapMarkers() {
    mapMarkers = [];
    activeMarkerId = null;
}

// 导航到商家
function navigateToMerchant(id) {
    const item = foodData.find(f => f.id === id);
    if (!item) return;

    // 关闭详情弹窗
    closeModal();

    // 打开地图页面
    if (mapPage) {
        mapPage.classList.add('active');
        document.body.style.overflow = 'hidden';

        // 设置筛选条件为该商家所属学校
        mapUniversityFilter = item.university;
        mapTypeFilter = 'all';

        // 更新筛选器UI
        if (mapUniversityFilterEl) {
            mapUniversityFilterEl.value = item.university;
        }
        if (mapTypeFilterEl) {
            mapTypeFilterEl.value = 'all';
        }

        // 渲染地图
        renderMap();

        // 延迟后选中该商家标记,确保地图已渲染完成
        setTimeout(() => {
            selectMapMarker(id);

            // 显示导航提示
            showNavigationToast(item);
        }, 300);
    }
}

// 显示导航提示
function showNavigationToast(item) {
    const toast = document.createElement('div');
    toast.className = 'navigation-toast';
    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">🗺️</span>
            <span class="toast-text">已定位到 ${item.name}</span>
            <button class="toast-close" onclick="this.parentElement.parentElement.remove()">✕</button>
        </div>
    `;

    document.body.appendChild(toast);

    // 3秒后自动消失
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.opacity = '0';
            setTimeout(() => {
                if (toast.parentElement) {
                    toast.remove();
                }
            }, 300);
        }
    }, 3000);
}

// 获取导航HTML
function getNavigationHTML(item) {
    const routes = calculateRoutes(item);

    return `
        <div class="route-summary">
            <div class="route-distance">
                <span class="route-label">距离:</span>
                <span class="route-value">${routes.distance}</span>
            </div>
        </div>
        <div class="route-modes">
            ${routes.modes.map(mode => `
                <div class="route-mode ${mode.primary ? 'primary' : ''}" onclick="selectRouteMode(${item.id}, '${mode.type}')">
                    <div class="route-mode-icon">${mode.icon}</div>
                    <div class="route-mode-info">
                        <div class="route-mode-time">${mode.time}</div>
                        <div class="route-mode-desc">${mode.description}</div>
                    </div>
                    ${mode.primary ? '<div class="route-mode-badge">推荐</div>' : ''}
                </div>
            `).join('')}
        </div>
    `;
}

// 计算路线
function calculateRoutes(item) {
    const userLocation = currentUserLocation || defaultUserLocation;
    const universityLoc = universityLocations[item.university] || { x: 50, y: 50 };

    // 计算距离 (使用欧几里得距离,假设100%对应5公里)
    const distance = Math.sqrt(
        Math.pow(userLocation.x - universityLoc.x, 2) +
        Math.pow(userLocation.y - universityLoc.y, 2)
    );

    const realDistance = (distance / 100 * 5).toFixed(1); // 转换为公里

    // 不同交通方式的计算
    const modes = [
        {
            type: 'walk',
            icon: '🚶',
            time: `${Math.round(distance * 1.2)}分钟`,
            description: `步行 ${realDistance}公里`,
            primary: distance < 15 // 距离近时推荐步行
        },
        {
            type: 'bike',
            icon: '🚴',
            time: `${Math.round(distance * 0.4)}分钟`,
            description: `骑行 ${realDistance}公里`,
            primary: distance >= 15 && distance < 30 // 中距离推荐骑行
        },
        {
            type: 'bus',
            icon: '🚌',
            time: `${Math.round(distance * 0.3)}分钟`,
            description: `公交直达 ${Math.ceil(distance * 2)}站`,
            primary: distance >= 30 && distance < 60 // 较远距离推荐公交
        },
        {
            type: 'car',
            icon: '🚗',
            time: `${Math.round(distance * 0.25)}分钟`,
            description: `驾车 ${realDistance}公里`,
            primary: distance >= 60 // 远距离推荐驾车
        }
    ];

    return {
        distance: `${realDistance}公里`,
        modes: modes
    };
}

// 选择交通方式
function selectRouteMode(merchantId, modeType) {
    const item = foodData.find(f => f.id === merchantId);
    if (!item) return;

    const routes = calculateRoutes(item);
    const selectedMode = routes.modes.find(m => m.type === modeType);

    if (selectedMode) {
        const routeDetail = generateRouteDetail(item, selectedMode);
        showRouteDetailModal(routeDetail);
    }
}

// 生成详细路线
function generateRouteDetail(item, mode) {
    const steps = [];
    const universityLoc = universityLocations[item.university] || { x: 50, y: 50 };
    const userLocation = currentUserLocation || defaultUserLocation;

    // 根据交通方式生成不同路线
    if (mode.type === 'walk') {
        steps.push({
            icon: '📍',
            text: '从当前位置出发',
            distance: '0米'
        });
        steps.push({
            icon: '🚶',
            text: `沿${getRandomRoadName()}步行约${mode.time}`,
            distance: '约500米'
        });
        steps.push({
            icon: '↗️',
            text: `右转进入${item.university}路`,
            distance: '约300米'
        });
        steps.push({
            icon: '🎯',
            text: `到达目的地: ${item.name}`,
            distance: '到达'
        });
    } else if (mode.type === 'bike') {
        steps.push({
            icon: '📍',
            text: '从当前位置出发',
            distance: '0米'
        });
        steps.push({
            icon: '🚴',
            text: `骑行${mode.time}至${item.university}附近`,
            distance: '约1公里'
        });
        steps.push({
            icon: '🅿️',
            text: '在商家附近停车',
            distance: '到达'
        });
        steps.push({
            icon: '🎯',
            text: `到达目的地: ${item.name}`,
            distance: '到达'
        });
    } else if (mode.type === 'bus') {
        steps.push({
            icon: '📍',
            text: '从当前位置出发',
            distance: '0米'
        });
        steps.push({
            icon: '🚶',
            text: `步行至${getRandomStationName()}公交站`,
            distance: '约300米'
        });
        steps.push({
            icon: '🚌',
            text: `乘坐${getRandomBusNumber()}路公交`,
            distance: `${Math.ceil(mode.time / 3)}站`
        });
        steps.push({
            icon: '🚶',
            text: `下车步行至目的地`,
            distance: '约200米'
        });
        steps.push({
            icon: '🎯',
            text: `到达目的地: ${item.name}`,
            distance: '到达'
        });
    } else if (mode.type === 'car') {
        steps.push({
            icon: '📍',
            text: '从当前位置出发',
            distance: '0米'
        });
        steps.push({
            icon: '🚗',
            text: `驾车沿${getRandomRoadName()}行驶`,
            distance: '约2公里'
        });
        steps.push({
            icon: '🅿️',
            text: `在${item.university}停车场停车`,
            distance: '到达'
        });
        steps.push({
            icon: '🎯',
            text: `到达目的地: ${item.name}`,
            distance: '到达'
        });
    }

    return {
        merchant: item,
        mode: mode,
        steps: steps
    };
}

// 获取随机路名
function getRandomRoadName() {
    const roadNames = ['大学城大道', '学府路', '书香街', '文萃路', '求知路', '博学大道'];
    return roadNames[Math.floor(Math.random() * roadNames.length)];
}

// 获取随机站名
function getRandomStationName() {
    const stationNames = ['大学城北', '大学城南', '学府路口', '文苑小区', '博学园'];
    return stationNames[Math.floor(Math.random() * stationNames.length)];
}

// 获取随机公交号
function getRandomBusNumber() {
    const busNumbers = ['101路', '102路', '201路', '301路', 'K1路'];
    return busNumbers[Math.floor(Math.random() * busNumbers.length)];
}

// 显示路线详情弹窗
function showRouteDetailModal(routeData) {
    const modal = document.createElement('div');
    modal.className = 'route-detail-modal';
    modal.innerHTML = `
        <div class="route-detail-content">
            <div class="route-detail-header">
                <h2>🗺️ 路线详情</h2>
                <button class="route-detail-close" onclick="this.closest('.route-detail-modal').remove()">✕</button>
            </div>
            <div class="route-detail-merchant">
                <img src="${routeData.merchant.image}" alt="${routeData.merchant.name}" onerror="this.src='https://via.placeholder.com/60x60?text=美食'">
                <div class="route-detail-merchant-info">
                    <h3>${routeData.merchant.name}</h3>
                    <p>${routeData.merchant.location}</p>
                </div>
            </div>
            <div class="route-detail-mode">
                <div class="route-detail-mode-icon">${routeData.mode.icon}</div>
                <div class="route-detail-mode-info">
                    <div class="route-detail-mode-time">${routeData.mode.time}</div>
                    <div class="route-detail-mode-desc">${routeData.mode.description}</div>
                </div>
            </div>
            <div class="route-steps">
                ${routeData.steps.map((step, index) => `
                    <div class="route-step">
                        <div class="route-step-number">${index + 1}</div>
                        <div class="route-step-content">
                            <div class="route-step-icon">${step.icon}</div>
                            <div class="route-step-text">${step.text}</div>
                            <div class="route-step-distance">${step.distance}</div>
                        </div>
                        ${index < routeData.steps.length - 1 ? '<div class="route-step-line"></div>' : ''}
                    </div>
                `).join('')}
            </div>
            <button class="start-navigation-btn" onclick="startNavigation(${routeData.merchant.id})">
                🚀 开始导航
            </button>
        </div>
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    // 点击背景关闭
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
            document.body.style.overflow = '';
        }
    });
}

// 开始导航
function startNavigation(merchantId) {
    const item = foodData.find(f => f.id === merchantId);
    if (!item) return;

    // 关闭路线详情弹窗
    const routeModal = document.querySelector('.route-detail-modal');
    if (routeModal) {
        routeModal.remove();
    }

    // 打开地图并开始导航
    navigateToMerchant(merchantId);
}

// 渲染商家活动
function renderActivities() {
    if (!activitiesGrid) return;

    activitiesGrid.innerHTML = activitiesData.map(activity => {
        const merchant = foodData.find(f => f.id === activity.merchantId);
        if (!merchant) return '';

        return `
            <div class="activity-card" onclick="showDetail(${activity.merchantId})">
                <div class="activity-icon" style="background: ${activity.color}">
                    ${activity.icon}
                </div>
                <div class="activity-info">
                    <div class="activity-merchant">${activity.merchantName}</div>
                    <div class="activity-title">${activity.title}</div>
                    <div class="activity-desc">${activity.description}</div>
                    <div class="activity-time">活动时间: ${activity.startTime} - ${activity.endTime}</div>
                </div>
                <div class="activity-arrow">→</div>
            </div>
        `;
    }).join('');
}

// 渲染猜你喜欢
function renderGuessYouLike() {
    if (!guessGrid) return;

    // 基于用户的收藏历史推荐
    let recommended = [];

    if (favorites.length > 0) {
        // 如果有收藏,推荐相似类型的商家
        const favoriteMerchants = foodData.filter(f => favorites.includes(f.id));
        const favoriteTypes = [...new Set(favoriteMerchants.map(f => f.type))];

        recommended = foodData
            .filter(item => !favorites.includes(item.id) && favoriteTypes.includes(item.type))
            .slice(0, 4);
    }

    // 如果推荐不够,添加高评分商家
    if (recommended.length < 4) {
        const highRated = foodData
            .filter(item => !recommended.includes(item) && item.rating >= 4.7)
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 4 - recommended.length);
        recommended = [...recommended, ...highRated];
    }

    // 如果还不够,随机添加一些
    if (recommended.length < 4) {
        const randomItems = foodData
            .filter(item => !recommended.includes(item))
            .sort(() => Math.random() - 0.5)
            .slice(0, 4 - recommended.length);
        recommended = [...recommended, ...randomItems];
    }

    guessGrid.innerHTML = recommended.map(item => `
        <div class="guess-item" onclick="showDetail(${item.id})">
            <img src="${item.image}" alt="${item.name}" class="guess-item-img" onerror="this.src='https://via.placeholder.com/200x150?text=美食'">
            <div class="guess-item-content">
                <div class="guess-item-name">${item.name}</div>
                <div class="guess-item-location">📍 ${item.location}</div>
                <div class="guess-item-footer">
                    <span class="guess-item-price">${item.price}</span>
                    <span class="guess-item-rating">⭐ ${item.rating}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// 渲染用餐目的推荐
function renderPurpose() {
    if (!purposeGrid) return;

    let filteredData = [...foodData];

    // 根据不同用餐目的筛选
    switch (currentPurpose) {
        case 'solo':
            // 单人快餐: 便宜、快、评分不低
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return priceMin <= 30 && item.rating >= 4.0;
                })
                .sort((a, b) => extractMinPrice(a.price) - extractMinPrice(b.price));
            break;
        case 'couple':
            // 情侣约会: 环境好、评分高、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceAvg = extractAvgPrice(item.price);
                    return item.rating >= 4.5 && priceAvg >= 40 && priceAvg <= 100;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'friends':
            // 朋友聚餐: 适合多人、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return item.rating >= 4.0 && priceMin >= 30;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'treat':
            // 吃点好的: 评分最高、品质好
            filteredData = filteredData
                .filter(item => item.rating >= 4.7)
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'budget':
            // 性价比: 评分/价格
            filteredData = [...foodData]
                .sort((a, b) => {
                    const priceA = extractAvgPrice(a.price);
                    const priceB = extractAvgPrice(b.price);
                    return (b.rating / priceB) - (a.rating / priceA);
                });
            break;
    }

    // 限制显示数量
    const displayData = filteredData.slice(0, 8);

    // 调试输出
    console.log('用餐目的:', currentPurpose);
    console.log('筛选后商家数量:', filteredData.length);
    console.log('显示商家:', displayData.map(i => `${i.name}(${i.price})`));

    if (displayData.length === 0) {
        purposeGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🍽️</div>
                <div class="empty-state-text">没有找到符合条件的美食</div>
                <div class="empty-state-hint">试试其他用餐目的？</div>
            </div>
        `;
        return;
    }

    purposeGrid.innerHTML = displayData.map(item => `
        <div class="purpose-item" onclick="showDetail(${item.id})">
            <img src="${item.image}" alt="${item.name}" class="purpose-item-img" onerror="this.src='https://via.placeholder.com/300x220?text=美食'">
            <div class="purpose-item-content">
                <div class="purpose-item-header">
                    <h3 class="purpose-item-name">${item.name}</h3>
                    <div class="purpose-item-rating">⭐ ${item.rating}</div>
                </div>
                <div class="purpose-item-location">📍 ${item.location}</div>
                <div class="purpose-item-tags">
                    <span class="purpose-item-type">${item.type}</span>
                    <span class="purpose-item-price">${item.price}</span>
                </div>
                <div class="purpose-item-recommend-reason">
                    ${getPurposeRecommendReason(item, currentPurpose)}
                </div>
            </div>
        </div>
    `).join('');
}

// 获取推荐理由
function getPurposeRecommendReason(item, purpose) {
    const reasons = {
        solo: '💡 适合单人用餐,快捷实惠',
        couple: '💕 环境优雅,适合约会',
        friends: '👥 空间宽敞,适合聚餐',
        treat: '✨ 高评分,品质保证',
        budget: '💰 超高性价比,物美价廉'
    };
    return reasons[purpose] || '';
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 渲染排行榜
function renderRanking() {
    if (!rankingList) return;

    let rankedData = [...foodData];

    // 根据不同类型排序
    switch (currentRankingType) {
        case 'overall':
            // 综合排行: 评分 + 评论数
            rankedData.sort((a, b) => (b.rating * 10 + b.reviews.length) - (a.rating * 10 + a.reviews.length));
            break;
        case 'price':
            // 性价比: 评分 / 价格(估算)
            rankedData.sort((a, b) => {
                const priceA = parseInt(a.price.replace(/[^0-9]/g, '')) || 50;
                const priceB = parseInt(b.price.replace(/[^0-9]/g, '')) || 50;
                return (b.rating / priceB) - (a.rating / priceA);
            });
            break;
        case 'rating':
            // 评分最高
            rankedData.sort((a, b) => b.rating - a.rating);
            break;
        case 'new':
            // 新店推荐(模拟: id大的为新店)
            rankedData.sort((a, b) => b.id - a.id);
            break;
    }

    // 取前10名
    const top10 = rankedData.slice(0, 10);

    rankingList.innerHTML = top10.map((item, index) => `
        <div class="ranking-list-item ${index < 3 ? 'top-' + (index + 1) : ''}" onclick="showDetail(${item.id})">
            <div class="ranking-list-number">#${index + 1}</div>
            <img src="${item.image}" alt="${item.name}" class="ranking-list-img" onerror="this.src='https://via.placeholder.com/60x60?text=美食'">
            <div class="ranking-list-info">
                <div class="ranking-list-name">${item.name}</div>
                <div class="ranking-list-meta">
                    <span class="ranking-list-type">${item.type}</span>
                    <span class="ranking-list-university">${item.university}</span>
                </div>
            </div>
            <div class="ranking-list-stats">
                <div class="ranking-list-rating">⭐ ${item.rating}</div>
                <div class="ranking-list-reviews">${item.reviews.length}条评价</div>
            </div>
        </div>
    `).join('');
}

// 渲染用餐目的推荐
function renderPurpose() {
    if (!purposeGrid) return;

    let filteredData = [...foodData];

    // 根据不同用餐目的筛选
    switch (currentPurpose) {
        case 'solo':
            // 单人快餐: 便宜、快、评分不低
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return priceMin <= 30 && item.rating >= 4.0;
                })
                .sort((a, b) => extractMinPrice(a.price) - extractMinPrice(b.price));
            break;
        case 'couple':
            // 情侣约会: 环境好、评分高、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceAvg = extractAvgPrice(item.price);
                    return item.rating >= 4.5 && priceAvg >= 40 && priceAvg <= 100;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'friends':
            // 朋友聚餐: 适合多人、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return item.rating >= 4.0 && priceMin >= 30;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'treat':
            // 吃点好的: 评分最高、品质好
            filteredData = filteredData
                .filter(item => item.rating >= 4.7)
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'budget':
            // 性价比: 评分/价格
            filteredData = [...foodData]
                .sort((a, b) => {
                    const priceA = extractAvgPrice(a.price);
                    const priceB = extractAvgPrice(b.price);
                    return (b.rating / priceB) - (a.rating / priceA);
                });
            break;
    }

    // 限制显示数量
    const displayData = filteredData.slice(0, 8);

    // 调试输出
    console.log('用餐目的:', currentPurpose);
    console.log('筛选后商家数量:', filteredData.length);
    console.log('显示商家:', displayData.map(i => `${i.name}(${i.price})`));

    if (displayData.length === 0) {
        purposeGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🍽️</div>
                <div class="empty-state-text">没有找到符合条件的美食</div>
                <div class="empty-state-hint">试试其他用餐目的？</div>
            </div>
        `;
        return;
    }

    purposeGrid.innerHTML = displayData.map(item => `
        <div class="purpose-item" onclick="showDetail(${item.id})">
            <img src="${item.image}" alt="${item.name}" class="purpose-item-img" onerror="this.src='https://via.placeholder.com/300x220?text=美食'">
            <div class="purpose-item-content">
                <div class="purpose-item-header">
                    <h3 class="purpose-item-name">${item.name}</h3>
                    <div class="purpose-item-rating">⭐ ${item.rating}</div>
                </div>
                <div class="purpose-item-location">📍 ${item.location}</div>
                <div class="purpose-item-tags">
                    <span class="purpose-item-type">${item.type}</span>
                    <span class="purpose-item-price">${item.price}</span>
                </div>
                <div class="purpose-item-recommend-reason">
                    ${getPurposeRecommendReason(item, currentPurpose)}
                </div>
            </div>
        </div>
    `).join('');
}

// 获取推荐理由
function getPurposeRecommendReason(item, purpose) {
    const reasons = {
        solo: '💡 适合单人用餐,快捷实惠',
        couple: '💕 环境优雅,适合约会',
        friends: '👥 空间宽敞,适合聚餐',
        treat: '✨ 高评分,品质保证',
        budget: '💰 超高性价比,物美价廉'
    };
    return reasons[purpose] || '';
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 渲染用餐目的推荐
function renderPurpose() {
    if (!purposeGrid) return;

    let filteredData = [...foodData];

    // 根据不同用餐目的筛选
    switch (currentPurpose) {
        case 'solo':
            // 单人快餐: 便宜、快、评分不低
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return priceMin <= 30 && item.rating >= 4.0;
                })
                .sort((a, b) => extractMinPrice(a.price) - extractMinPrice(b.price));
            break;
        case 'couple':
            // 情侣约会: 环境好、评分高、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceAvg = extractAvgPrice(item.price);
                    return item.rating >= 4.5 && priceAvg >= 40 && priceAvg <= 100;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'friends':
            // 朋友聚餐: 适合多人、价格适中
            filteredData = filteredData
                .filter(item => {
                    const priceMin = extractMinPrice(item.price);
                    return item.rating >= 4.0 && priceMin >= 30;
                })
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'treat':
            // 吃点好的: 评分最高、品质好
            filteredData = filteredData
                .filter(item => item.rating >= 4.7)
                .sort((a, b) => b.rating - a.rating);
            break;
        case 'budget':
            // 性价比: 评分/价格
            filteredData = [...foodData]
                .sort((a, b) => {
                    const priceA = extractAvgPrice(a.price);
                    const priceB = extractAvgPrice(b.price);
                    return (b.rating / priceB) - (a.rating / priceA);
                });
            break;
    }

    // 限制显示数量
    const displayData = filteredData.slice(0, 8);

    // 调试输出
    console.log('用餐目的:', currentPurpose);
    console.log('筛选后商家数量:', filteredData.length);
    console.log('显示商家:', displayData.map(i => `${i.name}(${i.price})`));

    if (displayData.length === 0) {
        purposeGrid.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🍽️</div>
                <div class="empty-state-text">没有找到符合条件的美食</div>
                <div class="empty-state-hint">试试其他用餐目的？</div>
            </div>
        `;
        return;
    }

    purposeGrid.innerHTML = displayData.map(item => `
        <div class="purpose-item" onclick="showDetail(${item.id})">
            <img src="${item.image}" alt="${item.name}" class="purpose-item-img" onerror="this.src='https://via.placeholder.com/300x220?text=美食'">
            <div class="purpose-item-content">
                <div class="purpose-item-header">
                    <h3 class="purpose-item-name">${item.name}</h3>
                    <div class="purpose-item-rating">⭐ ${item.rating}</div>
                </div>
                <div class="purpose-item-location">📍 ${item.location}</div>
                <div class="purpose-item-tags">
                    <span class="purpose-item-type">${item.type}</span>
                    <span class="purpose-item-price">${item.price}</span>
                </div>
                <div class="purpose-item-recommend-reason">
                    ${getPurposeRecommendReason(item, currentPurpose)}
                </div>
            </div>
        </div>
    `).join('');
}

// 获取推荐理由
function getPurposeRecommendReason(item, purpose) {
    const reasons = {
        solo: '💡 适合单人用餐,快捷实惠',
        couple: '💕 环境优雅,适合约会',
        friends: '👥 空间宽敞,适合聚餐',
        treat: '✨ 高评分,品质保证',
        budget: '💰 超高性价比,物美价廉'
    };
    return reasons[purpose] || '';
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取最低价格
function extractMinPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}

// 从价格字符串中提取平均价格
function extractAvgPrice(priceStr) {
    const numbers = priceStr.match(/\d+/g);
    if (numbers && numbers.length > 0) {
        if (numbers.length >= 2) {
            return (parseInt(numbers[0]) + parseInt(numbers[1])) / 2;
        }
        return parseInt(numbers[0]);
    }
    return 50; // 默认值
}