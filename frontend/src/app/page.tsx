export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-orange-600">
                🧗‍♀️ ClimbStore
              </h1>
            </div>
            
            <div className="flex-1 max-w-lg mx-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder="제품 검색..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <span className="absolute left-3 top-3 text-gray-400">🔍</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button className="p-2 text-gray-600 hover:text-orange-600">
                ❤️
              </button>
              <button className="p-2 text-gray-600 hover:text-orange-600">
                🛍️
              </button>
              <button className="p-2 text-gray-600 hover:text-orange-600">
                👤
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 h-12 items-center">
            <a href="#" className="hover:text-orange-200 transition-colors">
              등반 장비
            </a>
            <a href="#" className="hover:text-orange-200 transition-colors">
              로프 & 확보장비
            </a>
            <a href="#" className="hover:text-orange-200 transition-colors">
              인공암벽용품
            </a>
            <a href="#" className="hover:text-orange-200 transition-colors">
              의류 & 액세서리
            </a>
            <a href="#" className="hover:text-orange-200 transition-colors">
              특가 상품
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              안전한 클라이밍을 위한<br />
              <span className="text-orange-200">프리미엄 장비</span>
            </h1>
            <p className="text-xl mb-8 text-orange-100">
              전문 클라이머들이 신뢰하는 브랜드들의 정품 장비를 만나보세요
            </p>
            <div className="space-x-4">
              <button className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                제품 둘러보기
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-600 transition-colors">
                안전 가이드
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">카테고리별 제품</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: '등반 장비', icon: '🧗‍♀️' },
              { name: '로프 & 확보장비', icon: '🪢' },
              { name: '인공암벽용품', icon: '🏔️' },
              { name: '의류 & 액세서리', icon: '👕' },
            ].map((category) => (
              <div key={category.name} className="bg-gray-100 rounded-lg p-8 text-center hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 hover:text-orange-600 transition-colors">
                  {category.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold">인기 상품</h2>
            <a href="#" className="text-orange-600 hover:text-orange-700 font-medium">
              전체 보기 →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Black Diamond Solution 하네스',
                price: '89,000원',
                originalPrice: '120,000원',
                rating: '4.8',
                reviews: '124',
                icon: '🎽'
              },
              {
                name: 'Mammut 다이나믹 로프 9.5mm',
                price: '189,000원',
                originalPrice: '220,000원',
                rating: '4.9',
                reviews: '87',
                icon: '🪢'
              },
              {
                name: 'La Sportiva 솔루션 클라이밍 슈즈',
                price: '159,000원',
                originalPrice: '180,000원',
                rating: '4.7',
                reviews: '203',
                icon: '👟'
              }
            ].map((product, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="h-48 bg-gray-200 flex items-center justify-center text-6xl">
                  {product.icon}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">
                      ⭐⭐⭐⭐⭐
                    </div>
                    <span className="text-sm text-gray-600 ml-2">({product.reviews})</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-bold text-orange-600">
                        {product.price}
                      </span>
                      <span className="text-sm text-gray-500 line-through ml-2">
                        {product.originalPrice}
                      </span>
                    </div>
                    <button className="bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                      장바구니
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h3 className="text-lg font-semibold mb-4">🧗‍♀️ ClimbStore</h3>
            <p className="text-gray-400 mb-4">
              안전하고 품질 좋은 클라이밍 장비를 제공하는 전문 쇼핑몰입니다.
            </p>
            <p className="text-gray-400">
              📞 1588-1234 | 📧 info@climbstore.co.kr
            </p>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ClimbStore. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}