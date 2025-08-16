import { Router } from 'express';

const router = Router();

// Mock category data
const mockCategories = [
  {
    id: 1,
    name: '등반 장비',
    slug: 'climbing-gear',
    description: '하네스, 헬멧, 클라이밍 슈즈 등',
    parent_id: null,
    sort_order: 1,
    is_active: true,
    product_count: 45,
    children: [
      {
        id: 5,
        name: '하네스',
        slug: 'harnesses',
        description: '클라이밍 하네스',
        parent_id: 1,
        sort_order: 1,
        is_active: true,
        product_count: 15,
      },
      {
        id: 6,
        name: '헬멧',
        slug: 'helmets',
        description: '클라이밍 헬멧',
        parent_id: 1,
        sort_order: 2,
        is_active: true,
        product_count: 12,
      },
      {
        id: 7,
        name: '클라이밍 슈즈',
        slug: 'climbing-shoes',
        description: '클라이밍 전용 신발',
        parent_id: 1,
        sort_order: 3,
        is_active: true,
        product_count: 18,
      },
    ]
  },
  {
    id: 2,
    name: '로프 & 확보장비',
    slug: 'ropes-protection',
    description: '로프, 카라비너, 퀵드로우 등',
    parent_id: null,
    sort_order: 2,
    is_active: true,
    product_count: 78,
    children: [
      {
        id: 8,
        name: '다이나믹 로프',
        slug: 'dynamic-ropes',
        description: '동적 등반용 로프',
        parent_id: 2,
        sort_order: 1,
        is_active: true,
        product_count: 25,
      },
      {
        id: 9,
        name: '스태틱 로프',
        slug: 'static-ropes',
        description: '하강 및 구조용 로프',
        parent_id: 2,
        sort_order: 2,
        is_active: true,
        product_count: 18,
      },
      {
        id: 10,
        name: '카라비너',
        slug: 'carabiners',
        description: '다양한 종류의 카라비너',
        parent_id: 2,
        sort_order: 3,
        is_active: true,
        product_count: 35,
      },
    ]
  },
  {
    id: 3,
    name: '인공암벽용품',
    slug: 'indoor-climbing',
    description: '홀드, 매트, 초크 등',
    parent_id: null,
    sort_order: 3,
    is_active: true,
    product_count: 92,
    children: [
      {
        id: 11,
        name: '홀드',
        slug: 'holds',
        description: '인공암벽용 홀드',
        parent_id: 3,
        sort_order: 1,
        is_active: true,
        product_count: 65,
      },
      {
        id: 12,
        name: '초크',
        slug: 'chalk',
        description: '클라이밍 초크',
        parent_id: 3,
        sort_order: 2,
        is_active: true,
        product_count: 27,
      },
    ]
  },
  {
    id: 4,
    name: '의류 & 액세서리',
    slug: 'clothing-accessories',
    description: '클라이밍 의류 및 액세서리',
    parent_id: null,
    sort_order: 4,
    is_active: true,
    product_count: 156,
    children: [
      {
        id: 13,
        name: '클라이밍 의류',
        slug: 'climbing-clothing',
        description: '클라이밍 전용 의류',
        parent_id: 4,
        sort_order: 1,
        is_active: true,
        product_count: 89,
      },
    ]
  },
];

// GET /api/categories - 카테고리 목록 조회
router.get('/', (req, res): void => {
  const { include_children = 'true' } = req.query;
  
  let categories = mockCategories.filter(cat => cat.parent_id === null);
  
  if (include_children === 'false') {
    categories = categories.map(cat => {
      const { children, ...categoryWithoutChildren } = cat;
      return categoryWithoutChildren as any;
    });
  }
  
  res.json({
    categories,
    total: categories.length,
  });
});

// GET /api/categories/:slug - 카테고리 상세 조회
router.get('/:slug', (req, res): void => {
  const { slug } = req.params;
  
  // 메인 카테고리에서 찾기
  let category = mockCategories.find(cat => cat.slug === slug);
  
  // 서브 카테고리에서 찾기
  if (!category) {
    for (const mainCat of mockCategories) {
      const subCat = mainCat.children?.find(child => child.slug === slug);
      if (subCat) {
        category = {
          ...subCat,
          parent: {
            id: mainCat.id,
            name: mainCat.name,
            slug: mainCat.slug,
          }
        } as any;
        break;
      }
    }
  }
  
  if (!category) {
    return res.status(404).json({
      error: 'Category not found',
      message: `Category with slug "${slug}" does not exist`,
    });
  }
  
  res.json({
    category,
  });
});

// GET /api/categories/:slug/products - 카테고리별 제품 조회
router.get('/:slug/products', (req, res): void => {
  const { slug } = req.params;
  const { page = 1, limit = 12, sort = 'created_at', order = 'desc' } = req.query;
  
  // 실제로는 데이터베이스에서 카테고리별 제품을 조회
  // 여기서는 mock 데이터를 반환
  const mockProducts = [
    {
      id: 1,
      name: 'Black Diamond Solution 하네스',
      price: 89000,
      compare_price: 120000,
      image: '/images/harness-1.jpg',
      rating: 4.8,
      review_count: 124,
      category_slug: 'harnesses',
    },
    {
      id: 2,
      name: 'Petzl Adjama 하네스',
      price: 65000,
      compare_price: 80000,
      image: '/images/harness-2.jpg',
      rating: 4.6,
      review_count: 89,
      category_slug: 'harnesses',
    },
  ];
  
  // 카테고리별 필터링 (실제로는 DB 쿼리)
  const categoryProducts = mockProducts.filter(product => {
    // 메인 카테고리 또는 서브 카테고리로 필터링
    return product.category_slug === slug || 
           (slug === 'climbing-gear' && ['harnesses', 'helmets', 'climbing-shoes'].includes(product.category_slug));
  });
  
  // 페이지네이션
  const startIndex = (Number(page) - 1) * Number(limit);
  const endIndex = startIndex + Number(limit);
  const paginatedProducts = categoryProducts.slice(startIndex, endIndex);
  
  res.json({
    products: paginatedProducts,
    pagination: {
      current_page: Number(page),
      total_pages: Math.ceil(categoryProducts.length / Number(limit)),
      total_items: categoryProducts.length,
      items_per_page: Number(limit),
    },
    category_slug: slug,
  });
});

export default router;