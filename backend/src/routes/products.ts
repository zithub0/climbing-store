import { Router } from 'express';

const router = Router();

// Mock product data
const mockProducts = [
  {
    id: 1,
    name: 'Black Diamond Solution 하네스',
    slug: 'black-diamond-solution-harness',
    description: '편안하고 내구성이 뛰어난 프리미엄 클라이밍 하네스',
    short_description: '가볍고 편안한 프리미엄 하네스',
    sku: 'BD-SOL-M-001',
    brand: 'Black Diamond',
    category: '하네스',
    price: 89000,
    compare_price: 120000,
    weight: 0.42,
    material: '나일론, 폴리에스터',
    color: 'Blue',
    size: 'M',
    safety_certification: 'CE, UIAA 105',
    stock_quantity: 15,
    is_active: true,
    is_featured: true,
    rating: 4.8,
    review_count: 124,
    images: ['/images/harness-1.jpg'],
    created_at: new Date().toISOString(),
  },
  {
    id: 2,
    name: 'Mammut 다이나믹 로프 9.5mm 60m',
    slug: 'mammut-dynamic-rope-95mm-60m',
    description: '고품질 다이나믹 로프로 안전한 등반을 보장합니다',
    short_description: '신뢰할 수 있는 다이나믹 로프',
    sku: 'MM-DR-95-60',
    brand: 'Mammut',
    category: '다이나믹 로프',
    price: 189000,
    compare_price: 220000,
    weight: 3.8,
    material: '나일론 코어, 폴리에스터 커버',
    color: 'Orange',
    size: '9.5mm x 60m',
    safety_certification: 'CE, UIAA 101',
    stock_quantity: 8,
    is_active: true,
    is_featured: true,
    rating: 4.9,
    review_count: 87,
    images: ['/images/rope-1.jpg'],
    created_at: new Date().toISOString(),
  },
  {
    id: 3,
    name: 'La Sportiva 솔루션 클라이밍 슈즈',
    slug: 'la-sportiva-solution-climbing-shoes',
    description: '공격적인 다운턴으로 어려운 루트에 최적화된 클라이밍 슈즈',
    short_description: '고성능 볼더링 슈즈',
    sku: 'LS-SOL-42-001',
    brand: 'La Sportiva',
    category: '클라이밍 슈즈',
    price: 159000,
    compare_price: 180000,
    weight: 0.35,
    material: '가죽, 고무',
    color: 'White/Yellow',
    size: '42',
    safety_certification: 'CE',
    stock_quantity: 12,
    is_active: true,
    is_featured: true,
    rating: 4.7,
    review_count: 203,
    images: ['/images/shoes-1.jpg'],
    created_at: new Date().toISOString(),
  },
];

// GET /api/products - 제품 목록 조회
router.get('/', (req, res): void => {
  const { page = 1, limit = 12, category, brand, sort = 'created_at', order = 'desc' } = req.query;
  
  let products = [...mockProducts];
  
  // 카테고리 필터링
  if (category) {
    products = products.filter(p => p.category.includes(category as string));
  }
  
  // 브랜드 필터링
  if (brand) {
    products = products.filter(p => p.brand.includes(brand as string));
  }
  
  // 정렬
  products.sort((a, b) => {
    const aValue = a[sort as keyof typeof a];
    const bValue = b[sort as keyof typeof b];
    
    if (order === 'desc') {
      return aValue > bValue ? -1 : 1;
    }
    return aValue < bValue ? -1 : 1;
  });
  
  // 페이지네이션
  const startIndex = (Number(page) - 1) * Number(limit);
  const endIndex = startIndex + Number(limit);
  const paginatedProducts = products.slice(startIndex, endIndex);
  
  res.json({
    products: paginatedProducts,
    pagination: {
      current_page: Number(page),
      total_pages: Math.ceil(products.length / Number(limit)),
      total_items: products.length,
      items_per_page: Number(limit),
    },
    filters: {
      category,
      brand,
      sort,
      order,
    }
  });
});

// GET /api/products/:id - 제품 상세 조회
router.get('/:id', (req, res): void => {
  const { id } = req.params;
  const product = mockProducts.find(p => p.id === Number(id));
  
  if (!product) {
    return res.status(404).json({
      error: 'Product not found',
      message: `Product with id ${id} does not exist`,
    });
  }
  
  // 관련 상품 추천 (같은 카테고리)
  const relatedProducts = mockProducts
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  
  res.json({
    product,
    related_products: relatedProducts,
  });
});

// GET /api/products/featured - 추천 상품 조회
router.get('/featured', (req, res): void => {
  const featuredProducts = mockProducts.filter(p => p.is_featured);
  
  res.json({
    products: featuredProducts,
    total: featuredProducts.length,
  });
});

// GET /api/products/search - 제품 검색
router.get('/search', (req, res): void => {
  const { q, page = 1, limit = 12 } = req.query;
  
  if (!q) {
    return res.status(400).json({
      error: 'Missing search query',
      message: 'Please provide a search query parameter "q"',
    });
  }
  
  const searchTerm = (q as string).toLowerCase();
  const searchResults = mockProducts.filter(p => 
    p.name.toLowerCase().includes(searchTerm) ||
    p.description.toLowerCase().includes(searchTerm) ||
    p.brand.toLowerCase().includes(searchTerm) ||
    p.category.toLowerCase().includes(searchTerm)
  );
  
  // 페이지네이션
  const startIndex = (Number(page) - 1) * Number(limit);
  const endIndex = startIndex + Number(limit);
  const paginatedResults = searchResults.slice(startIndex, endIndex);
  
  res.json({
    products: paginatedResults,
    pagination: {
      current_page: Number(page),
      total_pages: Math.ceil(searchResults.length / Number(limit)),
      total_items: searchResults.length,
      items_per_page: Number(limit),
    },
    search_term: searchTerm,
  });
});

export default router;