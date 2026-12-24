// ====== პარამეტრები ======
const CONFIG = {
  name: "თამარაა",      // <- ჩაწერე მისი სახელი
  year: 2026,
  firstDay: 1,                  // კალენდარი 1 დეკემბრიდან
  lastDay: 31,                  // 31 დეკემბრამდე (შეუვსებელი დღეები "მალე" ჩანს)
  // true = თუ დღე გამოტოვა, შეეძლება მოგვიანებით გახსნას. false = მხოლოდ დღევანდელს ხსნის.
  allowMissed: false,
  signature: "მე როო ძალიან მიყვარხარ??"  // <- ხელმოწერა
};

// ====== საჩუქრები ======
// ქარდი:        { emoji, title, text }
// ცალკე გვერდი: { emoji, title, page: "ფაილი.html" }  (იხსნება ცალკე გვერდზე)
const GIFTS = {
  5:  { emoji: "🎁", title: "პირველი საჩუქარი",
        text: "დაწყება გავმაზეე მაგრამ აწი\n\nყოველ დღე ერთი პატარა საჩუქარია." },

  6:  { emoji: "💐", title: "პაწაწოო თაიგული", page: "bouquet.html" },

  7:  { emoji: "💌", title: "3 მიზეზი, რატომ მიყვარხარ",
        text: "1. იმიტოო როოოო ასეთიიიი კარგიიი ხარ (ჯოკრის გარდა).\n2. იმიტომ, რომ მიძლებბ გოოოგო.\n3. იმიტომ,რომ ყველაზე სუფთა ღიმილი გაქვს )))." },

  8:  { emoji: "🏰", title: "Disney", page: "disney.html" },

  9:  { emoji: "✨", title: "2026 ჩვენი წელიაა...",
        text: "ეს წელი ყოველთვის დაგვამასხოვრდება რადგამ იმ ღმერთისგან მივიწყებულ გარაჟში შენაირრრ თხასს გადავაყერა.\n\n(და ახლა მის გარეშე ცხოვრება აღარ წარმომიდგენიაა)" },
  10: { emoji: "🕺", title: "King of Pop", page: "mj.html" },

  11: { emoji: "🧞", title: "A Whole New World", page: "aladdin.html" },

  12: { emoji: "🚂", title: "ევროტური", page: "eurotour.html" },

  13: { emoji: "⛸️", title: "სრიალი", page: "skating.html" },

  14: { emoji: "📞", title: "Better Call Saul", page: "saul.html" },

  15: { emoji: "🏛️", title: "Roma", page: "rome.html" },

  16: { emoji: "🎆", title: "ახალი წელი", page: "newyear.html" },

  17: { emoji: "🐴", title: "ტროა", page: "troy.html" },

  18: { emoji: "💌", title: "წერილი", page: "letter.html" },

  19: { emoji: "🌸", title: "ჩვენი ბაღი", page: "garden.html" },

  20: { emoji: "🫙", title: "სურვილების ქილა", page: "wishes.html" },

  21: { emoji: "🎄", title: "ჩვენი ნაძვის ხე", page: "tree.html" },

  22: { emoji: "📖", title: "ჩვენი ზღაპარი", page: "storybook.html" },

  // დროებით გამორთული: 23: { emoji: "📸", title: "ჩვენი მოგონებები", page: "polaroids.html" },
  23: { emoji: "🖤", title: "ASCII პორტრეტი", page: "ascii.html" },

  24: { emoji: "☕", title: "შენი საჩუქარი", page: "kettles.html" },

  25: { emoji: "🍇", title: "რთველი", page: "rtveli.html" },

  26: { emoji: "🖤", title: "ჩვენ ორნი", page: "ascii2.html" },

  27: { emoji: "🎁", title: "საჩუქრების დღე",
        text: "დღეს საჩუქრებიიი თამარა 🎁" },

  28: { emoji: "🎄", title: "ASCII ნაძვის ხე", page: "xmastree.html" },

  29: { emoji: "🌌", title: "ვარსკვლავიანი ღამე", page: "starry.html" },

  30: { emoji: "💋", title: "კოცნა", page: "liebespaar/index.html" },

  31: { emoji: "💌", title: "ბოლო წერილი", page: "letter31.html" }

};
