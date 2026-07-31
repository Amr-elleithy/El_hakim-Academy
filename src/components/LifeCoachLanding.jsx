import {FaInstagram, FaFacebookF, FaXTwitter, FaYoutube, FaWhatsapp, FaTiktok} from "react-icons/fa6";
import { FaTelegramPlane } from "react-icons/fa";
import logo from "../assets/logo.jpg";
import background from "../assets/background1.jpeg";
import { useState } from "react";
import { Menu, X, UserCheck, Sprout, Heart, Users, Compass, Sparkles } from "lucide-react";
import Reveal from "./reveal";

export default function LifeCoachLanding() {
  const [open, setOpen] = useState(false);
  const whatsappNumber = "+201003089345";
  const defaultMessage = encodeURIComponent("مرحباً بك! أود الاستفسار عن الجلسات الاستشارية المتاحة.",);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${defaultMessage}`;
  const cards = [
    {
      icon: UserCheck,
      title: "الاستشارات الفردية",
      text: "جلسات خاصة توفر مساحة آمنة للفهم والدعم، تساعدك على التعامل مع العلاقات والمشاعر والقرارات الحياتية بصورة أكثر وعيًا واتزانًا.",
    },
    {
      icon: Sprout,
      title: "رخصة وعي",
      text: "رحلة لفهم النفس وتأثير الأفكار والمشاعر على العلاقات والقرارات والنتائج، للوصول إلى حياة أكثر وعيًا واتزانًا.",
    },
    {
      icon: Heart,
      title: "رخصة علاقات",
      text: "تعلم بناء علاقات صحية قائمة على الاحترام والتفاهم والأمان، والتعامل مع الخلافات بوعي ونضج.",
    },
    {
      icon: Users,
      title: "رخصة تربية",
      text: "برنامج يساعد الآباء والمربين على فهم الأبناء، وبناء علاقة صحية تدعم نموهم النفسي والعاطفي والفكري.",
    },
    {
      icon: Compass,
      title: "المسار",
      text: "رحلة تربوية متكاملة لفهم احتياجات الأبناء، وتطوير أساليب التربية، وبناء شخصية متوازنة وقادرة على تحمل المسؤولية.",
    },
    {
      icon: Sparkles,
      title: "خطوات واعية",
      text: "برنامج عملي يحول الفهم إلى تطبيق، والوعي إلى سلوك، والمعرفة إلى نتائج حقيقية في الحياة.",
    },
  ];
  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 -z-10 bg-slate-900"
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center-50px",
          backgroundRepeat: "no-repeat",
        }}
      />
      {/* Header */}
      <header className="sticky top-0 z-50 py-4">
        <div dir="rtl" className="container rounded-2xl bg-white/15 backdrop-blur-xl border border-white/20 shadow-xl">
          <div className="flex items-center justify-between p-4">
            {/* Logo */}
            <img src={logo} alt="Life Coach Logo" className="h-12 w-auto object-contain"/>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-10 text-[15px] font-semibold text-white">
              <a href="#about" className="hover:text-emerald-300 font-cairo">
                {" "}
                عن الكوتش
              </a>
              <a href="#services" className="hover:text-emerald-300 font-cairo">
                {" "}
                الخدمات والجلسات
              </a>
              <a href="#contact" className="hover:text-emerald-300 font-cairo">
                {" "}
                تواصل معنا
              </a>
            </nav>

            {/* Desktop WhatsApp */}
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full">
              <FaWhatsapp size={20} />
              <span className="font-cairo">تواصل عبر واتساب</span>
            </a>

            {/* Mobile Menu Button */}
            <button onClick={() => setOpen(!open)} className="md:hidden text-white">
              {open ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {open && (
            <div className="md:hidden border-t border-white/20 px-4 pb-4">
              <nav className="flex flex-col gap-4 text-white font-semibold mt-4">
                <a href="#about" onClick={() => setOpen(false)}>
                  {" "}
                  عن الكوتش
                </a>
                <a href="#services" onClick={() => setOpen(false)}>
                  {" "}
                  الخدمات والجلسات
                </a>
                <a href="#contact" onClick={() => setOpen(false)}>
                  {" "}
                  تواصل معنا
                </a>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex justify-center items-center gap-2 bg-emerald-600 py-3 rounded-full mt-2">
                  <FaWhatsapp size={20} /> تواصل عبر واتساب
                </a>
              </nav>
            </div>
          )}
        </div>
      </header>

      <section id="about" className="py-20 ">
        <div className="container">
          {/* Title */}
          <Reveal delay={0.25}>
            <div className="text-center max-w-3xl mx-auto">
              <span className="block mb-6 text-emerald-400 text-xl font-cairo">
                رحلة نحو فهم أعمق للحياة
              </span>

              <h2 className="mt-3 text-5xl font-bold text-white/90 font-cairo">
                من هو عماد الحكيم؟
              </h2>

              <p className="mt-6 text-lg leading-9 text-white/80 font-cairo">
                استشاري، ومدرب، ومعالج نفسي، ومؤلف، ومؤسس أكاديمية الحكيم
                للاستشارات والتدريب.
                <br />
                <br />
                أؤمن أن التغيير الحقيقي لا يبدأ بالمعلومة... بل يبدأ بفهم
                الإنسان لنفسه، واكتشاف أنماطه، ثم تحويل هذا الوعي إلى حياة أكثر
                اتزانًا وسلامًا.
              </p>
            </div>
          </Reveal>

          {/* Intro */}
          <Reveal delay={0.25}>
            <div className="mt-16 border border-emerald-100 rounded-3xl p-10 bg-gradient-to-b from-black/40 via-black/20 to-black/40" dir="rtl">
              <h3 className="text-2xl font-bold text-white/90 mb-5 font-cairo">
                ماذا نقدم؟
              </h3>

              <p className="text-lg leading-9 text-white/90 font-cairo">
                يسعدني اهتمامك.
              </p>

              <p className="mt-4 text-white/90 leading-9 font-cairo">
                ما نقدمه هو مساحات متنوعة للفهم والتغيير والنمو، تساعد الإنسان
                على رؤية نفسه وحياته بصورة أوضح، والانتقال من الحيرة والتكرار
                إلى الوعي والاختيار.
              </p>
            </div>
          </Reveal>

          {/* Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16" dir="rtl">
            {cards.map((card, index) => {
              const IconComponent = card.icon;
              return (
                <Reveal key={card.title} delay={index * 0.25} className="h-full">
                  <div className="h-full flex flex-col rounded-2xl border p-7 transition-all duration-300 font-cairo">
                    <h3 className="flex items-center gap-3 font-bold text-xl mb-4 text-emerald-400">
                      <IconComponent className="w-6 h-6 text-emerald-400 shrink-0" />
                      <span>{card.title}</span>
                    </h3>
                    <p className="flex-1 text-white/90 leading-8">{card.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Book */}
          <Reveal delay={0.25}>
            <div className="mt-16 rounded-3xl bg-gradient-to-b from-black/40 via-black/20 to-black/40 text-white p-10" dir="rtl">
              <h3 className="text-2xl font-bold mb-5 font-cairo">📖 كتاب قوة السؤال</h3>

              <p className="leading-9 text-white/80 font-cairo">
                كتاب يساعد على توسيع الوعي، والنظر إلى الحياة من زوايا مختلفة،
                واكتشاف احتمالات وفرص جديدة...
              </p>

              <blockquote className="mt-6 border-r-4 border-emerald-500 pr-5 italic text-xl font-cairo">
                "أحيانًا سؤال واحد صادق... يفتح بابًا لم تستطع مئات الإجابات أن
                تفتحه."
              </blockquote>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="text-center mt-20 max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold text-white/90 font-cairo">
                ...لأن المشكلة ليست نقص المعلومات
              </h3>

              <p className="mt-6 text-lg leading-9 text-white/90 font-cairo">
                أغلب الناس لا تعاني من نقص المعرفة، بل من صعوبة رؤية نفسها
                بوضوح. لذلك صُممت جميع البرامج والجلسات لتساعد الإنسان على فهم
                نفسه، وتحسين علاقاته، وتطوير مهاراته، وبناء حياة أكثر اتزانًا
                وسلامًا ووعيًا.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="services" className="py-24 bg-gradient-to-b from-black/40 via-black/20 to-black/40">
        <Reveal delay={0.25}>
          <div className="container text-center">
            <span className="inline-block px-5 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/20 text-emerald-300 font-cairo">
              جلسات استشارية وتطوير شخصي
            </span>

            <h1 className="mt-8 text-5xl md:text-6xl font-cairo text-white leading-tight">
              ابتدئ رحلتك نحو
              <span className="block mt-5 text-emerald-400 font-cairo">
                التغيير وتحقيق أهدافك
              </span>
            </h1>

            <p className="mt-8 text-xl leading-10 text-white/80 max-w-3xl mx-auto font-cairo">
              نساعدك على اكتشاف شغفك، وتجاوز التحديات النفسية والمهنية، وبناء
              حياة أكثر اتزانًا ووعيًا تحقق فيها طموحاتك.
            </p>

            <div className="mt-12 flex justify-center">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-xl hover:scale-105 transition-all duration-300">
                <FaWhatsapp size={22} />
                احجز جلستك الآن
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <footer id="contact" className="py-1 bg-black/35 backdrop-blur-sm border-t border-white/10">
        <Reveal delay={0.25}>
          <div className="container">
            {/* Title */}

            <div className="text-center">
              <h3 className="text-2xl font-cairo text-white">
                لزيارة حساباتنا على مواقع التواصل
              </h3>

              <p className="mt-2 text-white/80 font-cairo">
                يسعدنا تواصلك عبر وسائل التواصل الاجتماعي أو من خلال واتساب.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex justify-center flex-wrap gap-4 mt-8">
              {[
                {
                  href: "https://www.instagram.com/emad.elhakim",
                  icon: <FaInstagram size={20} />,
                  hover: "hover:bg-pink-600",
                },
                {
                  href: "https://www.youtube.com/@Emadelhakim",
                  icon: <FaYoutube size={20} />,
                  hover: "hover:bg-red-600",
                },
                {
                  href: "https://x.com/emadelhakim77",
                  icon: <FaXTwitter size={20} />,
                  hover: "hover:bg-black",
                },
                {
                  href: "https://www.facebook.com/EmadElhakim.official",
                  icon: <FaFacebookF size={20} />,
                  hover: "hover:bg-blue-600",
                },
                {
                  href: "https://t.me/+201003089345",
                  icon: <FaTelegramPlane size={20} />,
                  hover: "hover:bg-sky-500",
                },
                {
                  href: "https://www.tiktok.com/@emad_elhakim",
                  icon: <FaTiktok size={20} />,
                  hover: "hover:bg-white hover:text-black",
                },
              ].map(({ href, icon, hover }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={`w-11 h-11 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white transition-all duration-300 hover:scale-110 ${hover}`}>
                  {icon}
                </a>
              ))}
            </div>

            {/* Divider */}
            <div className="mt-8 border-t border-white/10" />

            {/* Copyright */}
            <p className="mt-4 text-center text-xs text-white/90 font-cairo">
              © {new Date().getFullYear()} جميع الحقوق محفوظة | عماد الحكيم
            </p>
          </div>
        </Reveal>
      </footer>
    </div>
  );
}