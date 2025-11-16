import { Code, Megaphone, Palette, Check } from 'lucide-react';

interface ServicesProps {
  language: 'en' | 'ar';
}

export default function Services({ language }: ServicesProps) {
  const translations = {
    en: {
      title: 'Our Services',
      subtitle: 'Comprehensive digital solutions to elevate your business',
      services: [
        {
          title: 'Website & Application Development',
          description: 'Transform your ideas into powerful digital experiences with custom-built solutions.',
          features: [
            'Custom Website Development',
            'E-commerce Solutions',
            'Mobile App Development',
            'Progressive Web Apps',
            'API Integration',
            'Maintenance & Support'
          ]
        },
        {
          title: 'Advertising',
          description: 'Data-driven advertising strategies that deliver measurable results and maximize ROI.',
          features: [
            'Content Creation',
            'Social Media Account Management',
            'Social Media Ads',
            'Increase Engagement',
            'Campaign Strategy & Planning',
            'Performance Analytics'
          ]
        },
        {
          title: 'Branding',
          description: 'Build a memorable brand identity that resonates with your target audience.',
          features: [
            'Brand Strategy',
            'Logo & Visual Identity',
            'Brand Guidelines',
            'Marketing Materials',
            'Brand Positioning',
            'Rebranding Services'
          ]
        }
      ]
    },
    ar: {
      title: 'خدماتنا',
      subtitle: 'حلول رقمية شاملة للارتقاء بأعمالك',
      services: [
        {
          title: 'تطوير المواقع والتطبيقات',
          description: 'حوّل أفكارك إلى تجارب رقمية قوية مع حلول مخصصة.',
          features: [
            'تطوير المواقع المخصصة',
            'حلول التجارة الإلكترونية',
            'تطوير تطبيقات الهاتف',
            'تطبيقات الويب التقدمية',
            'تكامل واجهات برمجة التطبيقات',
            'الصيانة والدعم'
          ]
        },
        {
          title: 'الإعلان',
          description: 'استراتيجيات إعلانية مدفوعة بالبيانات تحقق نتائج قابلة للقياس وتزيد عائد الاستثمار.',
          features: [
            'إنشاء المحتوى',
            'إدارة حسابات وسائل التواصل الاجتماعي',
            'إعلانات وسائل التواصل الاجتماعي',
            'زيادة التفاعل',
            'استراتيجية وتخطيط الحملات',
            'تحليلات الأداء'
          ]
        },
        {
          title: 'بناء العلامة التجارية',
          description: 'بناء هوية علامة تجارية لا تُنسى تتناغم مع جمهورك المستهدف.',
          features: [
            'استراتيجية العلامة التجارية',
            'الشعار والهوية البصرية',
            'دليل العلامة التجارية',
            'المواد التسويقية',
            'تموضع العلامة التجارية',
            'خدمات إعادة العلامة التجارية'
          ]
        }
      ]
    }
  };

  const t = translations[language];

  const serviceIcons = [
    { icon: Code, gradient: 'from-blue-500 to-cyan-500' },
    { icon: Megaphone, gradient: 'from-orange-500 to-red-500' },
    { icon: Palette, gradient: 'from-emerald-500 to-teal-500' }
  ];

  return (
    <div className="pt-32 pb-20 px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            {t.title}
          </h1>
          <p className="text-xl text-gray-300">
            {t.subtitle}
          </p>
        </div>

        <div className="space-y-16">
          {t.services.map((service, index) => {
            const Icon = serviceIcons[index].icon;
            const gradient = serviceIcons[index].gradient;
            return (
              <div
                key={index}
                className="bg-[#252525] rounded-3xl p-8 md:p-12 border border-gray-700 hover:border-orange-500 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>

                  <div className="flex-1">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                      {service.title}
                    </h2>
                    <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {service.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-center space-x-3 text-gray-300"
                        >
                          <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                            <Check className="w-4 h-4 text-orange-500" />
                          </div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
