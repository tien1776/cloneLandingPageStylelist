/* Mycelia Lab — EN/VI language switch.
   English is the source text in the HTML; VI is the dictionary below.
   Static text is swapped in place (originals kept in memory), dynamic strings
   created by cart/checkout scripts go through window.t(). */
window.I18N = (() => {
  const KEY = "mycelia_lang";
  const VI = {
    /* nav / chrome */
    "Skip to content": "Tới nội dung",
    "Mycelia Lab home": "Trang chủ Mycelia Lab",
    "The science of home cultivation": "Khoa học trồng nấm tại nhà",
    "Grow Kits": "Bộ kit",
    "Learn": "Học",
    "Journal": "Nhật ký",
    "Subscription": "Đăng ký",
    "Our Science": "Khoa học",
    "Search": "Tìm kiếm",
    "Account": "Tài khoản",
    "Cart": "Giỏ hàng",
    "Checkout": "Thanh toán",
    "Shop the lab": "Mua tại lab",
    "Open menu": "Mở menu",
    "Close menu": "Đóng menu",
    "Switch language": "Đổi ngôn ngữ",

    /* hero */
    "Grow": "Trồng",
    "Extraordinary": "nấm",
    "Mushrooms": "phi thường",
    "at Home": "tại nhà",
    "Professional-grade grow kits, lab-cultured strains, and everything you need to explore the fascinating world of fungi.":
      "Bộ kit trồng chuẩn chuyên nghiệp, chủng nấm nuôi cấy trong lab, và mọi thứ bạn cần để khám phá thế giới kỳ diệu của nấm.",
    "Explore Grow Kits": "Khám phá bộ kit",
    "Watch the Process": "Xem quy trình",
    "2 min": "2 phút",
    "Purple oyster mushrooms growing under a glass cloche in moody laboratory light":
      "Nấm bào ngư tím mọc dưới chuông thuỷ tinh trong ánh sáng lab",
    "Oyster": "Bào ngư",
    "(Purple)": "(Tím)",
    "Oyster Purple strain details": "Thông số chủng Bào ngư Tím",
    "Growth Time": "Thời gian lớn",
    "10–14 Days": "10–14 ngày",
    "Yield": "Sản lượng",
    "Difficulty": "Độ khó",
    "Beginner": "Dễ",

    /* grow kits */
    "Complete, contamination-safe mushroom kits for curious beginners and serious growers.":
      "Bộ kit trồng nấm an toàn, chống nhiễm, cho người mới tò mò và người trồng nghiêm túc.",
    "Browse all grow kits": "Xem tất cả bộ kit",
    "Oyster mushroom grow kit": "Bộ kit trồng nấm bào ngư",
    "Fast · High Yield · Easy": "Nhanh · Năng suất cao · Dễ",
    "Add Oyster Kit to cart": "Thêm Bộ kit Bào ngư vào giỏ",
    "Lion's mane mushroom grow kit": "Bộ kit trồng nấm hầu thủ",
    "Brain Boosting · Gourmet": "Tốt cho não · Thượng hạng",
    "Add Lion's Mane Kit to cart": "Thêm Bộ kit Hầu thủ vào giỏ",
    "Reishi mushroom grow kit": "Bộ kit trồng nấm linh chi",
    "Wellness · Long-Lasting": "Sức khoẻ · Bền lâu",
    "Add Reishi Kit to cart": "Thêm Bộ kit Linh chi vào giỏ",
    "Golden enoki mushroom grow kit": "Bộ kit trồng nấm kim châm vàng",
    "Delicate · Flavorful": "Tinh tế · Đậm vị",
    "Add Golden Enoki Kit to cart": "Thêm Bộ kit Kim châm vào giỏ",

    /* lifecycle */
    "The fungal lifecycle": "Vòng đời của nấm",
    "From Spore to": "Từ bào tử đến",
    "Harvest": "Thu hoạch",
    "A fascinating transformation — watch living mycelium become delicious, functional mushrooms.":
      "Một biến đổi kỳ diệu — xem hệ sợi sống biến thành nấm ngon và bổ dưỡng.",
    "See Full Guide": "Xem hướng dẫn đầy đủ",
    "Inoculation": "Cấy giống",
    "Introduce clean, living mycelium.": "Đưa hệ sợi sống sạch vào.",
    "Colonization": "Lan sợi",
    "Mycelium spreads and builds a strong network.": "Hệ sợi lan ra, tạo mạng lưới vững chắc.",
    "Fruiting": "Ra quả thể",
    "Conditions trigger mushroom formation.": "Điều kiện kích thích nấm hình thành.",
    "Growth": "Phát triển",
    "Watch your mushrooms develop daily.": "Theo dõi nấm lớn lên mỗi ngày.",
    "Pick, enjoy, and grow again.": "Hái, thưởng thức và trồng tiếp.",

    /* journal */
    "The cultivation journal": "Nhật ký trồng nấm",
    "Real Grows.": "Lứa trồng thật.",
    "Real": "Kết quả",
    "Results.": "thật.",
    "Step-by-step grow logs, tips, and experiments from our community of home mycologists.":
      "Nhật ký trồng từng bước, mẹo và thử nghiệm từ cộng đồng người trồng nấm tại nhà.",
    "Explore Journal": "Khám phá nhật ký",
    "Day 3": "Ngày 3",
    "Day 7": "Ngày 7",
    "Day 12": "Ngày 12",
    "Fine white mycelium spreading across the substrate": "Hệ sợi trắng mịn lan trên cơ chất",
    "The First Signs of Life": "Dấu hiệu sống đầu tiên",
    "Small mushroom pins forming on the block": "Nấm con nhỏ hình thành trên bánh cơ chất",
    "Pins Are Forming!": "Nấm con đang hình thành!",
    "Reishi caps almost ready to harvest": "Mũ linh chi gần sẵn sàng thu hoạch",
    "Almost Harvest Time": "Sắp đến giờ thu hoạch",
    "A first flush of purple oyster mushrooms": "Lứa nấm bào ngư tím đầu tiên",
    "My First Flush (612 g)": "Lứa đầu của tôi (612 g)",

    /* club */
    "The Mycelia Club": "Câu lạc bộ Mycelia",
    "A Monthly Box for": "Hộp hàng tháng cho",
    "Curious Growers": "người trồng tò mò",
    "New strains, experimental kits, exclusive content, and member-only research drops — delivered to your door.":
      "Chủng mới, kit thử nghiệm, nội dung độc quyền và đợt nghiên cứu riêng cho hội viên — giao tận cửa.",
    "Exclusive Mushroom Strains": "Chủng nấm độc quyền",
    "Varieties you won't find anywhere else.": "Giống bạn không tìm thấy ở đâu khác.",
    "Limited-Edition Grow Kits": "Bộ kit giới hạn",
    "Small batches, numbered and seasonal.": "Lô nhỏ, đánh số và theo mùa.",
    "Research & Growing Guides": "Nghiên cứu & hướng dẫn trồng",
    "Lab notes written for home growers.": "Ghi chép lab viết cho người trồng tại nhà.",
    "Early Access to New Releases": "Sớm nhất cho sản phẩm mới",
    "First in line for every new strain.": "Đầu tiên cho mỗi chủng mới.",
    "Join the Mycelia Club": "Tham gia Câu lạc bộ Mycelia",
    "Close-up of white oyster mushroom mycelium spreading across dark substrate":
      "Cận cảnh hệ sợi bào ngư trắng lan trên cơ chất tối",
    "Monthly Drop · No. 01": "Đợt tháng · Số 01",
    "MONTHLY CULTURE DROP": "ĐỢT NUÔI CẤY HÀNG THÁNG",

    /* science */
    "Our science": "Khoa học",
    "Cultivated with": "Nuôi trồng với",
    "precision.": "độ chính xác.",
    "Every strain is isolated in our lab, tested for vigour, and paired with a substrate mix that gives home growers a clean, reliable flush — batch after batch.":
      "Mỗi chủng đều được phân lập trong lab, kiểm tra độ khoẻ và ghép cơ chất giúp người trồng tại nhà có lứa nấm sạch, ổn định — qua từng lô.",
    "98%": "98%",
    "Colonization success": "Tỷ lệ lan sợi thành công",
    "24": "24",
    "Lab-cultured strains": "Chủng nuôi cấy trong lab",
    "12k+": "12k+",
    "Home mycologists": "Người trồng nấm tại nhà",

    /* footer */
    "Mushrooms. Science. At home.": "Nấm. Khoa học. Tại nhà.",
    "Shop": "Cửa hàng",
    "Subscriptions": "Đăng ký định kỳ",
    "Accessories": "Phụ kiện",
    "Gift Cards": "Thẻ quà",
    "Grow Guides": "Hướng dẫn trồng",
    "The Science of Fungi": "Khoa học về nấm",
    "Troubleshooting": "Xử lý sự cố",
    "Company": "Công ty",
    "Our Story": "Câu chuyện",
    "Sustainability": "Bền vững",
    "Lab & Research": "Lab & nghiên cứu",
    "Contact": "Liên hệ",
    "Get Lab Updates": "Nhận tin từ lab",
    "New strains, grow tips, and exclusive offers.": "Chủng mới, mẹo trồng và ưu đãi độc quyền.",
    "Email address": "Địa chỉ email",
    "Enter your email": "Nhập email của bạn",
    "Subscribe": "Đăng ký",
    "Photo credits": "Nguồn ảnh",
    "Home": "Trang chủ",
    "Please enter a valid email address.": "Vui lòng nhập địa chỉ email hợp lệ.",
    "You are on the list — welcome to the lab.": "Bạn đã có trong danh sách — chào mừng đến lab.",

    /* cart / checkout */
    "Your cart": "Giỏ hàng của bạn",
    "Review your items before checkout.": "Kiểm tra sản phẩm trước khi thanh toán.",
    "Your cart is empty.": "Giỏ hàng đang trống.",
    "Cart is empty.": "Giỏ hàng trống.",
    "Continue shopping": "Tiếp tục mua sắm",
    "Subtotal": "Tạm tính",
    "Shipping": "Phí vận chuyển",
    "Tax (8%)": "Thuế (8%)",
    "Total": "Tổng cộng",
    "Free": "Miễn phí",
    "Free standard shipping on orders over $75. Choose express at checkout.":
      "Miễn phí ship standard cho đơn từ $75. Chọn express ở bước thanh toán.",
    "Clear cart": "Xóa giỏ",
    "items": "sản phẩm",
    "Decrease": "Giảm",
    "Increase": "Tăng",
    "Remove": "Xóa",
    "Confirm your order": "Xác nhận đơn hàng",
    "Enter shipping details to complete (demo, not connected to a payment gateway).":
      "Điền thông tin giao hàng để hoàn tất (demo, chưa kết nối cổng thanh toán).",
    "Shipping details": "Thông tin giao hàng",
    "Full name *": "Họ và tên *",
    "Phone number *": "Số điện thoại *",
    "Email *": "Email *",
    "Address *": "Địa chỉ *",
    "Shipping method": "Phương thức vận chuyển",
    "Standard — $5.99 (free over $75)": "Standard — $5.99 (miễn phí từ $75)",
    "Express — $12.99": "Express — $12.99",
    "Note": "Ghi chú",
    "Note for your order (optional)": "Ghi chú cho đơn hàng (không bắt buộc)",
    "Place order": "Đặt hàng",
    "* This is a demo. The order is stored temporarily in your browser.":
      "* Đây là bản demo. Đơn hàng được lưu tạm trên trình duyệt.",
    "Your order": "Đơn hàng của bạn",
    "Shop now": "Mua sắm ngay",
    "Back to cart": "Quay lại giỏ hàng",
    "Order placed!": "Đặt hàng thành công!",
    "Thanks. Your demo order was recorded.": "Cảm ơn bạn. Đơn hàng demo đã được ghi nhận.",
    "Back to home": "Về trang chủ",
    "(standard)": "(tiêu chuẩn)",
    "FAQ": "Hỏi đáp",
    "Mycelia Lab. All rights reserved. ·": "Mycelia Lab. Bảo lưu mọi quyền. ·",

    /* product names (also used as cart keys, so the English string stays the key) */
    "Oyster Kit": "Bộ kit Bào ngư",
    "Lion's Mane Kit": "Bộ kit Hầu thủ",
    "Reishi Kit": "Bộ kit Linh chi",
    "Golden Enoki Kit": "Bộ kit Kim châm",
  };

  const TITLES = {
    "index.html": "Mycelia Lab — Trồng nấm kỳ diệu tại nhà",
    "cart.html": "Mycelia Lab — Giỏ hàng",
    "checkout.html": "Mycelia Lab — Thanh toán",
  };

  let lang = localStorage.getItem(KEY) ||
    ((navigator.language || "").toLowerCase().startsWith("vi") ? "vi" : "en");

  let entries = null;
  let titleEn = "";

  const skip = (el) => {
    if (!el || !el.closest) return true;
    if (el.closest("script,style,noscript,template,svg")) return true;
    return el.classList.contains("no-i18n");
  };

  function collect() {
    const out = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (skip(node.parentElement)) continue;
      if (node.nodeValue.trim()) out.push({ node, text: node.nodeValue });
    }
    document.querySelectorAll("[aria-label],[placeholder],[title],[alt]").forEach((el) => {
      if (skip(el)) return;
      ["aria-label", "placeholder", "title", "alt"].forEach((attr) => {
        if (el.hasAttribute(attr)) out.push({ el, attr, text: el.getAttribute(attr) });
      });
    });
    return out;
  }

  const t = (s) => (lang === "vi" && VI[s] != null ? VI[s] : s);

  /* Instrument Sans/Serif carry no Vietnamese glyphs; fetch VI-capable families
     only when Vietnamese is shown so English pages pay nothing. */
  function ensureViFonts() {
    if (lang !== "vi" || document.getElementById("vi-fonts")) return;
    const link = document.createElement("link");
    link.id = "vi-fonts";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Playfair+Display:ital,wght@1,400&display=swap";
    document.head.appendChild(link);
  }

  function updateToggle() {
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.textContent = lang === "vi" ? "EN" : "VI";
      btn.setAttribute("aria-label", lang === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt");
      btn.title = lang === "vi" ? "Switch to English" : "Chuyển sang tiếng Việt";
    });
  }

  function apply() {
    document.documentElement.lang = lang;
    ensureViFonts();
    if (!entries) {
      entries = collect();
      titleEn = document.title;
    }
    for (const e of entries) {
      const trimmed = e.text.trim();
      const vi = lang === "vi" ? VI[trimmed] : null;
      const value = vi != null ? e.text.replace(trimmed, vi) : e.text;
      if (e.node) e.node.nodeValue = value;
      else e.el.setAttribute(e.attr, value);
    }
    const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.title = lang === "vi" && TITLES[file] ? TITLES[file] : titleEn;
    updateToggle();
    document.dispatchEvent(new CustomEvent("mycelia:langchange", { detail: { lang } }));
  }

  const set = (next) => {
    lang = next === "vi" ? "vi" : "en";
    localStorage.setItem(KEY, lang);
    apply();
  };

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-lang-toggle]")) set(lang === "vi" ? "en" : "vi");
  });

  apply();

  return { get lang() { return lang; }, set, apply, t };
})();

window.t = function (s) {
  return window.I18N ? window.I18N.t(s) : s;
};
