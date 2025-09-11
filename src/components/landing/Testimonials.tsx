'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'سارا احمدی',
      role: 'توسعه‌دهنده ارشد Node.js در Stripe',
      image:
        'https://images.unsplash.com/photo-1494790108755-2616b332c123?w=150&h=150&fit=crop&crop=face',
      quote:
        'منتورینگ کاملاً مسیر شغلی من را متحول کرد. در طی ۸ ماه، از مشکل با مفاهیم پایه تا کسب پست ارشد در Stripe رسیدم. راهنمایی شخصی تمام تفاوت را ساخت.',
      rating: 5,
    },
    {
      name: 'مارکوس جانسون',
      role: 'مهندس Full Stack در Netflix',
      image:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      quote:
        '۲ سال خودآموزی کردم با پیشرفت کم. این برنامه منتورینگ وضوح و جهت به من داد. حالا با اعتماد به نفس برنامه‌های مقیاس‌پذیر در Netflix می‌سازم.',
      rating: 5,
    },
    {
      name: 'اِما رودریگز',
      role: 'توسعه‌دهنده Backend در Shopify',
      image:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      quote:
        'فقط بررسی کدها ارزش سرمایه‌گذاری را داشت. یادگیری نوشتن کد تمیز و قابل نگهداری Node.js در اوایل کار من برای موفقیت آماده‌ام کرد. به شدت توصیه می‌کنم!',
      rating: 5,
    },
    {
      name: 'دیوید کیم',
      role: 'توسعه‌دهنده ارشد در Airbnb',
      image:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      quote:
        'رویکرد مبتنی بر پروژه کمک کرد پورتفولیو قوی‌ای بسازم. نه تنها Node.js بلکه نحوه طراحی و استقرار برنامه‌های تولید یاد گرفتم. تغییر بازی برای شغلم.',
      rating: 5,
    },
  ];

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
              داستان‌های
              <span className="mt-2 block bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                موفقیت
              </span>
            </h2>
            <p className="text-xl leading-relaxed font-light text-slate-600">
              به صدها توسعه‌دهنده بپیوندید که شغل خود را از طریق یادگیری با
              منتور تسریع کرده‌اند
            </p>
          </motion.div>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full border-0 bg-gradient-to-br from-white to-slate-50 shadow-lg transition-all duration-300 hover:shadow-xl">
                <CardContent className="p-8 text-right">
                  <div className="mb-6 flex flex-row-reverse items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="h-16 w-16 rounded-full object-cover"
                    />
                    <div className="text-right">
                      <h3 className="text-lg font-bold text-slate-900">
                        {testimonial.name}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>

                  <div className="mb-4 flex items-center justify-end">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-5 w-5 fill-current text-yellow-400"
                      />
                    ))}
                  </div>

                  <div className="relative">
                    <Quote className="absolute -top-2 -right-2 h-8 w-8 text-blue-200" />
                    <p className="pr-6 leading-relaxed text-slate-700 italic">
                      "{testimonial.quote}"
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="mb-6 text-sm text-slate-500">
            مورد اعتماد توسعه‌دهندگان در
          </p>
          <div className="flex items-center justify-center gap-12 opacity-60">
            <div className="text-2xl font-bold text-slate-400">Google</div>
            <div className="text-2xl font-bold text-slate-400">Netflix</div>
            <div className="text-2xl font-bold text-slate-400">Stripe</div>
            <div className="text-2xl font-bold text-slate-400">Airbnb</div>
            <div className="text-2xl font-bold text-slate-400">Shopify</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
