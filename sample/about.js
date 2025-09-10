import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Code, BookOpen } from 'lucide-react';

export default function About() {
  const achievements = [
    {
      icon: Users,
      number: "+۵۰۰",
      label: "توسعه‌دهنده تحت منتورینگ"
    },
    {
      icon: Award,
      number: "+۸",
      label: "سال تجربه"
    },
    {
      icon: Code,
      number: "+۵۰",
      label: "اپ تولید ساخته شده"
    },
    {
      icon: BookOpen,
      number: "+۱۰۰۰",
      label: "ساعت آموزش"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/30" dir="rtl">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=600&fit=crop&crop=face"
                alt="منتور شما"
                className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold text-slate-900">۴.۹/۵</div>
                  <div className="text-sm text-slate-600">امتیاز منتور</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-right"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              منتور Node.js
              <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent block mt-2">
                خود را بشناسید
              </span>
            </h2>
            
            <p className="text-xl text-slate-600 mb-8 leading-relaxed font-light">
              سلام، من الکس تامپسون، مهندس ارشد Node.js با ۸+ سال تجربه در شرکت‌هایی مثل Google، Stripe و Netflix هستم. بیش از ۵۰۰ توسعه‌دهنده را تحت منتورینگ قرار داده‌ام و به آنها کمک کردم تا در شرکت‌های برتر تکنولوژی شغل پیدا کنند.
            </p>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              ماموریت من ساده است: کمک به توسعه‌دهندگان مبتدی تا از اشتباهاتی که من کردم جلوگیری کنند و سفر خود به سمت تبدیل شدن به متخصص Node.js مطمئن و ماهر را تسریع کنند. به یادگیری عملی و دست به کار همراه با مبانی محکم نظری اعتقاد دارم.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center p-4 bg-white rounded-xl shadow-sm"
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-xl mx-auto mb-3">
                    <achievement.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">
                    {achievement.number}
                  </div>
                  <div className="text-sm text-slate-600 font-medium">
                    {achievement.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <h3 className="font-bold text-slate-900 mb-3 text-right">حوزه‌های تخصص:</h3>
              <div className="flex flex-wrap gap-2 justify-end">
                {["Node.js", "Express.js", "MongoDB", "PostgreSQL", "REST APIs", "GraphQL", "Docker", "AWS", "Testing", "Performance"].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}