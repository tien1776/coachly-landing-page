import { cloneElement, createContext, createElement, Fragment, isValidElement, useContext } from 'react';

/**
 * Bilingual copy for the landing page.
 *
 * Keys are the Vietnamese strings as they appear in the source; values are the
 * English equivalents. `<Localized>` walks the rendered element tree and swaps
 * text nodes and display attributes through this map, so one JSX tree serves
 * both languages.
 */
const EN = {
  // Navigation & actions
  'Chuyển đến nội dung': 'Skip to content',
  Trang: 'Pages',
  'Tổng quan': 'Overview',
  'Workshop của chúng tôi': 'Our workshop',
  'Chúng tôi mang lại': 'What we bring',
  'Câu chuyện thành công': 'Success stories',
  'Về chúng tôi': 'About us',
  'Tài nguyên': 'Resources',
  'Nguyên tắc của chúng tôi': 'Our principles',
  'Cách chúng tôi đo tiến bộ': 'How we measure progress',
  'Bảng giá': 'Pricing',
  'Đặt buổi gọi miễn phí': 'Book a free call',
  'Đăng nhập': 'Sign in',
  'Bắt đầu': 'Get started',
  'Chính': 'Primary',
  'Di động': 'Mobile',
  'Mở menu': 'Open menu',
  'Đóng menu': 'Close menu',
  'Chân trang': 'Footer',

  // Hero
  'Khai vấn & Tư vấn chuyên sâu': 'Expert Coaching & Consulting',
  'Chiến lược rõ ràng cho': 'Strategic guidance for',
  'tăng trưởng đo lường được.': 'measurable growth.',
  'Hướng dẫn chuyên sâu cho mục tiêu của bạn, thiết kế quanh nhu cầu của bạn, hướng tới kết quả thật, do những nhà tư vấn dày dạn dẫn dắt.':
    'Expert guidance for your goals, shaped around your needs, built to deliver real results, and led by experienced consultants.',
  'Mục tiêu của bạn. Kế hoạch của bạn. Tăng trưởng của bạn, có người đồng hành.':
    'Your goals. Your plan. Your growth, guided.',
  'Ảnh trình chiếu đầu trang': 'Hero image slides',
  'Được tin cậy bởi các đội ngũ tiên phong': 'Trusted by forward-thinking teams',
  'Một nhà khai vấn trong chiếc blazer vàng mù tạt trò chuyện với khách hàng qua chiếc bàn gỗ ấm áp':
    'A coach in a mustard blazer in conversation with a client across a warm wooden table',
  'Hai đồng nghiệp trao đổi sâu sắc trong một buổi khai vấn tại văn phòng sáng sủa':
    'Two colleagues deep in conversation during a coaching session in a bright office',

  // Statement
  'Vì sao sự đồng thuận trong đội quan trọng': 'Why team alignment matters',
  'Đội ngũ giỏi tạo nên mọi': 'Great teams drive every successful',
  'doanh nghiệp thành công,': 'business,',
  'định hình': 'shaping',
  'quyết định, tạo ra kết quả và xây dựng văn hóa mà':
    'decisions, delivering results, and building the culture',
  'mọi người': 'people',
  'muốn': 'want',
  'thuộc về.': 'to be part of.',
  'Nhưng điều gì xảy ra khi giao tiếp đổ vỡ? Thiếu đồng thuận rõ ràng, lãnh đạo vững vàng và hướng dẫn đáng tin cậy, ngay cả đội ngũ tài năng cũng khó phát huy hết sức.':
    'But what happens when communication breaks down? Without clear alignment, strong leadership, and trusted guidance, even talented teams cannot perform at their best.',

  // Ribbon & workshop
  'Workshop lãnh đạo': 'Leadership workshop',
  'Tại công ty hoặc online': 'In-house or online',
  'Bán ngày, cả ngày & 6 tuần': 'Half-day, full-day & 6-week formats',
  'Mỗi đội ngũ là khác nhau, chúng tôi thiết kế từng': 'Every team is different, we shape each',
  'quanh con người & mục tiêu của bạn, dù gặp tại':
    'around your people & your goals, whether we meet at',
  'nơi làm việc': 'your workplace',
  'hay đồng hành cùng bạn': 'or join you',
  'trực tuyến.': 'online.',
  'Không hai đội ngũ nào gặp cùng thách thức. Vì thế chúng tôi bắt đầu bằng lắng nghe, rồi thiết kế một buổi thực hành đúng với trình độ của mọi người — và đưa cả đội tiến lên cùng nhau.':
    'No two teams face the same challenges. That’s why we start by listening, then design a hands-on session that meets your people where they are — and moves them forward together.',
  'Thiết kế quanh thách thức thật của đội bạn, không phải giáo trình chung.':
    'Built around your team’s real challenges, not a generic curriculum.',
  'Công cụ thực tiễn để mọi người áp dụng ngay trong cuộc họp kế tiếp.':
    'Practical tools your people can apply in the very next meeting.',
  'Thước đo tiến bộ rõ ràng trước, trong và sau mỗi buổi.':
    'Clear measures of progress before, during, and after every session.',
  'Khám phá workshop': 'Explore the workshop',
  'Thiết kế cho 8–40 người': 'Tailored for 8–40 people',

  // Insight
  'Góc nhìn Coachly': 'Coachly Insight',
  'Thiết kế cho đội ngũ': 'Designed for teams',
  'vượt ra': 'beyond',
  'khỏi phòng tập huấn': 'the training room',
  'Workshop giúp đội ngũ bạn tỏa sáng': 'Workshops that help your team perform',
  'Giá trị': 'Values',
  'Xây dựng niềm tin trong đội ngũ': 'Build Trust Across Your Team',
  'Biến xung đột thành hợp tác': 'Turn Conflict Into Collaboration',
  'Ra quyết định sáng suốt hơn cùng nhau': 'Make Better Decisions Together',
  'Thêm về đội ngũ Coachly': 'More about team coachly',
  'Coachly là công ty khai vấn và tư vấn đội ngũ, giúp lãnh đạo và tập thể phát huy hết tiềm năng. Chúng tôi mang lại kết quả thực tiễn, đo lường được qua các buổi khai vấn và workshop do chuyên gia dẫn dắt.':
    'Coachly is a team coaching and consulting company helping leaders and teams perform at their best. We deliver practical, measurable results through expert-led sessions and workshops.',
  'Người điều phối dẫn một buổi workshop nhỏ quanh bàn có laptop và ghi chú':
    'A facilitator leading a small team workshop around a table with laptops and notes',
  'Cả đội quây quần quanh bàn, cùng giải quyết một thách thức trong buổi workshop':
    'A team gathered around a table, working through a challenge together during a workshop',
  'Nhà tư vấn Coachly trong chiếc blazer màu be, ngồi trong phòng họp yên tĩnh có rèm':
    'A Coachly consultant in a beige blazer seated in a calm, curtained meeting room',
  'Khách hàng tiêu biểu': 'Selected clients',

  // Principles
  'Những': 'Clear',
  'nguyên tắc': 'principles',
  'rõ ràng đằng sau': 'behind every',
  'mỗi đội ngũ chúng tôi khai vấn': 'team we coach',
  'Kết quả ngay từ ngày đầu': 'Results from day one',
  'Mỗi buổi kết thúc bằng hành động đơn giản mà đội bạn dùng được ngay.':
    'Every session ends with simple actions your team can use right away.',
  'Đội ngũ trước chức danh': 'Teams over titles',
  'Kết quả bền vững bắt đầu từ niềm tin, nên chúng tôi xây quan hệ trước khi áp khuôn mẫu.':
    'Lasting results start with trust, so we build relationships before frameworks.',
  'Tập trung vào kết quả': 'Focused on outcomes',
  'Chúng tôi biến thách thức phức tạp của đội thành các bước rõ ràng ai cũng theo được.':
    'We turn complex team challenges into clear steps everyone can follow.',
  'Liên hệ với chúng tôi': 'Talk to Us',

  // Approach
  'Kế hoạch đội ngũ': 'Your team plan',
  'Cập nhật hôm nay': 'Updated today',
  'Đúng tiến độ mục tiêu tuần 8': 'On track to goals by week 8',
  'Khoản đầu tư': 'What you invest',
  'Phí chương trình cố định, thanh toán hàng tháng': 'Fixed programme fee, billed monthly',
  'Maren Astrup, chứng nhận ICF': 'Maren Astrup, ICF Certified',
  'Khai vấn viên chính': 'Your lead coach',
  'Biến tiềm năng đội ngũ thành hiệu suất đo lường được':
    'Turning team potential into measurable performance',
  'Từ buổi đầu tiên đến kết quả bền vững, chúng tôi giúp đội ngũ giao tiếp rõ ràng và cùng nhau trưởng thành. Công cụ của chúng tôi giúp đội hợp tác hiệu quả và đạt mục tiêu nhanh hơn.':
    'From the first session to lasting results, we help teams communicate clearly and grow together. Our tools empower teams to collaborate effectively and achieve their goals faster.',
  '01 — Khám phá & đồng thuận': '01 — Discover & align',
  '02 — Luyện tập & bứt phá': '02 — Practice & perform',
  'Tiến bộ đo lường được': 'Measurable progress',
  'Chúng tôi theo dõi kết quả kỹ lưỡng, chia sẻ báo cáo rõ ràng chi tiết và cùng tinh chỉnh kế hoạch.':
    'We track results carefully, share clear and detailed reports, and refine the plan together.',
  'Luyện tập có chủ đích': 'Deliberate practice',
  'Chúng tôi bắt đầu bằng việc hiểu sâu mục tiêu, thế mạnh và thách thức của đội bạn.':
    'We start by deeply understanding your team’s goals, strengths, and challenges.',
  'Hiểu chung rõ ràng': 'Shared clarity',
  'Sự rõ ràng sau đó được chuyển thành khai vấn, workshop và bài tập thiết kế riêng.':
    'Clarity is then translated into tailored coaching, workshops, and exercises.',
  'Định hướng rõ ràng': 'Clear direction',
  'Không còn đoán mò điều gì thực sự cản trở đội bạn. Coachly chỉ ra đúng điểm nghẽn.':
    'No more guessing what truly holds your team back. Coachly surfaces the real blockers.',
  'đội ngũ được khai vấn tại 14 quốc gia': 'teams coached across 14 countries',
  'báo cáo đội ngũ gắn kết hơn': 'report stronger team alignment',
  'Hai thành viên đội ngũ cùng xem lại kế hoạch bên bàn làm việc ngập nắng':
    'Two team members reviewing a plan together at a sunlit desk',

  // Stories
  'Điều gì thay đổi khi cả đội cuối cùng cùng': 'What changes when a team finally pulls in the',
  'một hướng đi.': 'same direction.',
  'Nhà lãnh đạo không cần thêm lý thuyết. Họ cần một nơi an toàn để nói thật, nơi thực hành có ý nghĩa và tiến bộ đo được. Đây là điều đó trông như thế nào.':
    'Leaders don’t need another theory. They need a room where honesty is safe, practice is real, and progress can be measured. Here’s what that looks like.',
  'Sáu tháng trước chúng tôi chỉ là nhóm người giỏi riêng lẻ. Hôm nay chúng tôi là một đội. Coachly cho chúng tôi ngôn ngữ để xử lý căng thẳng trước khi nó thành vấn đề — và thói quen để tiếp tục trưởng thành sau khi họ rời đi.':
    'Six months ago we were a group of high performers. Today we’re a team. Coachly gave us the language to handle tension before it became a problem — and the habits to keep growing after they left.',
  'Giám đốc vận hành, Northwind Studio': 'Chief Operating Officer, Northwind Studio',
  'Gắn kết đội ngũ': 'Team alignment',
  'Quyết định nhanh hơn': 'Faster decisions',
  'Sẽ giới thiệu': 'Would recommend',
  'Được đánh giá 4.9 trên 5': 'Rated 4.9 out of 5',
  'Điểm trung bình qua hơn 320 buổi khai vấn và workshop lãnh đạo.':
    'Average rating across 320+ coaching sessions and leadership workshops.',
  '+180 đội ngũ': '+180 teams',
  '“Buổi đào tạo hay nhất chúng tôi từng tổ chức. Thực tiễn, chân thành và hoàn toàn xoay quanh chúng tôi.”':
    '“The best training day we’ve ever run. Practical, honest, and built entirely around us.”',
  'Trưởng bộ phận Nhân sự, Arclight Labs': 'Head of People, Arclight Labs',

  // Contact & form
  'Trao đổi với chúng tôi': 'Let’s Talk',
  'Sẵn sàng biến tiềm năng thành': 'Ready to turn potential into',
  'hiệu suất đo lường được?': 'measurable performance?',
  'Đặt buổi gọi miễn phí 30 phút. Chúng tôi lắng nghe trước, rồi vạch ra bước tiếp theo rõ ràng nhất cho đội bạn — dù đó là workshop, chương trình, hay đơn giản là một cuộc trò chuyện tốt hơn.':
    'Book a free 30-minute call. We’ll listen first, then map the clearest next step for your team — whether that’s a workshop, a programme, or simply a better conversation.',
  'Chương trình từ': 'Programmes from',
  'Thiết kế quanh mục tiêu, thế mạnh & thách thức': 'Built around your goals, strengths & challenges',
  'Tại công ty hoặc online · Không ràng buộc dài hạn': 'In-house or online · No long-term lock-in',
  'Từ xa & tại chỗ, toàn cầu': 'Remote & in-house, worldwide',
  'Buổi gọi miễn phí 30 phút': 'Free 30-minute call',
  'Hãy nói về đội ngũ của bạn.': 'Let’s talk about your team.',
  'Chia sẻ vài thông tin và chúng tôi sẽ gợi ý vài khung giờ trò chuyện. Không chào bán, không áp lực.':
    'Share a little context and we’ll suggest a few times to talk. No pitch, no pressure.',
  'Họ và tên': 'Full name',
  'Email công việc': 'Work email',
  'Công ty': 'Company',
  'Bạn muốn tập trung vào điều gì?': 'What would you like to focus on?',
  'Chọn chủ đề (không bắt buộc)': 'Choose a focus (optional)',
  'Chương trình hiệu suất đội ngũ': 'Team performance programme',
  'Giao tiếp & hợp tác': 'Communication & collaboration',
  'Khai vấn lãnh đạo 1:1': '1:1 executive coaching',
  'Chưa chắc — giúp chúng tôi xác định phạm vi': 'Not sure yet — help us scope it',
  'Điều gì chúng tôi nên biết?': 'Anything we should know?',
  'Form demo — không có gì được gửi hay lưu lại.': 'Demo form — nothing is sent or stored.',
  'Nguyễn Minh Anh': 'Alex Morgan',
  'minhanh@congty.vn': 'alex@company.com',
  'Tên công ty hoặc đội ngũ': 'Company or team name',
  'Quy mô đội, thời gian, hoặc thách thức bạn đang gặp…':
    'Team size, timing, or the challenge you’re facing…',
  'Vui lòng cho chúng tôi biết tên của bạn.': 'Please tell us your name.',
  'Nhập email công việc hợp lệ.': 'Enter a valid work email.',
  'Gửi yêu cầu khác': 'Send another request',

  // Footer
  'Khai vấn và tư vấn thực tiễn cho đội ngũ muốn bứt phá — và giữ đà phát triển.':
    'Practical coaching and consulting for teams that want to perform — and keep performing.',
  'Khai vấn viên được chứng nhận · Chuẩn ICF · Hoạt động toàn cầu':
    'Certified coaches · ICF accredited · Working worldwide',
  'Khám phá': 'Explore',
  'Chương trình': 'Programmes',
  'Hiệu suất đội ngũ': 'Team performance',
  'Khai vấn lãnh đạo': 'Executive coaching',
  'Kết nối': 'Say hello',
  'Coachly. Bảo lưu mọi quyền.': 'Coachly. All rights reserved.',
  'Bản thiết kế lấy cảm hứng từ shot Coachly trên Dribbble.':
    'Design study inspired by the Coachly shot on Dribbble.',
  'Coachly — về đầu trang': 'Coachly — back to top',
};

