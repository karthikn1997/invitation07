import React, { useState, useEffect } from 'react';
import { KolamDivider } from './KolamDivider';
import { Heart, Send, Sparkles, MessageCircle, UserCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Blessing {
  id: string;
  name: string;
  place: string;
  message: string;
  attendance: string;
  date: string;
}

export const BlessingWall: React.FC = () => {
  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [message, setMessage] = useState('');
  const [attendance, setAttendance] = useState('கண்டிப்பாக வருகிறோம் (Attending)');
  const [blessings, setBlessings] = useState<Blessing[]>(() => {
    const saved = localStorage.getItem('wedding_blessings_mani');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return [
      {
        id: '1',
        name: 'சுந்தரம் & குடும்பத்தினர்',
        place: 'திண்டுக்கல்',
        message: 'மணமக்கள் மணிகண்டன் மற்றும் தர்ஷனா இருவரும் இல்லற வாழ்வில் பதினாறும் பெற்று பெருவாழ்வு வாழ மனமார வாழ்த்துகிறோம்! பல்லாண்டு வாழ்க! 🌸🪔',
        attendance: 'கண்டிப்பாக வருகிறோம் (Attending)',
        date: 'நேற்று',
      },
      {
        id: '2',
        name: 'கார்த்திக் & நண்பர்கள் குழு',
        place: 'சென்னை',
        message: 'Heartiest congratulations to our dearest friend Manikandan & Dharsana! Wishing you a lifetime of endless joy, laughter and togetherness! 💖✨',
        attendance: 'கண்டிப்பாக வருகிறோம் (Attending)',
        date: 'இன்று',
      },
      {
        id: '3',
        name: 'ஆறுமுகம் & ஆனந்தலெட்சுமி குடும்பத்தினர்',
        place: 'திண்டுக்கல்',
        message: 'எங்கள் அன்பு இல்ல திருமண வரவேற்பு விழாவில் சுற்றமும் நட்பும் சூழ வருகை தரும் உங்கள் அனைவருக்கும் மனமார்ந்த நன்றிகள்! 💐🙏',
        attendance: 'குடும்பத்துடன் வரவேற்பில் (Host)',
        date: 'இன்று',
      },
    ];
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    localStorage.setItem('wedding_blessings_mani', JSON.stringify(blessings));
  }, [blessings]);

  const presetWishes = [
    'பல்லாண்டு வாழ்க! 🌸',
    'மணிகண்டன் & தர்ஷனா தம்பதியருக்கு வாழ்த்துக்கள்! 💐',
    'Happy Married Life! 💖',
    'மங்களம் உண்டாகட்டும்! 🪔',
    'அன்பும் அமைதியும் நிறைக! ✨',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    // Fire celebratory confetti shower!
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.7 },
      colors: ['#D4AF37', '#991B1B', '#F59E0B', '#10B981', '#EC4899'],
    });

    const newBlessing: Blessing = {
      id: Date.now().toString(),
      name: name.trim(),
      place: place.trim() || 'நண்பர் / உறவினர்',
      message: message.trim(),
      attendance,
      date: 'இப்போது',
    };

    setBlessings([newBlessing, ...blessings]);
    setName('');
    setPlace('');
    setMessage('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section className="max-w-5xl mx-auto px-4 py-8">
      <KolamDivider
        label="வாழ்த்து மடல் & வருகை உறுதி (RSVP)"
        subLabel="Send Your Warm Wishes to Manikandan & Dharsana"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* RSVP & Blessing Form */}
        <div className="lg:col-span-5 bg-[#FFFDF7] rounded-3xl p-6 sm:p-8 border-2 border-[#D4AF37] shadow-[0_10px_35px_rgba(212,175,55,0.2)]">
          <div className="flex items-center gap-2 mb-4 text-[#800020]">
            <Sparkles className="w-5 h-5 text-amber-600" />
            <h3 className="text-xl font-serif font-bold">உங்கள் ஆசீர்வாதம் / Blessings</h3>
          </div>
          <p className="text-xs text-stone-600 font-tamil mb-5">
            மணமக்கள் மணிகண்டன் & தர்ஷனாவை வாழ்த்தி, உங்கள் வருகையை உறுதிசெய்து அன்பை பகிருங்கள்.
          </p>

          {submitted && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-800 text-xs font-tamil flex items-center gap-2 animate-bounce">
              <UserCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>மிக்க நன்றி! உங்கள் வாழ்த்துக்கள் பதிவு செய்யப்பட்டுவிட்டது! 💐</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-tamil font-semibold text-stone-700 mb-1">
                உங்கள் பெயர் / Your Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="எ.கா: சுப்பிரமணியன் / Subramanian"
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#800020] focus:ring-1 focus:ring-[#800020] outline-none text-sm bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-tamil font-semibold text-stone-700 mb-1">
                ஊர் / City or Relationship
              </label>
              <input
                type="text"
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                placeholder="எ.கா: திண்டுக்கல் / Dindigul"
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#800020] focus:ring-1 focus:ring-[#800020] outline-none text-sm bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-tamil font-semibold text-stone-700 mb-1">
                வருகை உறுதி / Attendance
              </label>
              <select
                value={attendance}
                onChange={(e) => setAttendance(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#800020] outline-none text-sm bg-white"
              >
                <option value="கண்டிப்பாக வருகிறோம் (Attending)">கண்டிப்பாக வருகிறோம் (Attending)</option>
                <option value="முயற்சி செய்கிறோம் (Tentative)">முயற்சி செய்கிறோம் (Tentative)</option>
                <option value="நேரில் வர இயலவில்லை, ஆசிகள் மட்டும் (Sending Wishes)">நேரில் வர இயலவில்லை, ஆசிகள் மட்டும்</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-tamil font-semibold text-stone-700 mb-1">
                விரைவு வாழ்த்துக்கள் (Quick Wishes)
              </label>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {presetWishes.map((preset, idx) => (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => setMessage((prev) => (prev ? `${prev} ${preset}` : preset))}
                    className="text-[11px] px-2.5 py-1 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-300 text-[#800020] font-tamil transition-colors cursor-pointer"
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="மணமக்களுக்கு உங்கள் மனமார்ந்த நல்வாழ்த்துக்கள் / Warm wishes for the couple..."
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 focus:border-[#800020] focus:ring-1 focus:ring-[#800020] outline-none text-sm bg-white resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#800020] to-[#5A0216] text-[#FEF08A] hover:text-white font-serif font-bold text-sm shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer border border-[#D4AF37]"
            >
              <Send className="w-4 h-4 text-amber-300" />
              <span>வாழ்த்துக்களை அனுப்பவும் (Send Wishes)</span>
            </button>
          </form>
        </div>

        {/* Live Blessings Wall Display */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between px-2">
            <h4 className="text-lg font-serif font-bold text-[#800020] flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-[#B89025]" />
              <span>வாழ்த்தரங்கம் / Wishes Wall ({blessings.length})</span>
            </h4>
            <span className="text-xs font-tamil text-stone-500">அனைத்து நல்வாழ்த்துக்களும்</span>
          </div>

          <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
            {blessings.map((b) => (
              <div
                key={b.id}
                className="bg-[#FFFDF7] p-4 sm:p-5 rounded-2xl border border-amber-200/90 shadow-sm hover:border-[#D4AF37] transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-amber-100 border border-amber-300 flex items-center justify-center text-xs font-bold text-[#800020]">
                      {b.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-serif font-bold text-[#800020]">{b.name}</p>
                      <p className="text-[11px] text-stone-500 font-tamil">{b.place} • {b.date}</p>
                    </div>
                  </div>
                  <Heart className="w-4 h-4 text-red-500 fill-red-500 shrink-0" />
                </div>

                <p className="text-xs sm:text-sm font-tamil text-stone-700 mt-3 leading-relaxed">
                  "{b.message}"
                </p>

                <div className="mt-3 pt-2 border-t border-amber-100 flex items-center justify-between text-[11px] text-amber-800 font-tamil">
                  <span className="bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                    {b.attendance}
                  </span>
                  <span className="text-stone-400">❖ உ ❖</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
