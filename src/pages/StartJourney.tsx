import { useState, FormEvent } from 'react';
import { Send, Building2, User, Mail, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';

interface StartJourneyProps {
  language: 'en' | 'ar';
}

const StartJourney = ({ language }: StartJourneyProps) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    clientType: '',
    preferredContact: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const content = {
    en: {
      title: 'Start Your Journey',
      subtitle: 'Tell us about yourself and let\'s create something amazing together',
      fullName: 'Full Name',
      fullNamePlaceholder: 'John Doe',
      email: 'Email Address',
      emailPlaceholder: 'john@example.com',
      clientType: 'I am a...',
      company: 'Company',
      personal: 'Personal',
      preferredContact: 'Preferred Contact Method',
      contactEmail: 'Email',
      contactPhone: 'Phone',
      contactWhatsApp: 'WhatsApp',
      message: 'Message (Optional)',
      messagePlaceholder: 'Tell us about your project or goals...',
      submit: 'Start My Journey',
      submitting: 'Submitting...',
      successTitle: 'Thank You!',
      successMessage: 'We\'ve received your information and will get in touch soon.',
      errorTitle: 'Oops!',
      errorMessage: 'Something went wrong. Please try again.',
      submitAnother: 'Submit Another'
    },
    ar: {
      title: 'ابدأ رحلتك',
      subtitle: 'أخبرنا عن نفسك ودعنا نصنع شيئًا مذهلاً معًا',
      fullName: 'الاسم الكامل',
      fullNamePlaceholder: 'محمد أحمد',
      email: 'البريد الإلكتروني',
      emailPlaceholder: 'example@domain.com',
      clientType: 'أنا...',
      company: 'شركة',
      personal: 'فرد',
      preferredContact: 'طريقة التواصل المفضلة',
      contactEmail: 'البريد الإلكتروني',
      contactPhone: 'الهاتف',
      contactWhatsApp: 'واتساب',
      message: 'رسالة (اختياري)',
      messagePlaceholder: 'أخبرنا عن مشروعك أو أهدافك...',
      submit: 'ابدأ رحلتي',
      submitting: 'جارٍ الإرسال...',
      successTitle: 'شكراً لك!',
      successMessage: 'تلقينا معلوماتك وسنتواصل معك قريبًا.',
      errorTitle: 'عذراً!',
      errorMessage: 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
      submitAnother: 'إرسال آخر'
    }
  };

  const t = content[language];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.email || !formData.clientType || !formData.preferredContact) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const { supabase } = await import('../lib/supabase');

      const { error } = await supabase
        .from('contact_submissions')
        .insert([
          {
            full_name: formData.fullName,
            email: formData.email,
            client_type: formData.clientType,
            preferred_contact: formData.preferredContact,
            message: formData.message
          }
        ]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({
        fullName: '',
        email: '',
        clientType: '',
        preferredContact: '',
        message: ''
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'Unknown error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitStatus('idle');
    setErrorMessage('');
  };

  if (submitStatus === 'success') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a] flex items-center justify-center px-4 py-20">
        <div className="max-w-md w-full text-center">
          <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-12 border border-white/10 shadow-2xl">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-400" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">{t.successTitle}</h2>
            <p className="text-gray-300 mb-8">{t.successMessage}</p>
            <button
              onClick={resetForm}
              className="px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full font-semibold hover:from-orange-600 hover:to-amber-600 transition-all duration-300 shadow-lg hover:shadow-orange-500/50"
            >
              {t.submitAnother}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a] px-4 py-20">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 bg-gradient-to-r from-orange-400 via-amber-400 to-orange-400 bg-clip-text text-transparent">
            {t.title}
          </h1>
          <p className="text-xl text-gray-300">{t.subtitle}</p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
          {submitStatus === 'error' && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-red-400 font-semibold">{t.errorTitle}</p>
                <p className="text-red-300 text-sm">{errorMessage || t.errorMessage}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-white font-semibold mb-2 flex items-center gap-2">
                <User className="w-4 h-4" />
                {t.fullName}
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder={t.fullNamePlaceholder}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-2 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {t.email}
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder={t.emailPlaceholder}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-all duration-300"
              />
            </div>

            <div>
              <label className="block text-white font-semibold mb-3">{t.clientType}</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, clientType: 'company' })}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center gap-2 ${
                    formData.clientType === 'company'
                      ? 'border-orange-400 bg-orange-400/10 text-orange-400'
                      : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/20'
                  }`}
                >
                  <Building2 className="w-6 h-6" />
                  <span className="font-semibold">{t.company}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, clientType: 'personal' })}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 flex flex-col items-center gap-2 ${
                    formData.clientType === 'personal'
                      ? 'border-orange-400 bg-orange-400/10 text-orange-400'
                      : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/20'
                  }`}
                >
                  <User className="w-6 h-6" />
                  <span className="font-semibold">{t.personal}</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-white font-semibold mb-3">{t.preferredContact}</label>
              <div className="grid grid-cols-3 gap-3">
                {['email', 'phone', 'whatsapp'].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setFormData({ ...formData, preferredContact: method })}
                    className={`px-4 py-3 rounded-xl border-2 transition-all duration-300 font-semibold ${
                      formData.preferredContact === method
                        ? 'border-orange-400 bg-orange-400/10 text-orange-400'
                        : 'border-white/10 bg-white/5 text-gray-300 hover:border-white/20'
                    }`}
                  >
                    {method === 'email' && t.contactEmail}
                    {method === 'phone' && t.contactPhone}
                    {method === 'whatsapp' && t.contactWhatsApp}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                {t.message}
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder={t.messagePlaceholder}
                rows={4}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/20 transition-all duration-300 resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || !formData.fullName || !formData.email || !formData.clientType || !formData.preferredContact}
              className="w-full py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold text-lg hover:from-orange-600 hover:to-amber-600 transition-all duration-300 shadow-lg hover:shadow-orange-500/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>{t.submitting}</>
              ) : (
                <>
                  {t.submit}
                  <Send className="w-5 h-5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StartJourney;
