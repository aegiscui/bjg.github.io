import { motion, AnimatePresence } from 'framer-motion';
import { ScrollReveal } from '../components/custom/ScrollReveal';
import { incenseBeadProducts } from '../config';
import { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';

// 产品详细数据
const productDetails: Record<string, {
  fullDescription: string;
  story: string;
  effects: string[];
  suitable: string;
}> = {
  baili: {
    fullDescription: "取佛教百八念珠之仪，以沉韵合香承载断除百八烦恼的禅意，为礼佛修心、静虑安神之佩。",
    story: "百八念珠源于佛教传统，108颗珠子代表断除108种烦恼。",
    effects: ["静虑安神", "断除烦恼", "礼佛修心"],
    suitable: "禅修、持念、日常佩戴"
  },
  chiyin: {
    fullDescription: "承苏轼人间有味是清欢之境，暖朱香珠缀以银饰，融烟火气与禅意于一体。",
    story: "取自苏轼名句，以暖朱色调香珠搭配精致银饰。",
    effects: ["清心安神", "雅致生活"],
    suitable: "日常通勤、雅集品茗"
  },
  diming: {
    fullDescription: "以浓墨般沉厚香韵为骨，藏尊贵沉稳之气度。",
    story: "帝墨凝珠承载着尊贵与沉稳，是身份与品位的象征。",
    effects: ["镇宅护身", "彰显身份"],
    suitable: "商务社交、收藏传承"
  },
  haiyun: {
    fullDescription: "取碧海清灵之意，清透蓝调珠体配开阔香韵。",
    story: "仿佛将大海的广阔与宁静凝聚其中。",
    effects: ["舒缓情绪", "净化气场"],
    suitable: "海边度假、冥想放松"
  },
  kunhouz: {
    fullDescription: "承坤厚载物的大地力量，承载镇宅安身之愿。",
    story: "是守护家宅的吉祥之物。",
    effects: ["镇宅安身", "稳固根基"],
    suitable: "新居入住、乔迁贺礼"
  },
  meixiang: {
    fullDescription: "以清甜莓果为香韵基底，藏女性温婉滋养之态。",
    story: "优雅女性的贴心之选。",
    effects: ["养颜润肤", "调节情绪"],
    suitable: "闺蜜赠礼、日常穿搭"
  },
  moyun: {
    fullDescription: "以墨色沉韵为韵，藏温柔守护之意。",
    story: "陪伴成长、见证时光的美好信物。",
    effects: ["温柔守护", "陪伴成长"],
    suitable: "亲子佩戴、纪念日赠礼"
  },
  mozhu: {
    fullDescription: "取墨色天地与朱红暖意相融之态，香韵清和温润。",
    story: "平衡身心的佳品。",
    effects: ["平衡身心", "调和气场"],
    suitable: "日常养生、节气转换"
  },
  wuxing: {
    fullDescription: "循传统五行相生之理，以五色合香对应金木水火土。",
    story: "承载着调和运势、养生护身的美好愿望。",
    effects: ["调和运势", "五行平衡"],
    suitable: "日常佩戴、节气养生"
  },
  xiangyin: {
    fullDescription: "以合香配银饰为形，取观照内心、自省澄明之禅意。",
    story: "静心修行的良伴。",
    effects: ["观照内心", "自省澄明"],
    suitable: "瑜伽修行、心灵成长"
  },
  xiangyun: {
    fullDescription: "以香韵如云、萦绕不散为喻，藏坚守本心之境。",
    story: "坚定信念的象征。",
    effects: ["坚守本心", "坚定信念"],
    suitable: "人生重要时刻、仪式场景"
  },
  xingmo: {
    fullDescription: "以星点墨色为饰，取相濡以沫、心意相通之美意。",
    story: "情侣间最真挚的见证。",
    effects: ["心意相通", "相濡以沫"],
    suitable: "情人节、结婚纪念日"
  },
  yixian: {
    fullDescription: "以一线穿珠为极简形制，取隔绝喧嚣、静尘安心之意。",
    story: "极简生活者的首选。",
    effects: ["隔绝喧嚣", "静尘安心"],
    suitable: "都市通勤、静心独处"
  },
  yingmo: {
    fullDescription: "融樱花柔润、墨色沉韵、银饰光华于一体。",
    story: "春日里最浪漫的陪伴。",
    effects: ["浪漫气息", "春日氛围"],
    suitable: "春季踏青、文艺活动"
  },
  yingxiang: {
    fullDescription: "以樱花清甜香韵为引，取如云栖居、自在闲适之境。",
    story: "居家时光的最佳伴侣。",
    effects: ["放松身心", "自在闲适"],
    suitable: "居家休闲、周末休憩"
  },
  zhumo: {
    fullDescription: "以朱红与墨色撞色为形，凝合香之醇厚绵长。",
    story: "个性与品味的完美诠释。",
    effects: ["彰显个性", "独特品味"],
    suitable: "时尚穿搭、艺术展览"
  }
};

interface ProductModalProps {
  product: typeof incenseBeadProducts[0] | null;
  isOpen: boolean;
  onClose: () => void;
}

function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  if (!product) return null;
  
  const detail = productDetails[product.id];
  const wearingImage = product.image.replace('1.jpg', '2.jpg');
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 md:inset-10 lg:inset-16 bg-[#0D2818] rounded-2xl z-50 overflow-hidden border border-[#C9A227]/30"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-[#1a3d2e] text-[#C9A227] hover:bg-[#C9A227] hover:text-[#0D2818] transition-colors"
            >
              <X size={20} />
            </button>
            
            {/* Content */}
            <div className="h-full overflow-y-auto">
              <div className="p-6 md:p-10">
                {/* Header */}
                <div className="mb-8">
                  <span className={`
                    inline-block px-3 py-1 text-xs rounded-full mb-4
                    ${product.category === 'zen' ? 'bg-[#2c3e50] text-[#F5F5DC]' : ''}
                    ${product.category === 'elegant' ? 'bg-[#8b7355] text-[#F5F5DC]' : ''}
                    ${product.category === 'minimal' ? 'bg-[#C9A227] text-[#0D2818]' : ''}
                  `}>
                    {product.category === 'zen' && '禅意'}
                    {product.category === 'elegant' && '雅致'}
                    {product.category === 'minimal' && '极简'}
                  </span>
                  <h2 className="font-display text-3xl md:text-4xl text-[#F5F5DC] mb-2">
                    {product.name}
                  </h2>
                  <p className="text-[#8FBC8F] text-lg">
                    {detail?.fullDescription}
                  </p>
                </div>
                
                {/* Images Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {/* Main Product Image */}
                  <div>
                    <h3 className="text-[#C9A227] text-sm tracking-wider uppercase mb-3">
                      产品展示
                    </h3>
                    <div className="aspect-square rounded-xl overflow-hidden bg-[#1a3d2e]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  
                  {/* Wearing Effect Image */}
                  <div>
                    <h3 className="text-[#C9A227] text-sm tracking-wider uppercase mb-3">
                      佩戴效果
                    </h3>
                    <div className="aspect-square rounded-xl overflow-hidden bg-[#1a3d2e]">
                      <img
                        src={wearingImage}
                        alt={`${product.name}佩戴效果`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = product.image;
                        }}
                      />
                    </div>
                  </div>
                </div>
                
                {/* Details */}
                {detail && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Story */}
                    <div className="p-5 bg-[#1a3d2e]/50 rounded-lg border border-[#C9A227]/20">
                      <h3 className="text-[#C9A227] text-sm tracking-wider uppercase mb-3">
                        香珠故事
                      </h3>
                      <p className="text-[#F5F5DC]/80 text-sm leading-relaxed">
                        {detail.story}
                      </p>
                    </div>
                    
                    {/* Effects */}
                    <div className="p-5 bg-[#1a3d2e]/50 rounded-lg border border-[#C9A227]/20">
                      <h3 className="text-[#C9A227] text-sm tracking-wider uppercase mb-3">
                        功效特点
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {detail.effects.map((effect, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-[#C9A227]/10 text-[#C9A227] text-sm rounded-full"
                          >
                            {effect}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Suitable */}
                    <div className="p-5 bg-[#1a3d2e]/50 rounded-lg border border-[#C9A227]/20">
                      <h3 className="text-[#C9A227] text-sm tracking-wider uppercase mb-3">
                        适用场景
                      </h3>
                      <p className="text-[#F5F5DC]/70 text-sm">
                        {detail.suitable}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function GallerySection() {
  const [selectedProduct, setSelectedProduct] = useState<typeof incenseBeadProducts[0] | null>(null);

  if (incenseBeadProducts.length === 0) {
    return null;
  }

  return (
    <section id="gallery" className="relative w-full bg-[#0D2818] py-24 lg:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, #d4af37 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="inline-block text-[#d4af37] text-sm tracking-[0.2em] uppercase mb-4">
              臻品展示
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#f5f5f0] mb-4">
              合香珠系列
              <span className="text-[#d4af37]">臻品典藏</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-[#f5f5f0]/70 text-lg max-w-2xl mx-auto">
              十六款匠心合香珠，每一款都承载着东方香道的深邃意境与匠心传承
            </p>
          </ScrollReveal>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {incenseBeadProducts.map((product, index) => (
            <ScrollReveal key={product.id} delay={index * 0.05}>
              <motion.div
                className="group relative bg-[#1a3d2e]/50 rounded-xl overflow-hidden border border-[#d4af37]/10 hover:border-[#d4af37]/50 transition-all duration-500 cursor-pointer"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProduct(product)}
              >
                {/* Product Image */}
                <div className="relative aspect-square overflow-hidden">
                  <motion.img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2818] via-transparent to-transparent opacity-70" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className={`
                      px-3 py-1 text-xs rounded-full backdrop-blur-sm
                      ${product.category === 'zen' ? 'bg-[#2c3e50]/80 text-[#f5f5f0]' : ''}
                      ${product.category === 'elegant' ? 'bg-[#8b7355]/80 text-[#f5f5f0]' : ''}
                      ${product.category === 'minimal' ? 'bg-[#d4af37]/80 text-[#0D2818]' : ''}
                    `}>
                      {product.category === 'zen' && '禅意'}
                      {product.category === 'elegant' && '雅致'}
                      {product.category === 'minimal' && '极简'}
                    </span>
                  </div>
                  
                  {/* View Detail Hint - Bottom */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center justify-between">
                      <span className="text-[#C9A227] text-sm font-medium">查看详情</span>
                      <ArrowRight className="w-4 h-4 text-[#C9A227]" />
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-5">
                  <h3 className="font-display text-xl text-[#f5f5f0] mb-2 group-hover:text-[#d4af37] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-[#f5f5f0]/60 text-sm line-clamp-2">
                    {product.description}
                  </p>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 rounded-xl border-2 border-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Product Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
