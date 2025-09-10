import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function Testimonials() {
  const testimonials = [
    {
      name: "سارا احمدی",
      role: "توسعه‌دهنده ارشد Node.js در Stripe",
      image: "https://images.unsplash.com/photo-1494790108755-2616b332c123?w=150&h=150&fit=crop&crop=face",
      quote: "منتورینگ کاملاً مسیر شغلی من را متحول کرد. در طی ۸ ماه، از مشکل با مفاهیم پایه تا کسب پست ارشد در Stripe رسیدم. راهنمایی شخصی تمام تفاوت را ساخت.",
      rating: 5
    },
    {
      name: "مارکوس جانسون",
      role: "مهندس Full Stack در Netflix",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      quote: "۲ سال خودآموزی کردم با پیشرفت کم. این برنامه منتورینگ وضوح و جهت به من داد. حالا با اعتماد به نفس برنامه‌های مقیاس‌پذیر در Netflix می‌سازم.",
      rating: 5
    },
    {
      name: "اِما رودریگز",
      role: "توسعه‌دهنده Backend در Shopify",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      quote: "فقط بررسی کدها ارزش سرمایه‌گذاری را داشت. یادگیری نوشتن کد تمیز و قابل نگهداری Node.js در اوایل کار من برای موفقیت آماده‌ام کرد. به شدت توصیه می‌کنم!",
      rating: 5
    },
    {
      name: "دیوید کیم",
      role: "توسعه‌دهنده ارشد در Airbnb",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      quote: "رویکرد مبتنی بر پروژه کمک کرد پورتفولیو قوی‌ای بسازم. نه تنها Node.js بلکه نحوه طراحی و استقرار برنامه‌های تولید یاد گرفتم. تغییر بازی برای شغلم.",
      rating: 5
    }
  ];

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
              داستان‌های
              <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent block mt-2">
                موفقیت
              </span>
            </h2>
            <p className="text-xl text-slate-600 font-light leading-relaxed">
              به صدها توسعه‌دهنده بپیوندید که شغل خود را از طریق یادگیری با منتور تسریع کرده‌اند
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-slate-50">
                <CardContent className="p-8 text-right">
                  <div className="flex items-center gap-4 mb-6 flex-row-reverse">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="text-right">
                      <h3 className="font-bold text-slate-900 text-lg">{testimonial.name}</h3>
                      <p className="text-slate-600 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-4 justify-end">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  <div className="relative">
                    <Quote className="absolute -top-2 -right-2 w-8 h-8 text-blue-200" />
                    <p className="text-slate-700 leading-relaxed italic pr-6">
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
          <p className="text-sm text-slate-500 mb-6">مورد اعتماد توسعه‌دهندگان در</p>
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