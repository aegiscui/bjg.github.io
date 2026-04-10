import { motion } from 'framer-motion';
import { ScrollReveal } from '../components/custom/ScrollReveal';

// 神兽香丹数据
const sacredBeads = [
  {
    id: 'cangling',
    name: '苍灵丹',
    element: '木',
    elementColor: '#4a7c59',
    beast: '东方青龙',
    image: 'images/苍灵丹实图.jpg',
    description: '疏肝解郁，适配春季养肝',
    suitable: '属虎、属兔、属龙者尤佳'
  },
  {
    id: 'liyao',
    name: '礼曜丹',
    element: '火',
    elementColor: '#c94c4c',
    beast: '南方朱雀',
    image: 'images/礼耀丹实图.jpg',
    description: '开窍醒神，契合夏季养心',
    suitable: '属蛇、属马、属羊者尤佳'
  },
  {
    id: 'kunhou',
    name: '坤厚丹',
    element: '土',
    elementColor: '#8b7355',
    beast: '中央麒麟',
    image: 'images/坤厚丹实图.jpg',
    description: '温中散寒，四季固本培元',
    suitable: '属龙、属羊、属狗、属牛者尤佳'
  },
  {
    id: 'sushang',
    name: '素商丹',
    element: '金',
    elementColor: '#c9c9c9',
    beast: '西方白虎',
    image: 'images/素尚丹实图.jpg',
    description: '滋阴润燥，贴合秋季养生',
    suitable: '属猴、属鸡、属狗者尤佳'
  },
  {
    id: 'ningmo',
    name: '凝墨丹',
    element: '水',
    elementColor: '#2c3e50',
    beast: '北方玄武',
    image: 'images/凝墨丹实图.jpg',
    description: '补肾纳气，适配冬季藏精',
    suitable: '属猪、属鼠、属牛者尤佳'
  }
];

export function BeadShowcaseSection() {
  return (
    <section className="relative w-full bg-[#0D2818] py-20 lg:py-28">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#05140A] via-[#0D2818] to-[#0a1f12]" />
      
      {/* Subtle Pattern */}
      <div className="absolute inset-0 opacity-3">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #C9A227 0.5px, transparent 0)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <ScrollReveal>
            <span className="inline-block text-[#C9A227] text-sm tracking-[0.3em] uppercase mb-4">
              东方神兽
            </span>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-[#F5F5DC] mb-4">
              五行香丹
              <span className="text-[#C9A227]">守护系列</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <p className="text-[#8FBC8F] text-lg max-w-2xl mx-auto">
              循五行相生之理，以五色合香对应金木水火土，承载调和运势、养生护身之愿
            </p>
          </ScrollReveal>
        </div>

        {/* Beads Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8">
          {sacredBeads.map((bead, index) => (
            <ScrollReveal key={bead.id} delay={index * 0.1}>
              <motion.div
                className="group relative"
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {/* Card */}
                <div className="relative bg-[#1a3d2e]/40 rounded-2xl overflow-hidden border border-[#C9A227]/10 hover:border-[#C9A227]/40 transition-all duration-500">
                  {/* Image Container */}
                  <div className="relative aspect-square overflow-hidden flex items-center justify-center bg-[#0a1f12]">
                    <motion.img
                      src={bead.image}
                      alt={bead.name}
                      className="w-full h-full object-contain p-4"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D2818] via-transparent to-transparent opacity-80" />
                    

                  </div>

                  {/* Content */}
                  <div className="p-4 text-center">
                    {/* Beast Icon */}
                    <div className="mb-2">
                      <span className="text-[#C9A227] text-xs tracking-wider">
                        {bead.beast}
                      </span>
                    </div>
                    
                    {/* Name */}
                    <h3 className="font-display text-xl text-[#F5F5DC] mb-2 group-hover:text-[#C9A227] transition-colors">
                      {bead.name}
                    </h3>
                    
                    {/* Description */}
                    <p className="text-[#8FBC8F] text-sm mb-2">
                      {bead.description}
                    </p>
                    
                    {/* Suitable */}
                    <p className="text-[#F5F5DC]/50 text-xs">
                      {bead.suitable}
                    </p>
                  </div>
                </div>

                {/* Decorative Element */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-transparent via-[#C9A227]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom Decoration */}
        <ScrollReveal delay={0.5}>
          <div className="mt-16 flex items-center justify-center gap-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#C9A227]/50" />
            <div className="w-2 h-2 rounded-full bg-[#C9A227]/50" />
            <div className="w-24 h-px bg-[#C9A227]/30" />
            <div className="w-2 h-2 rounded-full bg-[#C9A227]/50" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#C9A227]/50" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
