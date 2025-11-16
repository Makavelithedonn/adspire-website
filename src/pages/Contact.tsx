import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

interface ContactProps {
  language: 'en' | 'ar';
}

export default function Contact({ language }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const translations = {
    en: {
      title: 'Get In Touch',
      subtitle: "Let's discuss how we can help grow your business",
      form: {
        name: 'Your Name',
        email: 'Email Address',
        phone: 'Phone Number',
        message: 'Tell us about your project',
        submit: 'Send Message'
      },
      info: {
        title: 'Contact Information',
        email: 'hello@adspire.agency',
        phone: '+1 (555) 123-4567',
        address: '123 Digital Avenue, Tech City, TC 12345'
      },
      success: 'Thank you for reaching out! We will get back to you soon.',
      workingHours: {
        title: 'Working Hours',
        weekdays: 'Monday - Friday: 9:00 AM - 6:00 PM',
        weekend: 'Saturday - Sunday: Closed'
      }
    },
    ar: {
      title: 'تواصل معنا',
      subtitle: 'دعنا نناقش كيف يمكننا مساعدتك في تنمية عملك',
      form: {
        name: 'اسمك',
        email: 'البريد الإلكتروني',
        phone: 'رقم الهاتف',
        message: 'أخبرنا عن مشروعك',
        submit: 'إرسال الرسالة'
      },
      info: {
        title: 'معلومات الاتصال',
        email: 'hello@adspire.agency',
        phone: '+1 (555) 123-4567',
        address: '123 شارع الرقمي، مدينة التقنية، TC 12345'
      },
      success: 'شكراً على تواصلك معنا! سنعود إليك قريباً.',
      workingHours: {
        title: 'ساعات العمل',
        weekdays: 'الإثنين - الجمعة: 9:00 صباحاً - 6:00 مساءً',
        weekend: 'السبت - الأحد: مغلق'
      }
    }
  };

  const t = translations[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(t.success);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  {t.form.name}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#252525] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                  placeholder={t.form.name}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  {t.form.email}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#252525] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                  placeholder={t.form.email}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                  {t.form.phone}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#252525] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                  placeholder={t.form.phone}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  {t.form.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-[#252525] border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors resize-none"
                  placeholder={t.form.message}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 text-white px-8 py-4 rounded-lg hover:bg-orange-600 transition-all hover:shadow-lg hover:shadow-orange-500/30 font-medium text-lg flex items-center justify-center space-x-2"
              >
                <span>{t.form.submit}</span>
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-[#252525] rounded-2xl p-8 border border-gray-700">
              <h2 className="text-2xl font-bold text-white mb-6">{t.info.title}</h2>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Email</p>
                    <a href={`mailto:${t.info.email}`} className="text-white hover:text-orange-500 transition-colors">
                      {t.info.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Phone</p>
                    <a href={`tel:${t.info.phone}`} className="text-white hover:text-orange-500 transition-colors">
                      {t.info.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Address</p>
                    <p className="text-white">{t.info.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">{t.workingHours.title}</h3>
              <div className="space-y-2 text-orange-50">
                <p>{t.workingHours.weekdays}</p>
                <p>{t.workingHours.weekend}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
