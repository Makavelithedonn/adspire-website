import { ArrowRight, Code, Megaphone, Palette, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HomeProps {
  language: 'en' | 'ar';
}

export default function Home({ language }: HomeProps) {
  const translations = {
    en: {
      hero: {
        badge: 'Transform Your Digital Presence',
        headline: 'Ambition in Every Campaign.',
        subtitle: 'We craft exceptional digital experiences that drive growth, build brand loyalty, and deliver measurable results.',
        cta1: 'Start Your Journey',
        cta2: 'View Our Work'
      },
      stats: [
        { number: '150+', label: 'Projects Completed' },
        { number: '98%', label: 'Client Satisfaction' },
        { number: '50+', label: 'Happy Clients' }
      ],
      services: {
        title: 'Our Services',
        subtitle: 'Comprehensive solutions tailored to accelerate your business growth',
        items: [
          {
            title: 'Website & Application Development',
            description: 'Custom-built websites and applications that drive results and deliver exceptional user experiences.',
            details: []
          },
          {
            title: 'Advertising',
            description: 'Strategic campaigns across digital platforms to maximize your reach and ROI.',
            details: [
              'Content Creation',
              'Social Media Account Management',
              'Social Media Ads',
              'Increase Engagement'
            ]
          },
          {
            title: 'Branding',
            description: 'Cohesive brand identities that resonate with your audience and stand out in the market.',
            details: []
          }
        ],
        learnMore: 'Learn More'
      },
      cta: {
        title: 'Ready to Transform Your Brand?',
        subtitle: "Let's collaborate to bring your vision to life and create something extraordinary together.",
        button: 'Schedule a Consultation'
      }
    },
    ar: {
      hero: {
        badge: 'حوّل حضورك الرقمي',
        headline: 'طموح في كل حملة.',
        subtitle: 'نصمم تجارب رقمية استثنائية تحفز النمو، وتبني ولاء العلامة التجارية، وتحقق نتائج قابلة للقياس.',
        cta1: 'ابدأ رحلتك',
        cta2: 'شاهد أعمالنا'
      },
      stats: [
        { number: '150+', label: 'مشروع مكتمل' },
        { number: '98%', label: 'رضا العملاء' },
        { number: '50+', label: 'عميل سعيد' }
      ],
      services: {
        title: 'خدماتنا',
        subtitle: 'حلول شاملة مصممة خصيصاً لتسريع نمو أعمالك',
        items: [
          {
            title: 'تطوير المواقع والتطبيقات',
            description: 'مواقع وتطبيقات مخصصة تحقق النتائج وتقدم تجارب مستخدم استثنائية.',
            details: []
          },
          {
            title: 'الإعلان',
            description: 'حملات استراتيجية عبر المنصات الرقمية لزيادة وصولك وعائد استثمارك.',
            details: [
              'إنشاء المحتوى',
              'إدارة حسابات وسائل التواصل الاجتماعي',
              'إعلانات وسائل التواصل الاجتماعي',
              'زيادة التفاعل'
            ]
          },
          {
            title: 'بناء العلامة التجارية',
            description: 'هويات علامة تجارية متماسكة تتناغم مع جمهورك وتبرز في السوق.',
            details: []
          }
        ],
        learnMore: 'اعرف المزيد'
      },
      cta: {
        title: 'مستعد لتحويل علامتك التجارية؟',
        subtitle: 'دعنا نتعاون لتحقيق رؤيتك وإنشاء شيء استثنائي معاً.',
        button: 'احجز استشارة'
      }
    }
  };

  const t = translations[language];

  const serviceIcons = [
    { icon: Code, gradient: 'from-blue-500 to-cyan-500' },
    { icon: Megaphone, gradient: 'from-orange-500 to-red-500' },
    { icon: Palette, gradient: 'from-emerald-500 to-teal-500' }
  ];

  return (
    <>
      <section className="pt-32 pb-20 px-6 lg:px-8 relative">
        <div
          className="absolute inset-0 opacity-5 bg-center bg-no-repeat bg-contain"
          style={{ backgroundImage: "url('/logo for digital marketing and advertising agency the company name is adspire.jpg')" }}
        />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-orange-500/10 px-4 py-2 rounded-full mb-8">
              <Sparkles className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-medium text-orange-500">{t.hero.badge}</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              {t.hero.headline}
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link to="/start-journey" className="group bg-orange-500 text-white px-8 py-4 rounded-full hover:bg-orange-600 transition-all hover:shadow-xl hover:shadow-orange-500/30 font-medium text-lg flex items-center space-x-2">
                <span>{t.hero.cta1}</span>
                <ArrowRight className={`w-5 h-5 transition-transform ${language === 'ar' ? 'group-hover:-translate-x-1 rotate-180' : 'group-hover:translate-x-1'}`} />
              </Link>
              <Link to="/services" className="bg-transparent text-white px-8 py-4 rounded-full border-2 border-gray-600 hover:border-orange-500 hover:text-orange-500 transition-all font-medium text-lg">
                {t.hero.cta2}
              </Link>
            </div>

            <div className="mt-16">
              <img
                src="/logo for digital marketing and advertising agency the company name is adspire.jpg"
                alt="Adspire"
                className="mx-auto rounded-2xl shadow-2xl max-w-2xl w-full hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 lg:px-8 bg-[#252525]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t.services.title}
            </h2>
            <p className="text-xl text-gray-300">
              {t.services.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {t.services.items.map((service, index) => {
              const Icon = serviceIcons[index].icon;
              const gradient = serviceIcons[index].gradient;
              return (
                <div
                  key={index}
                  className="group bg-[#252525] rounded-2xl p-8 border border-gray-700 hover:border-orange-500 hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {service.details && service.details.length > 0 && (
                    <ul className="mb-6 space-y-2">
                      {service.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="text-gray-400 flex items-center space-x-2">
                          <span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <Link to="/services" className="text-orange-500 font-medium flex items-center space-x-2 group-hover:space-x-3 transition-all">
                    <span>{t.services.learnMore}</span>
                    <ArrowRight className={`w-4 h-4 ${language === 'ar' ? 'rotate-180' : ''}`} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 lg:px-8 bg-gradient-to-br from-orange-500 to-red-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t.cta.title}
          </h2>
          <p className="text-xl text-orange-50 mb-10">
            {t.cta.subtitle}
          </p>
          <Link to="/contact" className="group bg-white text-orange-600 px-8 py-4 rounded-full hover:bg-gray-50 transition-all hover:shadow-2xl font-medium text-lg flex items-center space-x-2 mx-auto w-fit">
            <span>{t.cta.button}</span>
            <ArrowRight className={`w-5 h-5 transition-transform ${language === 'ar' ? 'group-hover:-translate-x-1 rotate-180' : 'group-hover:translate-x-1'}`} />
          </Link>
        </div>
      </section>
    </>
  );
}
