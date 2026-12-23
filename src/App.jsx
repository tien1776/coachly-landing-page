import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Check,
  ChevronDown,
  Compass,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Phone,
  Star,
  Target,
  Users,
  X,
} from 'lucide-react';
import { LangContext, Localized, useLang } from './i18n.jsx';

const heroSlides = [
  {
    src: '/images/hero-1.jpg',
    alt: 'Một nhà khai vấn trong chiếc blazer vàng mù tạt trò chuyện với khách hàng qua chiếc bàn gỗ ấm áp',
    position: 'center 44%',
    width: 2200,
    height: 1467,
  },
  {
    src: '/images/hero-2.jpg',
    alt: 'Hai đồng nghiệp trao đổi sâu sắc trong một buổi khai vấn tại văn phòng sáng sủa',
    position: 'center 26%',
    width: 2200,
    height: 3300,
  },
];

const pagesMenu = [
  { label: 'Tổng quan', href: '#top' },
  { label: 'Workshop của chúng tôi', href: '#workshop' },
  { label: 'Chúng tôi mang lại', href: '#approach' },
  { label: 'Câu chuyện thành công', href: '#stories' },
];

const resourcesMenu = [
  { label: 'Nguyên tắc của chúng tôi', href: '#principles' },
  { label: 'Cách chúng tôi đo tiến bộ', href: '#approach' },
  { label: 'Bảng giá', href: '#pricing' },
  { label: 'Đặt buổi gọi miễn phí', href: '#contact' },
];

const workshopPoints = [
  'Thiết kế quanh thách thức thật của đội bạn, không phải giáo trình chung.',
  'Công cụ thực tiễn để mọi người áp dụng ngay trong cuộc họp kế tiếp.',
  'Thước đo tiến bộ rõ ràng trước, trong và sau mỗi buổi.',
];

const insightValues = [
  'Xây dựng niềm tin trong đội ngũ',
  'Biến xung đột thành hợp tác',
  'Ra quyết định sáng suốt hơn cùng nhau',
];

const principles = [
  {
    icon: Target,
    title: 'Kết quả ngay từ ngày đầu',
    copy: 'Mỗi buổi kết thúc bằng hành động đơn giản mà đội bạn dùng được ngay.',
  },
  {
    icon: Users,
    title: 'Đội ngũ trước chức danh',
    copy: 'Kết quả bền vững bắt đầu từ niềm tin, nên chúng tôi xây quan hệ trước khi áp khuôn mẫu.',
  },
  {
    icon: Compass,
    title: 'Tập trung vào kết quả',
    copy: 'Chúng tôi biến thách thức phức tạp của đội thành các bước rõ ràng ai cũng theo được.',
  },
];

const features = [
  {
    icon: BarChart3,
    title: 'Tiến bộ đo lường được',
    copy: 'Chúng tôi theo dõi kết quả kỹ lưỡng, chia sẻ báo cáo rõ ràng chi tiết và cùng tinh chỉnh kế hoạch.',
  },
  {
    icon: Layers,
    title: 'Luyện tập có chủ đích',
    copy: 'Chúng tôi bắt đầu bằng việc hiểu sâu mục tiêu, thế mạnh và thách thức của đội bạn.',
  },
  {
    icon: MessageSquare,
    title: 'Hiểu chung rõ ràng',
    copy: 'Sự rõ ràng sau đó được chuyển thành khai vấn, workshop và bài tập thiết kế riêng.',
  },
  {
    icon: Compass,
    title: 'Định hướng rõ ràng',
    copy: 'Không còn đoán mò điều gì thực sự cản trở đội bạn. Coachly chỉ ra đúng điểm nghẽn.',
  },
];

const logoSets = [
  ['orbit', 'arch', 'spark', 'swirl', 'bloom'],
  ['orbit', 'spark', 'swirl'],
];

const logoSetsAria = ['Được tin cậy bởi các đội ngũ tiên phong trên toàn thế giới', 'Khách hàng tiêu biểu'];

