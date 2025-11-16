import { Target, Users, Lightbulb, Award } from 'lucide-react';

interface AboutProps {
  language: 'en' | 'ar';
}

export default function About({ language }: AboutProps) {
  const translations = {
    en: {
      title: 'About Adspire',
      subtitle: 'Your partner in digital excellence',
      intro: 'We are a full-service digital marketing and development agency committed to helping businesses thrive in the digital landscape. Our team combines creativity, strategy, and technical expertise to deliver exceptional results.',
      mission: {
        title: 'Our Mission',
        description: 'To empower businesses with innovative digital solutions that drive growth, enhance brand visibility, and create lasting connections with their audiences.'
      },
      values: [
        {
          title: 'Innovation',
          description: 'We stay ahead of digital trends and continuously evolve our strategies to deliver cutting-edge solutions.'
        },
        {
          title: 'Collaboration',
          description: 'We believe in building strong partnerships with our clients, working together to achieve shared success.'
        },
        {
          title: 'Excellence',
          description: 'We are committed to delivering the highest quality work in everything we do, from strategy to execution.'
        },
        {
          title: 'Results',
          description: 'We focus on measurable outcomes that contribute to your business objectives and bottom line.'
        }
      ],
      whyUs: {
        title: 'Why Choose Adspire',
        reasons: [
          'Proven track record of successful projects',
          'Experienced team of digital experts',
          'Data-driven approach to every campaign',
          'Transparent communication and reporting',
          'Dedicated support throughout your journey',
          'Customized solutions for your unique needs'
        ]
      }
    },
    ar: {
      title: 'عن أدسباير',
      subtitle: 'شريكك في التميز الرقمي',
      intro: 'نحن وكالة خدمات رقمية شاملة ملتزمة بمساعدة الشركات على الازدهار في المشهد الرقمي. يجمع فريقنا بين الإبداع والاستراتيجية والخبرة التقنية لتحقيق نتائج استثنائية.',
      mission: {
        title: 'مهمتنا',
        description: 'تمكين الشركات بحلول رقمية مبتكرة تدفع النمو وتعزز رؤية العلامة التجارية وتخلق روابط دائمة مع جمهورها.'
      },
      values: [
        {
          title: 'الابتكار',
          description: 'نبقى في صدارة الاتجاهات الرقمية ونطور استراتيجياتنا باستمرار لتقديم حلول متطورة.'
        },
        {
          title: 'التعاون',
          description: 'نؤمن ببناء شراكات قوية مع عملائنا، والعمل معاً لتحقيق النجاح المشترك.'
        },
        {
          title: 'التميز',
          description: 'نحن ملتزمون بتقديم أعمال بأعلى جودة في كل ما نقوم به، من الاستراتيجية إلى التنفيذ.'
        },
        {
          title: 'النتائج',
          description: 'نركز على النتائج القابلة للقياس التي تساهم في أهداف عملك والنتائج المالية.'
        }
      ],
      whyUs: {
        title: 'لماذا تختار أدسباير',
        reasons: [
          'سجل حافل من المشاريع الناجحة',
          'فريق من الخبراء الرقميين ذوي الخبرة',
          'نهج مدفوع بالبيانات لكل حملة',
          'تواصل شفاف وتقارير واضحة',
          'دعم مخصص طوال رحلتك',
          'حلول مخصصة لاحتياجاتك الفريدة'
        ]
      }
    }
  };

  const t = translations[language];

  const valueIcons = [
    { icon: Lightbulb, gradient: 'from-yellow-500 to-orange-500' },
    { icon: Users, gradient: 'from-blue-500 to-cyan-500' },
    { icon: Award, gradient: 'from-emerald-500 to-teal-500' },
    { icon: Target, gradient: 'from-orange-500 to-red-500' }
  ];

  return (
    <div className="pt-32 pb-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            {t.title}
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            {t.subtitle}
          </p>
          <p className="text-lg text-gray-400 leading-relaxed">
            {t.intro}
          </p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-3xl p-8 md:p-12 mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              {t.mission.title}
            </h2>
            <p className="text-xl text-orange-50 leading-relaxed">
              {t.mission.description}
            </p>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-4xl font-bold text-white mb-12 text-center">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.values.map((value, index) => {
              const Icon = valueIcons[index].icon;
              const gradient = valueIcons[index].gradient;
              return (
                <div
                  key={index}
                  className="bg-[#252525] rounded-2xl p-8 border border-gray-700 hover:border-orange-500 transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-6`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-[#252525] rounded-3xl p-8 md:p-12 border border-gray-700">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
            {t.whyUs.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {t.whyUs.reasons.map((reason, index) => (
              <div
                key={index}
                className="flex items-start space-x-3"
              >
                <div className="w-6 h-6 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-white text-sm font-bold">{index + 1}</span>
                </div>
                <p className="text-lg text-gray-300">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
