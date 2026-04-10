import { motion } from 'framer-motion';
import { ScrollReveal } from '../components/custom/ScrollReveal';
import { incenseBeadProducts } from '../config';

// 香珠详细数据
const beadDetails: Record<string, {
  fullDescription: string;
  ingredients: string[];
  effects: string[];
  suitable: string;
  story: string;
}> = {
  baili: {
    fullDescription: "取佛教百八念珠之仪，以沉韵合香承载断除百八烦恼的禅意，为礼佛修心、静虑安神之佩，适配日常持念与禅修场景。",
    ingredients: ["沉香", "檀香", "乳香", "红玛瑙"],
    effects: ["静虑安神", "断除烦恼", "礼佛修心"],
    suitable: "禅修、持念、日常佩戴",
    story: "百八念珠源于佛教传统，108颗珠子代表断除108种烦恼。每一颗合香珠都承载着禅意，帮助佩戴者在持念中达到内心的宁静。"
  },
  chiyin: {
    fullDescription: "承苏轼人间有味是清欢之境，暖朱香珠缀以银饰，融烟火气与禅意于一体，适配日常通勤与雅集品茗场景。",
    ingredients: ["沉香", "檀香", "乳香", "银饰"],
    effects: ["清心安神", "雅致生活", "品味提升"],
    suitable: "日常通勤、雅集品茗",
    story: "取自苏轼名句人间有味是清欢，以暖朱色调香珠搭配精致银饰，在烟火气中品味生活的清欢。"
  },
  diming: {
    fullDescription: "以浓墨般沉厚香韵为骨，藏尊贵沉稳之气度，为彰显身份、镇宅护身之佩，适配商务社交与收藏传承场景。",
    ingredients: ["沉香", "檀香", "龙涎香", "麝香"],
    effects: ["镇宅护身", "彰显身份", "沉稳气场"],
    suitable: "商务社交、收藏传承",
    story: "帝墨凝珠以浓墨般的沉厚香韵为骨，承载着尊贵与沉稳，是身份与品位的象征。"
  },
  haiyun: {
    fullDescription: "取碧海清灵之意，清透蓝调珠体配开阔香韵，为舒缓情绪、净化气场之佩，适配海边度假与冥想放松场景。",
    ingredients: ["沉香", "檀香", "龙脑", "海金沙"],
    effects: ["舒缓情绪", "净化气场", "开阔心境"],
    suitable: "海边度假、冥想放松",
    story: "海韵香尘取碧海清灵之意，清透的蓝调珠体仿佛将大海的广阔与宁静凝聚其中。"
  },
  kunhouz: {
    fullDescription: "承坤厚载物的大地力量，承载镇宅安身之愿，为守护家宅、稳固根基之佩，适配新居入住与乔迁贺礼场景。",
    ingredients: ["茴香", "丁香", "零陵香", "檀香", "甘松", "龙脑"],
    effects: ["镇宅安身", "稳固根基", "守护家宅"],
    suitable: "新居入住、乔迁贺礼",
    story: "坤厚镇邪承坤厚载物的大地力量，承载着镇宅安身的深厚愿望，是守护家宅的吉祥之物。"
  },
  meixiang: {
    fullDescription: "以清甜莓果为香韵基底，藏女性温婉滋养之态，为养颜润肤、调节情绪之佩，适配闺蜜赠礼与日常穿搭场景。",
    ingredients: ["沉香", "檀香", "玫瑰", "莓果精油"],
    effects: ["养颜润肤", "调节情绪", "温婉气质"],
    suitable: "闺蜜赠礼、日常穿搭",
    story: "莓香蕴坤以清甜莓果为香韵基底，藏女性温婉滋养之态，是优雅女性的贴心之选。"
  },
  moyun: {
    fullDescription: "以墨色沉韵为韵，藏温柔守护之意，为陪伴成长、见证时光之佩，适配亲子佩戴与纪念日赠礼场景。",
    ingredients: ["沉香", "檀香", "龙涎香"],
    effects: ["温柔守护", "陪伴成长", "见证时光"],
    suitable: "亲子佩戴、纪念日赠礼",
    story: "墨韵守护以墨色沉韵为韵，藏温柔守护之意，是陪伴成长、见证时光的美好信物。"
  },
  mozhu: {
    fullDescription: "取墨色天地与朱红暖意相融之态，香韵清和温润，为平衡身心、调和气场之佩，适配日常养生与节气转换场景。",
    ingredients: ["沉香", "檀香", "朱砂", "龙脑"],
    effects: ["平衡身心", "调和气场", "清和温润"],
    suitable: "日常养生、节气转换",
    story: "墨朱清和取墨色天地与朱红暖意相融之态，香韵清和温润，是平衡身心的佳品。"
  },
  wuxing: {
    fullDescription: "循传统五行相生之理，以五色合香对应金木水火土，承载调和运势、养生护身之愿，适配日常佩戴与节气养生场景。",
    ingredients: ["苍灵丹", "礼曜丹", "坤厚丹", "素商丹", "凝墨丹"],
    effects: ["调和运势", "养生护身", "五行平衡"],
    suitable: "日常佩戴、节气养生",
    story: "五行开运循传统五行相生之理，以五色合香对应金木水火土，承载着调和运势、养生护身的美好愿望。"
  },
  xiangyin: {
    fullDescription: "以合香配银饰为形，取观照内心、自省澄明之禅意，为静心冥想、自我觉察之佩，适配瑜伽修行与心灵成长场景。",
    ingredients: ["沉香", "檀香", "乳香", "银饰"],
    effects: ["观照内心", "自省澄明", "静心冥想"],
    suitable: "瑜伽修行、心灵成长",
    story: "香银观心以合香配银饰为形，取观照内心、自省澄明之禅意，是静心修行的良伴。"
  },
  xiangyun: {
    fullDescription: "以香韵如云、萦绕不散为喻，藏坚守本心之境，为坚定信念、守护初心之佩，适配人生重要时刻与仪式场景。",
    ingredients: ["沉香", "檀香", "龙涎香", "麝香"],
    effects: ["坚守本心", "坚定信念", "守护初心"],
    suitable: "人生重要时刻、仪式场景",
    story: "香云守心以香韵如云、萦绕不散为喻，藏坚守本心之境，是坚定信念的象征。"
  },
  xingmo: {
    fullDescription: "以星点墨色为饰，取相濡以沫、心意相通之美意，为情侣对佩、见证爱情之礼，适配情人节与结婚纪念日场景。",
    ingredients: ["沉香", "檀香", "龙涎香", "星砂"],
    effects: ["心意相通", "相濡以沫", "见证爱情"],
    suitable: "情人节、结婚纪念日",
    story: "星墨相濡以星点墨色为饰，取相濡以沫、心意相通之美意，是情侣间最真挚的见证。"
  },
  yixian: {
    fullDescription: "以一线穿珠为极简形制，取隔绝喧嚣、静尘安心之意，为极简生活、回归本真之佩，适配都市通勤与静心独处场景。",
    ingredients: ["沉香", "檀香"],
    effects: ["隔绝喧嚣", "静尘安心", "回归本真"],
    suitable: "都市通勤、静心独处",
    story: "一线静尘以一线穿珠为极简形制，取隔绝喧嚣、静尘安心之意，是极简生活者的首选。"
  },
  yingmo: {
    fullDescription: "融樱花柔润、墨色沉韵、银饰光华于一体，为春日赏樱、浪漫约会之佩，适配春季踏青与文艺活动场景。",
    ingredients: ["沉香", "檀香", "樱花精油", "银饰"],
    effects: ["浪漫气息", "春日氛围", "文艺气质"],
    suitable: "春季踏青、文艺活动",
    story: "樱墨银华融樱花柔润、墨色沉韵、银饰光华于一体，是春日里最浪漫的陪伴。"
  },
  yingxiang: {
    fullDescription: "以樱花清甜香韵为引，取如云栖居、自在闲适之境，为居家休闲、放松身心之佩，适配宅家时光与周末休憩场景。",
    ingredients: ["沉香", "檀香", "樱花精油"],
    effects: ["放松身心", "自在闲适", "居家舒适"],
    suitable: "居家休闲、周末休憩",
    story: "樱香云栖以樱花清甜香韵为引，取如云栖居、自在闲适之境，是居家时光的最佳伴侣。"
  },
  zhumo: {
    fullDescription: "以朱红与墨色撞色为形，凝合香之醇厚绵长，为彰显个性、独特品味之佩，适配时尚穿搭与艺术展览场景。",
    ingredients: ["沉香", "檀香", "朱砂", "龙涎香"],
    effects: ["彰显个性", "独特品味", "醇厚绵长"],
    suitable: "时尚穿搭、艺术展览",
    story: "朱墨凝香以朱红与墨色撞色为形，凝合香之醇厚绵长，是个性与品味的完美诠释。"
  }
};

