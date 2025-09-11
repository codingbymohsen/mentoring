'use client';

import { useState } from 'react';

import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Mail, MessageCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    experience: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission logic here
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="bg-white py-24" dir="rtl">
      <div className="container mx-auto px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-4xl font-bold text-slate-900 md:text-5xl">
              آماده تحول
              <span className="mt-2 block bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                شغل خود هستید؟
              </span>
            </h2>
            <p className="text-xl leading-relaxed font-light text-slate-600">
              جلسه مشاوره رایگان برای بحث در مورد اهداف خود و دیدن تناسب ما
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Contact options */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <Card className="border-0 bg-gradient-to-br from-blue-50 to-blue-100/50 shadow-lg transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600">
                  <Calendar className="h-7 w-7 text-white" />
                </div>
                <h3 className="mb-2 font-bold text-slate-900">مشاوره رایگان</h3>
                <p className="mb-4 text-sm text-slate-600">
                  جلسه استراتژی ۳۰ دقیقه‌ای برای بحث اهداف شما
                </p>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  رزرو تماس رایگان
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 bg-gradient-to-br from-emerald-50 to-emerald-100/50 shadow-lg transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-600">
                  <MessageCircle className="h-7 w-7 text-white" />
                </div>
                <h3 className="mb-2 font-bold text-slate-900">سؤالات سریع</h3>
                <p className="mb-4 text-sm text-slate-600">
                  پاسخ سؤالات درباره برنامه منتورینگ
                </p>
                <Button
                  variant="outline"
                  className="w-full border-emerald-200 hover:border-emerald-300"
                >
                  ارسال پیام
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 bg-gradient-to-br from-purple-50 to-purple-100/50 shadow-lg transition-all duration-300 hover:shadow-xl">
              <CardContent className="p-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-600">
                  <Mail className="h-7 w-7 text-white" />
                </div>
                <h3 className="mb-2 font-bold text-slate-900">ایمیل مستقیم</h3>
                <p className="mb-4 text-left text-sm text-slate-600">
                  alex@nodejsmentor.com
                </p>
                <Button
                  variant="outline"
                  className="w-full border-purple-200 hover:border-purple-300"
                >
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
            <Card className="border-0 bg-gradient-to-br from-white to-slate-50 shadow-xl">
              <CardContent className="p-8">
                <h3 className="mb-6 text-right text-2xl font-bold text-slate-900">
                  همین امروز شروع کنید
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <label className="block text-right text-sm font-medium text-slate-700">
                        نام
                      </label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="نام کامل شما"
                        required
                        className="border-gray-200 text-right focus:border-blue-500"
                        dir="rtl"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-right text-sm font-medium text-slate-700">
                        ایمیل
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                        className="border-gray-200 text-left focus:border-blue-500"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-right text-sm font-medium text-slate-700">
                      سطح تجربه فعلی
                    </label>
                    <select
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      required
                      className="w-full rounded-md border border-gray-200 px-3 py-2 text-right focus:border-blue-500 focus:outline-none"
                      dir="rtl"
                    >
                      <option value="">سطح خود را انتخاب کنید</option>
                      <option value="absolute-beginner">مبتدی کامل</option>
                      <option value="some-js-experience">
                        تجربه جاوااسکریپت
                      </option>
                      <option value="junior-developer">
                        توسعه‌دهنده مبتدی
                      </option>
                      <option value="career-changer">تغییر مسیر شغلی</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-right text-sm font-medium text-slate-700">
                      درباره اهداف خود بگویید
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="چه هدفی دارید؟ با چه چالش‌هایی روبرو هستید؟"
                      rows={4}
                      className="border-gray-200 text-right focus:border-blue-500"
                      dir="rtl"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 py-3 font-medium text-white hover:from-blue-700 hover:to-emerald-700"
                  >
                    سفر خود را شروع کنید
                    <ArrowLeft className="mr-2 h-5 w-5" />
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
