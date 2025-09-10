import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, MessageCircle, Calendar, Mail } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    experience: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-24 bg-white" dir="rtl">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              آماده تحول
              <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent block mt-2">
                شغل خود هستید؟
              </span>
            </h2>
            <p className="text-xl text-slate-600 font-light leading-relaxed">
              جلسه مشاوره رایگان برای بحث در مورد اهداف خود و دیدن تناسب ما
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact options */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-blue-100/50">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center w-14 h-14 bg-blue-600 rounded-xl mx-auto mb-4">
                  <Calendar className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">مشاوره رایگان</h3>
                <p className="text-slate-600 text-sm mb-4">جلسه استراتژی ۳۰ دقیقه‌ای برای بحث اهداف شما</p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  رزرو تماس رایگان
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-emerald-50 to-emerald-100/50">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center w-14 h-14 bg-emerald-600 rounded-xl mx-auto mb-4">
                  <MessageCircle className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">سؤالات سریع</h3>
                <p className="text-slate-600 text-sm mb-4">پاسخ سؤالات درباره برنامه منتورینگ</p>
                <Button variant="outline" className="w-full border-emerald-200 hover:border-emerald-300">
                  ارسال پیام
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-50 to-purple-100/50">
              <CardContent className="p-6 text-center">
                <div className="flex items-center justify-center w-14 h-14 bg-purple-600 rounded-xl mx-auto mb-4">
                  <Mail className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">ایمیل مستقیم</h3>
                <p className="text-slate-600 text-sm mb-4 text-left">alex@nodejsmentor.com</p>
                <Button variant="outline" className="w-full border-purple-200 hover:border-purple-300">
                  ارسال ایمیل
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-slate-50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-6 text-right">همین امروز شروع کنید</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 block text-right">نام</label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="نام کامل شما"
                        required
                        className="border-slate-200 focus:border-blue-500 text-right"
                        dir="rtl"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 block text-right">ایمیل</label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                        className="border-slate-200 focus:border-blue-500 text-left"
                        dir="ltr"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 block text-right">سطح تجربه فعلی</label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      required
                      className="w-full px-3 py-2 border border-slate-200 rounded-md focus:outline-none focus:border-blue-500 text-right"
                      dir="rtl"
                    >
                      <option value="">سطح خود را انتخاب کنید</option>
                      <option value="absolute-beginner">مبتدی کامل</option>
                      <option value="some-js-experience">تجربه جاوااسکریپت</option>
                      <option value="junior-developer">توسعه‌دهنده مبتدی</option>
                      <option value="career-changer">تغییر مسیر شغلی</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 block text-right">درباره اهداف خود بگویید</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="چه هدفی دارید؟ با چه چالش‌هایی روبرو هستید؟"
                      rows={4}
                      className="border-slate-200 focus:border-blue-500 text-right"
                      dir="rtl"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white font-medium py-3"
                  >
                    سفر خود را شروع کنید
                    <ArrowLeft className="mr-2 w-5 h-5" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}