const markPaths = {
  orbit: (
    <>
      <circle cx="12" cy="12" r="7.4" fill="none" stroke="currentColor" strokeWidth="2.1" />
      <circle cx="19" cy="6" r="2.6" fill="currentColor" />
    </>
  ),
  arch: <path d="M3 20V9.5L12 4l9 5.5V20h-6v-6H9v6z" fill="currentColor" />,
  spark: <path d="M12 2.2l2.3 7.5 7.5 2.3-7.5 2.3L12 21.8l-2.3-7.5L2.2 12l7.5-2.3z" fill="currentColor" />,
  swirl: <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5h-3.6a4.9 4.9 0 1 1-4.9-4.9z" fill="currentColor" />,
  bloom: (
    <g fill="currentColor">
      <path d="M12 2.5l2 6.2 6.2 2-6.2 2L12 19l-2-6.3-6.2-2 6.2-2z" />
      <circle cx="19.6" cy="5" r="1.6" />
      <circle cx="4.4" cy="19.2" r="1.6" />
    </g>
  ),
};

function LogoIpsum({ variant = 'orbit', tone = 'default' }) {
  return (
    <span className={`logo-ipsum logo-${variant} logo-${tone}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {markPaths[variant]}
      </svg>
      <span>Logoipsum</span>
    </span>
  );
}

function ArcGroup({ side }) {
  return (
    <svg className={`arc-group arc-group--${side}`} viewBox="0 0 900 900" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="450" cy="450" r="190" />
        <circle cx="450" cy="450" r="270" />
        <circle cx="450" cy="450" r="350" />
        <circle cx="450" cy="450" r="430" />
      </g>
    </svg>
  );
}

function WireArcs({ variant = '' }) {
  return (
    <div className={`wire-arcs ${variant}`} aria-hidden="true">
      <ArcGroup side="left" />
      <ArcGroup side="right" />
    </div>
  );
}

function NavDropdown({ id, label, items, openDropdown, setOpenDropdown }) {
  const isOpen = openDropdown === id;

  return (
    <Localized>
      <li className="nav-item nav-dropdown">
        <button
          type="button"
          className="nav-link nav-trigger"
          aria-expanded={isOpen}
          aria-controls={`nav-menu-${id}`}
          onClick={() => setOpenDropdown(isOpen ? null : id)}
        >
          {label}
          <ChevronDown size={13} strokeWidth={1.8} aria-hidden="true" />
        </button>
        <ul id={`nav-menu-${id}`} className={`dropdown-menu${isOpen ? ' is-open' : ''}`}>
          {items.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpenDropdown(null)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </li>
    </Localized>
  );
}

function ContactForm() {
  const emptyForm = { name: '', email: '', company: '', focus: '', message: '' };
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const successRef = useRef(null);
  const { lang } = useLang();

  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  function handleChange(field) {
    return (event) => {
      const { value } = event.target;
      setValues((current) => ({ ...current, [field]: value }));
      if (errors[field]) {
        setErrors((current) => ({ ...current, [field]: undefined }));
      }
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = 'Vui lòng cho chúng tôi biết tên của bạn.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      nextErrors.email = 'Nhập email công việc hợp lệ.';
    }
    setErrors(nextErrors);

    const firstInvalid = nextErrors.name ? 'name' : nextErrors.email ? 'email' : null;
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }
    setSubmitted(true);
  }

  function resetForm() {
    setValues(emptyForm);
    setErrors({});
    setSubmitted(false);
  }

  if (submitted) {
    const firstName = values.name.trim().split(/\s+/)[0];
    const isVi = lang === 'vi';
    return (
      <Localized>
        <div className="contact-form contact-success">
          <span className="success-icon" aria-hidden="true">
            <Check size={24} strokeWidth={2.2} />
          </span>
          <h3 ref={successRef} tabIndex={-1}>
            {isVi
              ? `Cảm ơn ${firstName}. Yêu cầu của bạn đã được ghi nhận.`
              : `Thanks, ${firstName}. Your request is in.`}
          </h3>
          <p>
            {isVi
              ? 'Ở bản thật, chúng tôi sẽ gửi vài khung giờ gọi đến '
              : 'In a live version, we’d send a few call times to '}
            <strong>{values.email.trim()}</strong>
            {isVi ? ' trong vòng một ngày làm việc.' : ' within one business day.'}
          </p>
          <p className="form-note">Form demo — không có gì được gửi hay lưu lại.</p>
          <button type="button" className="btn btn-dark" onClick={resetForm}>
            Gửi yêu cầu khác
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </Localized>
    );
  }

  return (
    <Localized>
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="form-head">
        <p className="eyebrow">Buổi gọi miễn phí 30 phút</p>
        <h3>Hãy nói về đội ngũ của bạn.</h3>
        <p>Chia sẻ vài thông tin và chúng tôi sẽ gợi ý vài khung giờ trò chuyện. Không chào bán, không áp lực.</p>
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="contact-name">
            Họ và tên <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Nguyễn Minh Anh"
            value={values.name}
            onChange={handleChange('name')}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            required
          />
          {errors.name && (
            <p className="field-error" id="contact-name-error">
              {errors.name}
            </p>
          )}
        </div>

        <div className="field">
          <label htmlFor="contact-email">
            Email công việc <span aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="minhanh@congty.vn"
            value={values.email}
            onChange={handleChange('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            required
          />
          {errors.email && (
            <p className="field-error" id="contact-email-error">
              {errors.email}
            </p>
          )}
        </div>

        <div className="field field-full">
          <label htmlFor="contact-company">Công ty</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Tên công ty hoặc đội ngũ"
            value={values.company}
            onChange={handleChange('company')}
          />
        </div>

        <div className="field field-full">
          <label htmlFor="contact-focus">Bạn muốn tập trung vào điều gì?</label>
          <div className="select-wrap">
            <select id="contact-focus" name="focus" value={values.focus} onChange={handleChange('focus')}>
              <option value="">Chọn chủ đề (không bắt buộc)</option>
              <option value="leadership">Workshop lãnh đạo</option>
              <option value="performance">Chương trình hiệu suất đội ngũ</option>
              <option value="communication">Giao tiếp &amp; hợp tác</option>
              <option value="executive">Khai vấn lãnh đạo 1:1</option>
              <option value="unsure">Chưa chắc — giúp chúng tôi xác định phạm vi</option>
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
        </div>

        <div className="field field-full">
          <label htmlFor="contact-message">Điều gì chúng tôi nên biết?</label>
          <textarea
            id="contact-message"
            name="message"
            rows="3"
            placeholder="Quy mô đội, thời gian, hoặc thách thức bạn đang gặp…"
            value={values.message}
            onChange={handleChange('message')}
          />
        </div>
      </div>

      <button type="submit" className="btn btn-dark btn-block">
        Đặt buổi gọi miễn phí
        <ArrowRight size={16} aria-hidden="true" />
      </button>
      <p className="form-note">Form demo — không có gì được gửi hay lưu lại.</p>
      </form>
    </Localized>
  );
}

export default function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('coachly-lang') === 'en' ? 'en' : 'vi';
    } catch {
      return 'vi';
    }
  });

  useEffect(() => {
    if (!openDropdown) return undefined;
    const handlePointer = (event) => {
      if (!event.target.closest('.nav-dropdown')) setOpenDropdown(null);
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') setOpenDropdown(null);
    };
    document.addEventListener('pointerdown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('pointerdown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [openDropdown]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const media = window.matchMedia('(min-width: 1001px)');
    const handleMedia = (event) => {
      if (event.matches) setMenuOpen(false);
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    media.addEventListener('change', handleMedia);
    document.addEventListener('keydown', handleKey);
    return () => {
      media.removeEventListener('change', handleMedia);
      document.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'vi'
        ? 'Coachly — Tư vấn doanh nghiệp & Khai vấn đội ngũ'
        : 'Coachly — Business Consulting & Team Coaching';
    try {
      localStorage.setItem('coachly-lang', lang);
    } catch {
      // storage can be unavailable in private browsing
    }
  }, [lang]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <LangContext.Provider value={{ lang }}>
      <Localized>
        <>
      <a className="skip-link" href="#main">
        Chuyển đến nội dung
      </a>

      <div className="hero-frame" id="top">
        <section className="hero" aria-labelledby="hero-title">
          {heroSlides.map((slide, index) => (
            <img
              key={slide.src}
              className={`hero-bg${index === activeSlide ? ' is-active' : ''}`}
              src={slide.src}
              alt={slide.alt}
              width={slide.width}
              height={slide.height}
              style={{ objectPosition: slide.position }}
              fetchPriority={index === 0 ? 'high' : 'low'}
              decoding="async"
              aria-hidden={index !== activeSlide}
            />
          ))}
          <div className="hero-scrim" aria-hidden="true" />

          <header className="hero-header">
            <a href="#top" className="brand brand-light" aria-label="Coachly — về đầu trang">
              COACHLY<span>®</span>
            </a>

            <nav className="desktop-nav" aria-label="Chính">
              <ul>
                <NavDropdown
                  id="pages"
                  label="Trang"
                  items={pagesMenu}
                  openDropdown={openDropdown}
                  setOpenDropdown={setOpenDropdown}
                />
                <li className="nav-item">
                  <a className="nav-link" href="#about">
                    Về chúng tôi
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#stories">
                    Câu chuyện thành công
                  </a>
                </li>
                <NavDropdown
                  id="resources"
                  label="Tài nguyên"
                  items={resourcesMenu}
                  openDropdown={openDropdown}
                  setOpenDropdown={setOpenDropdown}
                />
                <li className="nav-item">
                  <a className="nav-link" href="#pricing">
                    Bảng giá
                  </a>
                </li>
              </ul>
            </nav>

            <div className="hero-actions">
              <button
                type="button"
                className="lang-toggle"
                onClick={() => setLang((current) => (current === 'vi' ? 'en' : 'vi'))}
                aria-label={lang === 'vi' ? 'Chuyển sang tiếng Anh' : 'Switch to Vietnamese'}
                title={lang === 'vi' ? 'English' : 'Tiếng Việt'}
              >
                <span aria-hidden="true">{lang === 'vi' ? 'EN' : 'VI'}</span>
              </button>
              <a className="sign-in" href="#contact">
                Đăng nhập
              </a>
              <a className="btn btn-white btn-sm" href="#contact">
                Bắt đầu
              </a>
              <button
                type="button"
                className="menu-toggle"
                aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
              </button>
            </div>

            {menuOpen && (
              <nav id="mobile-menu" className="mobile-menu" aria-label="Di động">
                <a href="#top" onClick={closeMenu}>
Tổng quan
                </a>
                <a href="#about" onClick={closeMenu}>
                  Về chúng tôi
                </a>
                <a href="#workshop" onClick={closeMenu}>
Workshop của chúng tôi
                </a>
                <a href="#approach" onClick={closeMenu}>
Chúng tôi mang lại
                </a>
                <a href="#principles" onClick={closeMenu}>
Nguyên tắc của chúng tôi
                </a>
                <a href="#stories" onClick={closeMenu}>
                  Câu chuyện thành công
                </a>
                <a href="#pricing" onClick={closeMenu}>
                  Bảng giá
                </a>
                <div className="mobile-menu-actions">
                  <a className="btn btn-white" href="#contact" onClick={closeMenu}>
                    Đặt buổi gọi miễn phí
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </nav>
            )}
          </header>

          <div className="hero-main">
            <div className="container">
              <div className="hero-copy">
                <p className="eyebrow eyebrow-light">Khai vấn &amp; Tư vấn chuyên sâu</p>
                <h1 id="hero-title">
                  Chiến lược rõ ràng cho
                  <br />
                  <em>tăng trưởng đo&nbsp;lường được.</em>
                </h1>
                <p className="hero-lede">
                  Hướng dẫn chuyên sâu cho mục tiêu của bạn, thiết kế quanh nhu cầu của bạn, hướng tới
                  kết quả thật, do những nhà tư vấn dày dạn dẫn dắt.
                </p>
                <div className="hero-cta-row">
                  <a className="btn btn-white" href="#contact">
                    Đặt buổi gọi miễn phí
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                  <p>Mục tiêu của bạn. Kế hoạch của bạn. Tăng trưởng của bạn, có người đồng hành.</p>
                </div>

                <div className="hero-slides" role="group" aria-label="Ảnh trình chiếu đầu trang">
                  {heroSlides.map((slide, index) => (
                    <button
                      key={slide.src}
                      type="button"
                      className={`slide-bar${index === activeSlide ? ' is-active' : ''}`}
                      aria-label={
                        lang === 'vi'
                          ? `Xem ảnh ${index + 1} / ${heroSlides.length}`
                          : `Show slide ${index + 1} of ${heroSlides.length}`
                      }
                      aria-pressed={index === activeSlide}
                      onClick={() => setActiveSlide(index)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <main id="main">
        <section className="logo-strip" aria-label="Được tin cậy bởi các đội ngũ tiên phong">
          <div className="container logo-strip-row">
            {logoSets[0].map((variant) => (
              <LogoIpsum key={variant} variant={variant} />
            ))}
          </div>
        </section>

        <section className="statement-section" id="about" aria-labelledby="statement-title">
          <div className="container">
            <h2 id="statement-title" className="sr-only">
              Vì sao sự đồng thuận trong đội quan trọng
            </h2>
            <p className="statement-lead">
              Đội ngũ giỏi tạo nên mọi{' '}
              <img className="inline-pill" src="/images/inline-1.jpg" alt="" width="500" height="375" loading="lazy" />{' '}
              doanh nghiệp thành công,{' '}
              <span className="nowrap">
                định hình{' '}
                <img className="inline-pill" src="/images/inline-2.jpg" alt="" width="500" height="333" loading="lazy" />
              </span>{' '}
              <span className="is-faded">
                quyết định, tạo ra kết quả và xây dựng văn hóa mà{' '}
                <span className="nowrap">
                  mọi người{' '}
                  <img className="inline-pill" src="/images/inline-3.jpg" alt="" width="500" height="334" loading="lazy" />{' '}
                  muốn
                </span>{' '}
                thuộc về.
              </span>
            </p>
            <p className="statement-sub">
              Nhưng điều gì xảy ra khi giao tiếp đổ vỡ? Thiếu đồng thuận rõ ràng, lãnh đạo vững vàng
              và hướng dẫn đáng tin cậy, ngay cả đội ngũ tài năng cũng khó phát huy hết sức.
            </p>
          </div>
        </section>

        <div className="ribbon-zone" aria-hidden="true">
          <div className="ribbon">
            <div className="ribbon-track">
              {[0, 1].map((group) => (
                <div className="ribbon-group" key={group}>
                  {[0, 1, 2].map((item) => (
                    <span className="ribbon-item" key={item}>
                      Workshop lãnh đạo
                      <svg viewBox="0 0 44 44" className="ribbon-mark">
                        {[0, 1, 2, 3, 4, 5, 6, 7].map((dot) => {
                          const angle = (dot / 8) * Math.PI * 2;
                          return (
                            <circle
                              key={dot}
                              cx={22 + Math.cos(angle) * 13}
                              cy={22 + Math.sin(angle) * 13}
                              r="3.4"
                              fill="currentColor"
                            />
                          );
                        })}
                      </svg>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="workshop section" id="workshop" aria-labelledby="workshop-title">
          <div className="container workshop-grid">
            <div className="workshop-media">
              <img
                src="/images/workshop.jpg"
                alt="Người điều phối dẫn một buổi workshop nhỏ quanh bàn có laptop và ghi chú"
                width="1600"
                height="1067"
                loading="lazy"
                decoding="async"
              />
              <div className="workshop-badge">
                <span className="workshop-badge-icon" aria-hidden="true">
                  <CalendarDays size={18} />
                </span>
                <div>
                  <strong>Tại công ty hoặc online</strong>
                  <span>Bán ngày, cả ngày &amp; 6 tuần</span>
                </div>
              </div>
            </div>

            <div className="workshop-copy">
              <p className="eyebrow">Workshop của chúng tôi</p>
              <h2 id="workshop-title">
                Mỗi đội ngũ là khác nhau, chúng tôi thiết kế từng <em>workshop</em> quanh con người &amp; mục tiêu của bạn,
                dù gặp tại <em>nơi làm việc</em> hay đồng hành cùng bạn <em>trực tuyến.</em>
              </h2>
              <p className="lede">
                Không hai đội ngũ nào gặp cùng thách thức. Vì thế chúng tôi bắt đầu bằng lắng nghe, rồi thiết kế
                một buổi thực hành đúng với trình độ của mọi người — và đưa cả đội tiến lên cùng nhau.
              </p>
              <ul className="check-list">
                {workshopPoints.map((point) => (
                  <li key={point}>
                    <span className="check-dot" aria-hidden="true">
                      <Check size={13} strokeWidth={2.4} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <div className="workshop-cta">
                <a className="btn btn-dark" href="#contact">
                  Khám phá workshop
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <span>Thiết kế cho 8–40 người</span>
              </div>
            </div>
          </div>
        </section>

        <section className="insight-section" id="insight" aria-labelledby="insight-title">
          <WireArcs />
          <div className="container insight-inner">
            <header className="section-head section-head-center">
              <p className="eyebrow eyebrow-light">Góc nhìn Coachly</p>
              <h2 id="insight-title">
                Thiết kế cho đội ngũ <em>vượt ra</em>
                <br />
                khỏi phòng tập huấn
              </h2>
            </header>

            <div className="insight-grid">
              <a className="insight-card" href="#workshop">
                <img
                  src="/images/insight-workshops.jpg"
                  alt="Cả đội quây quần quanh bàn, cùng giải quyết một thách thức trong buổi workshop"
                  width="1400"
                  height="933"
                  loading="lazy"
                  decoding="async"
                />
                <div className="insight-shade" aria-hidden="true" />
                <div className="insight-body">
                  <h3>Workshop giúp đội ngũ bạn tỏa sáng</h3>
                  <div className="insight-values">
                    <p className="mini-label">Giá trị</p>
                    <ul>
                      {insightValues.map((value) => (
                        <li key={value}>{value}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <span className="icon-circle" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </a>

              <a className="insight-card" href="#about">
                <img
                  src="/images/insight-team.jpg"
                  alt="Nhà tư vấn Coachly trong chiếc blazer màu be, ngồi trong phòng họp yên tĩnh có rèm"
                  width="1400"
                  height="933"
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: 'center 28%' }}
                />
                <div className="insight-shade" aria-hidden="true" />
                <div className="insight-body">
                  <h3>Thêm về đội ngũ Coachly</h3>
                  <p className="insight-text">
                    Coachly là công ty khai vấn và tư vấn đội ngũ, giúp lãnh đạo và tập thể phát huy hết
                    tiềm năng. Chúng tôi mang lại kết quả thực tiễn, đo lường được qua các buổi khai vấn và
                    workshop do chuyên gia dẫn dắt.
                  </p>
                </div>
                <span className="icon-circle" aria-hidden="true">
                  <ArrowUpRight size={17} />
                </span>
              </a>
            </div>

            <div className="dark-logos" role="img" aria-label={logoSetsAria[1]}>
              {logoSets[1].map((variant) => (
                <LogoIpsum key={variant} variant={variant} tone="mono" />
              ))}
            </div>

            <section className="principles" id="principles" aria-labelledby="principles-title">
              <h2 id="principles-title" className="section-head-center">
                Những <em>nguyên tắc</em> rõ ràng đằng sau
                <br />
                mỗi đội ngũ chúng tôi khai vấn
              </h2>
              <div className="principles-grid">
                {principles.map(({ icon: Icon, title, copy }) => (
                  <article className="principle-card" key={title}>
                    <span className="principle-icon" aria-hidden="true">
                      <Icon size={16} strokeWidth={1.9} />
                    </span>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </article>
                ))}
              </div>
              <div className="center-cta">
                <a className="btn btn-white" href="#contact">
                  Liên hệ với chúng tôi
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </section>
          </div>
        </section>

        <section className="approach section" id="approach" aria-labelledby="approach-title">
          <div className="container approach-grid">
            <div className="plan-visual">
              <img
                src="/images/performance.jpg"
                alt="Hai thành viên đội ngũ cùng xem lại kế hoạch bên bàn làm việc ngập nắng"
                width="1400"
                height="2098"
                loading="lazy"
                decoding="async"
                style={{ objectPosition: 'center 38%' }}
              />
              <div className="plan-overlay">
                <div className="glass-card plan-progress">
                  <div className="plan-row">
                    <span className="glass-title">Kế hoạch đội ngũ</span>
                    <span className="plan-chip">Cập nhật hôm nay</span>
                  </div>
                  <div className="plan-progress-body">
                    <div className="plan-bars" aria-hidden="true">
                      {[34, 48, 42, 66, 82].map((height, index) => (
                        <span key={height} style={{ height: `${height}%` }} className={index === 4 ? 'is-current' : ''} />
                      ))}
                    </div>
                    <div className="plan-goal">
                      <span>Đúng tiến độ mục tiêu tuần 8</span>
                      <strong>98%</strong>
                    </div>
                  </div>
                </div>

                <div className="glass-card plan-invest">
                  <div>
                    <span className="glass-label">Khoản đầu tư</span>
                    <span className="glass-sub">Phí chương trình cố định, thanh toán hàng tháng</span>
                  </div>
                  <strong>$543.00</strong>
                </div>

                <div className="glass-card plan-coach">
                  <img
                    src="/images/avatar-maren.jpg"
                    alt=""
                    width="400"
                    height="598"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <strong>Maren Astrup, chứng nhận ICF</strong>
                    <span>Khai vấn viên chính</span>
                  </div>
                  <span className="coach-cal" aria-hidden="true">
                    <CalendarDays size={16} />
                  </span>
                </div>
              </div>
            </div>

            <div className="approach-copy">
              <p className="eyebrow">Chúng tôi mang lại</p>
              <h2 id="approach-title">Biến tiềm năng đội ngũ thành hiệu suất đo lường được</h2>
              <p className="lede">
                Từ buổi đầu tiên đến kết quả bền vững, chúng tôi giúp đội ngũ giao tiếp rõ ràng và cùng
                nhau trưởng thành. Công cụ của chúng tôi giúp đội hợp tác hiệu quả và đạt mục tiêu nhanh hơn.
              </p>

              <div className="journey" aria-hidden="true">
                <div className="journey-line">
                  <span />
                  <i />
                </div>
                <div className="journey-labels">
                  <span>01 — Khám phá &amp; đồng thuận</span>
                  <span>02 — Luyện tập &amp; bứt phá</span>
                </div>
              </div>

              <div className="features-grid">
                {features.map(({ icon: Icon, title, copy }) => (
                  <article className="feature" key={title}>
                    <span className="feature-icon" aria-hidden="true">
                      <Icon size={17} strokeWidth={1.7} />
                    </span>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </article>
                ))}
              </div>

              <div className="proof-row">
                <div>
                  <strong>180+</strong>
                  <span>đội ngũ được khai vấn tại 14 quốc gia</span>
                </div>
                <div>
                  <strong>96%</strong>
                  <span>báo cáo đội ngũ gắn kết hơn</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="stories section" id="stories" aria-labelledby="stories-title">
          <div className="container">
            <div className="stories-head">
              <div>
                <p className="eyebrow">Câu chuyện thành công</p>
                <h2 id="stories-title">
                  Điều gì thay đổi khi cả đội cuối cùng cùng <em>một hướng đi.</em>
                </h2>
              </div>
              <p className="lede">
                Nhà lãnh đạo không cần thêm lý thuyết. Họ cần một nơi an toàn để nói thật, nơi thực hành
                có ý nghĩa và tiến bộ đo được. Đây là điều đó trông như thế nào.
              </p>
            </div>

            <div className="stories-grid">
              <figure className="quote-card">
                <span className="quote-mark" aria-hidden="true">
                  “
                </span>
                <blockquote>
                  Sáu tháng trước chúng tôi chỉ là nhóm người giỏi riêng lẻ. Hôm nay chúng tôi là một đội.
                  Coachly cho chúng tôi ngôn ngữ để xử lý căng thẳng trước khi nó thành vấn đề — và thói
                  quen để tiếp tục trưởng thành sau khi họ rời đi.
                </blockquote>
                <figcaption>
                  <img
                    className="quote-avatar"
                    src="/images/avatar-amara.jpg"
                    alt=""
                    width="500"
                    height="500"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <strong>Amara Okafor</strong>
                    <span>Giám đốc vận hành, Northwind Studio</span>
                  </div>
                </figcaption>
                <dl className="quote-stats">
                  <div>
                    <dt>Gắn kết đội ngũ</dt>
                    <dd>+31%</dd>
                  </div>
                  <div>
                    <dt>Quyết định nhanh hơn</dt>
                    <dd>2×</dd>
                  </div>
                  <div>
                    <dt>Sẽ giới thiệu</dt>
                    <dd>94%</dd>
                  </div>
                </dl>
              </figure>

              <div className="stories-side">
                <div className="rating-card">
                  <div className="stars" role="img" aria-label="Được đánh giá 4.9 trên 5">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star key={star} size={15} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                    ))}
                  </div>
                  <p className="rating-number">
                    4.9<span>/5</span>
                  </p>
                  <p className="rating-copy">
                    Điểm trung bình qua hơn 320 buổi khai vấn và workshop lãnh đạo.
                  </p>
                  <div className="avatar-stack" aria-hidden="true">
                    <img src="/images/avatar-maren.jpg" alt="" width="400" height="598" loading="lazy" />
                    <img src="/images/avatar-amara.jpg" alt="" width="500" height="500" loading="lazy" />
                    <img src="/images/avatar-daniel.jpg" alt="" width="400" height="604" loading="lazy" />
                    <span>+180 đội ngũ</span>
                  </div>
                </div>

                <figure className="mini-quote">
                  <blockquote>
                    “Buổi đào tạo hay nhất chúng tôi từng tổ chức. Thực tiễn, chân thành và hoàn toàn xoay quanh chúng tôi.”
                  </blockquote>
                  <figcaption>
                    <img
                      src="/images/avatar-daniel.jpg"
                      alt=""
                      width="400"
                      height="604"
                      loading="lazy"
                      decoding="async"
                    />
                    <div>
                      <strong>Daniel Kim</strong>
                      <span>Trưởng bộ phận Nhân sự, Arclight Labs</span>
                    </div>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <WireArcs variant="wire-arcs--contact" />
          <div className="container contact-grid">
            <div className="contact-copy">
              <p className="eyebrow eyebrow-light">Trao đổi với chúng tôi</p>
              <h2 id="contact-title">
                Sẵn sàng biến tiềm năng thành <em>hiệu suất đo lường được?</em>
              </h2>
              <p className="contact-lede">
                Đặt buổi gọi miễn phí 30 phút. Chúng tôi lắng nghe trước, rồi vạch ra bước tiếp theo rõ
                ràng nhất cho đội bạn — dù đó là workshop, chương trình, hay đơn giản là một cuộc trò chuyện tốt hơn.
              </p>

              <div className="pricing-note" id="pricing">
                <div className="pricing-price">
                  <span>Chương trình từ</span>
                  <strong>
                    $543<span>/month</span>
                  </strong>
                </div>
                <ul>
                  <li>
                    <Check size={14} aria-hidden="true" /> Phí chương trình cố định, thanh toán hàng tháng
                  </li>
                  <li>
                    <Check size={14} aria-hidden="true" /> Thiết kế quanh mục tiêu, thế mạnh &amp; thách thức
                  </li>
                  <li>
                    <Check size={14} aria-hidden="true" /> Tại công ty hoặc online · Không ràng buộc dài hạn
                  </li>
                </ul>
              </div>

              <div className="contact-direct">
                <a href="mailto:hello@coachly.co">
                  <Mail size={16} aria-hidden="true" />
                  hello@coachly.co
                </a>
                <a href="tel:+14155550138">
                  <Phone size={16} aria-hidden="true" />
                  +1 (415) 555-0138
                </a>
                <span>
                  <MapPin size={16} aria-hidden="true" />
                  Từ xa &amp; tại chỗ, toàn cầu
                </span>
              </div>
            </div>

            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-top">
          <div className="footer-brand">
            <a href="#top" className="brand brand-light" aria-label="Coachly — về đầu trang">
              COACHLY<span>®</span>
            </a>
            <p>
              Khai vấn và tư vấn thực tiễn cho đội ngũ muốn bứt phá — và giữ đà phát triển.
            </p>
            <p className="footer-small">Khai vấn viên được chứng nhận · Chuẩn ICF · Hoạt động toàn cầu</p>
          </div>

          <nav className="footer-cols" aria-label="Chân trang">
            <div>
              <h3>Khám phá</h3>
              <ul>
                <li>
                  <a href="#about">Về chúng tôi</a>
                </li>
                <li>
                  <a href="#workshop">Workshop của chúng tôi</a>
                </li>
                <li>
                  <a href="#principles">Nguyên tắc của chúng tôi</a>
                </li>
                <li>
                  <a href="#stories">Câu chuyện thành công</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>Chương trình</h3>
              <ul>
                <li>
                  <a href="#workshop">Workshop lãnh đạo</a>
                </li>
                <li>
                  <a href="#approach">Hiệu suất đội ngũ</a>
                </li>
                <li>
                  <a href="#contact">Khai vấn lãnh đạo</a>
                </li>
                <li>
                  <a href="#pricing">Bảng giá</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>Kết nối</h3>
              <ul>
                <li>
                  <a href="mailto:hello@coachly.co">hello@coachly.co</a>
                </li>
                <li>
                  <a href="tel:+14155550138">+1 (415) 555-0138</a>
                </li>
                <li>
                  <a href="#contact">Đặt buổi gọi miễn phí</a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} Coachly. Bảo lưu mọi quyền.</p>
          <p>Bản thiết kế lấy cảm hứng từ shot Coachly trên Dribbble.</p>
        </div>
        <svg
          className="footer-giant"
          viewBox="0 0 1000 112"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          focusable="false"
        >
          <text x="500" y="118" textAnchor="middle" textLength="990" lengthAdjust="spacingAndGlyphs">
            COACHLY®
          </text>
        </svg>
      </footer>
        </>
      </Localized>
    </LangContext.Provider>
  );
}
