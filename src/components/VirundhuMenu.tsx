import React, { useState } from 'react';
import { KolamDivider } from './KolamDivider';
import { Sparkles, Utensils } from 'lucide-react';

interface MenuItem {
  id: string;
  nameTamil: string;
  nameEnglish: string;
  category: 'sweet' | 'main' | 'side' | 'dessert';
  icon: string;
  description: string;
}

export const VirundhuMenu: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const menuItems: MenuItem[] = [
    {
      id: 'mysorepak',
      nameTamil: 'நெய் மைசூர் பாக் & அல்வா',
      nameEnglish: 'Ghee Mysore Pak & Tirunelveli Halwa',
      category: 'sweet',
      icon: '🧈',
      description: 'நாவில் கரையும் தூய நெய் மணக்கும் பாரம்பரிய இனிப்பு',
    },
    {
      id: 'vadai',
      nameTamil: 'மொறு மொறு மெது வடை',
      nameEnglish: 'Crispy Medu Vadai & Paruppu Vadai',
      category: 'side',
      icon: '🥯',
      description: 'உளுந்து வடை தேங்காய் சட்னியுடன் சுடச்சுட',
    },
    {
      id: 'paruppu_ghee',
      nameTamil: 'சுடச்சுட சாதம் & பருப்பு நெய்',
      nameEnglish: 'Steamed Ponni Rice, Ghee & Paruppu',
      category: 'main',
      icon: '🍚',
      description: 'மணமணக்கும் பொன்னி சாதத்தில் கமகமக்கும் நெய் பருப்பு',
    },
    {
      id: 'sambar',
      nameTamil: 'கல்யாண சாம்பார்',
      nameEnglish: 'Traditional Kalyana Sambar',
      category: 'main',
      icon: '🍲',
      description: 'முருங்கைக்காய், சின்ன வெங்காயம் கலந்த பாரம்பரிய மணக்கும் சாம்பார்',
    },
    {
      id: 'avial',
      nameTamil: 'கேரளா அவியல் & கூட்டு',
      nameEnglish: 'Royal Avial & Vazhaipoo Koottu',
      category: 'side',
      icon: '🥗',
      description: 'நாட்டு காய்கறிகள், தேங்காய் எண்ணெய் மணக்கும் பாரம்பரிய அவியல்',
    },
    {
      id: 'poriyal',
      nameTamil: 'உருளைக்கிழங்கு ரோஸ்ட் & வாழைக்காய் வறுவல்',
      nameEnglish: 'Baby Potato Roast & Raw Banana Varuval',
      category: 'side',
      icon: '🥔',
      description: 'காரசாரமான மதுரை ஸ்பெஷல் மசாலா வறுவல்',
    },
    {
      id: 'rasam',
      nameTamil: 'பூண்டு மிளகு ரசம்',
      nameEnglish: 'Piping Hot Pepper Garlic Rasam',
      category: 'main',
      icon: '🥣',
      description: 'செரிமானத்திற்கு உகந்த பாரம்பரிய மிளகு சீரக ரசம்',
    },
    {
      id: 'appalam',
      nameTamil: 'தஞ்சாவூர் அப்பளம்',
      nameEnglish: 'Crisp Thanjavur Appalam',
      category: 'side',
      icon: '🍘',
      description: 'மொறு மொறு பெரிய கல்யாண அப்பளம்',
    },
    {
      id: 'payasam',
      nameTamil: 'இளநீர் பாயாசம் & சேமியா பாயாசம்',
      nameEnglish: 'Elaneer Payasam & Semiya Payasam',
      category: 'dessert',
      icon: '🥥',
      description: 'முந்திரி, திராட்சை, குங்குமப்பூ சேர்த்த அமிர்த பாயாசம்',
    },
    {
      id: 'curd',
      nameTamil: 'கெட்டித் தயிர் & மோர்',
      nameEnglish: 'Thick Country Curd & Spiced Buttermilk',
      category: 'main',
      icon: '🥛',
      description: 'தாளித்த இஞ்சி கொத்தமல்லி மோர்',
    },
    {
      id: 'paan',
      nameTamil: 'மங்கள வெற்றிலை பாக்கு & பழம்',
      nameEnglish: 'Vetrilai Paaku & Banana',
      category: 'dessert',
      icon: '🍃',
      description: 'மங்களகரமான செவ்வாழை & மணக்கும் தாம்பூலம்',
    },
  ];

  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <section className="max-w-5xl mx-auto px-4 py-8">
      <KolamDivider
        label="அறுசுவை கல்யாண விருந்து"
        subLabel="Authentic Traditional Tamil Banana Leaf Feast"
      />

      {/* Traditional Banana Leaf Intro Banner */}
      <div className="relative bg-gradient-to-r from-emerald-900 via-emerald-800 to-green-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-[#D4AF37] mb-8 overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-15 text-[140px] pointer-events-none">
          🍌
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-400/20 border border-amber-300/40 rounded-full text-xs font-tamil text-amber-200 mb-2">
            <Utensils className="w-3.5 h-3.5" />
            <span>வாழை இலை சாப்பாடு | Royal Feast</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-amber-300">
            சுவையான பாரம்பரிய உபசரிப்பு
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-emerald-100 font-tamil leading-relaxed">
            பாரம்பரிய முறைப்படி தலைவாழை இலையில், அறுசுவை பதார்த்தங்களுடன் உங்கள் வரவை எதிர்நோக்கி காத்திருக்கும் மணமணக்கும் விருந்து!
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mt-6 relative z-10">
          {[
            { id: 'all', label: 'அனைத்தும் (All)' },
            { id: 'sweet', label: 'இனிப்பு (Sweets)' },
            { id: 'main', label: 'சாதம் & குழம்பு (Mains)' },
            { id: 'side', label: 'வறுவல் & பொரியல் (Sides)' },
            { id: 'dessert', label: 'பாயாசம் & தாம்பூலம் (Desserts)' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-tamil transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-amber-400 text-stone-900 font-bold shadow-md scale-105'
                  : 'bg-emerald-950/60 hover:bg-emerald-950 text-emerald-200 border border-emerald-700/60'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-[#FFFDF7] rounded-2xl p-4 sm:p-5 border border-amber-200/80 hover:border-[#D4AF37] shadow-sm hover:shadow-md transition-all duration-300 flex items-start gap-3.5 group hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-100/80 border border-amber-300 flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform">
              {item.icon}
            </div>
            <div className="flex-1">
              <h4 className="text-base font-serif font-bold text-[#800020] group-hover:text-[#991B1B]">
                {item.nameTamil}
              </h4>
              <p className="text-xs font-serif text-[#B89025] font-semibold">
                {item.nameEnglish}
              </p>
              <p className="text-xs text-stone-600 font-tamil mt-1.5 leading-snug">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