export function BeadDetailSection() {
  return (
    <section id="beads" className="relative w-full bg-[#0D2818] py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-[#05140A] via-[#0D2818] to-[#0a1f12]" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <ScrollReveal>
            <span className="inline-block text-[#C9A227] text-sm tracking-[0.2em] uppercase mb-4">
              香珠详解
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#F5F5DC] mb-4">
              东方合香珠
              <span className="text-[#C9A227]">匠心传承</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-[#8FBC8F] text-lg max-w-2xl mx-auto">
              每一颗合香珠都承载着东方香道的深邃意境，融合古法配方与现代工艺
            </p>
          </ScrollReveal>
        </div>

        <div className="space-y-32">
          {incenseBeadProducts.map((product, index) => {
            const detail = beadDetails[product.id];
            if (!detail) return null;

            const isReversed = index % 2 === 1;

            return (
              <ScrollReveal key={product.id} delay={0.1}>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
                  <div className={`relative ${isReversed ? 'lg:order-2' : ''}`}>
                    <motion.div
                      className="relative aspect-square max-w-lg mx-auto"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="absolute inset-0 bg-[#C9A227]/10 blur-3xl rounded-full scale-90" />

                      <img
                        src={product.image}
                        alt={product.name}
                        className="relative w-full h-full object-cover rounded-xl shadow-2xl"
                      />

                      <div className="absolute top-4 left-4">
                        <span className={`
                          px-4 py-2 text-sm rounded-full backdrop-blur-sm
                          ${product.category === 'zen' ? 'bg-[#2c3e50]/90 text-[#F5F5DC]' : ''}
                          ${product.category === 'elegant' ? 'bg-[#8b7355]/90 text-[#F5F5DC]' : ''}
                          ${product.category === 'minimal' ? 'bg-[#C9A227]/90 text-[#0D2818]' : ''}
                        `}>
                          {product.category === 'zen' && '禅意'}
                          {product.category === 'elegant' && '雅致'}
                          {product.category === 'minimal' && '极简'}
                        </span>
                      </div>
                    </motion.div>
                  </div>

                  <div className={`${isReversed ? 'lg:order-1' : ''}`}>
                    <h3 className="font-display text-3xl md:text-4xl text-[#F5F5DC] mb-4">
                      {product.name}
                    </h3>

                    <p className="text-[#8FBC8F] text-lg mb-8 leading-relaxed">
                      {detail.fullDescription}
                    </p>

                    <div className="mb-8 p-6 bg-[#1a3d2e]/50 rounded-lg border border-[#C9A227]/20">
                      <h4 className="text-[#C9A227] text-sm tracking-wider uppercase mb-3">
                        香珠故事
                      </h4>
                      <p className="text-[#F5F5DC]/80 text-sm leading-relaxed">
                        {detail.story}
                      </p>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-[#C9A227] text-sm tracking-wider uppercase mb-3">
                        核心配方
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {detail.ingredients.map((ing, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-[#1a3d2e] text-[#8FBC8F] text-sm rounded-full border border-[#C9A227]/20"
                          >
                            {ing}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="text-[#C9A227] text-sm tracking-wider uppercase mb-3">
                        功效特点
                      </h4>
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

                    <div>
                      <h4 className="text-[#C9A227] text-sm tracking-wider uppercase mb-3">
                        适用场景
                      </h4>
                      <p className="text-[#F5F5DC]/70 text-sm">
                        {detail.suitable}
                      </p>
                    </div>
                  </div>
                </div>

                {index < incenseBeadProducts.length - 1 && (
                  <div className="mt-32 flex items-center justify-center">
                    <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#C9A227]/30 to-transparent" />
                  </div>
                )}
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