const normalize = (value) => value.replace(/\s+/g, ' ').trim();

const EN_BY_KEY = new Map(Object.entries(EN).map(([vi, en]) => [normalize(vi), en]));

export const LangContext = createContext({ lang: 'vi' });

export const useLang = () => useContext(LangContext);

export function translate(text, lang) {
  if (typeof text !== 'string' || lang === 'vi') return text;
  const match = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
  const english = EN_BY_KEY.get(normalize(match[2]));
  return english === undefined ? text : match[1] + english + match[3];
}

function localize(node, lang) {
  if (typeof node === 'string') return translate(node, lang);
  if (Array.isArray(node)) {
    let changed = false;
    const next = node.map((child) => {
      const localized = localize(child, lang);
      if (localized !== child) changed = true;
      return localized;
    });
    return changed ? next : node;
  }
  if (!isValidElement(node)) return node;

  const props = node.props;
  const nextProps = {};
  let propsChanged = false;
  for (const name of ['alt', 'aria-label', 'label', 'placeholder', 'title']) {
    const value = props[name];
    if (typeof value !== 'string') continue;
    const localized = translate(value, lang);
    if (localized !== value) {
      nextProps[name] = localized;
      propsChanged = true;
    }
  }

  const children = props.children;
  const nextChildren = children === undefined ? undefined : localize(children, lang);
  if (!propsChanged && nextChildren === children) return node;
  // Spread sibling children so React does not treat static text/elements as an
  // unkeyed list.
  const nextPropsOrNull = propsChanged ? nextProps : null;
  return Array.isArray(nextChildren)
    ? cloneElement(node, nextPropsOrNull, ...nextChildren)
    : cloneElement(node, nextPropsOrNull, nextChildren);
}

export function Localized({ children }) {
  const { lang } = useLang();
  const localized = localize(children, lang);
  return Array.isArray(localized)
    ? createElement(Fragment, null, ...localized)
    : localized;
}
