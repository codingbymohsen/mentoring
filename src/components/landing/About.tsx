'use client';

import { motion } from 'framer-motion';
import { Award, BookOpen, Code, Users } from 'lucide-react';

export default function About() {
  const achievements = [
    {
      icon: Users,
      number: '+۵۰۰',
      label: 'توسعه‌دهنده تحت منتورینگ',
    },
    {
      icon: Award,
      number: '+۸',
      label: 'سال تجربه',
    },
    {
      icon: Code,
      number: '+۵۰',
      label: 'اپ تولید ساخته شده',
    },
    {
      icon: BookOpen,
      number: '+۱۰۰۰',
      label: 'ساعت آموزش',
    },
  ];

  return (
    <section
      className="bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/30 py-24"
      dir="rtl"
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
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
                className="mx-auto w-full max-w-md rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 rounded-xl bg-white p-6 shadow-lg">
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
            <h2 className="mb-6 text-4xl font-bold text-slate-900 md:text-5xl">
              منتور Node.js
              <span className="mt-2 block bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                خود را بشناسید
              </span>
            </h2>

            <p className="mb-8 text-xl leading-relaxed font-light text-slate-600">
              سلام، من الکس تامپسون، مهندس ارشد Node.js با ۸+ سال تجربه در
              شرکت‌هایی مثل Google، Stripe و Netflix هستم. بیش از ۵۰۰
              توسعه‌دهنده را تحت منتورینگ قرار داده‌ام و به آنها کمک کردم تا در
              شرکت‌های برتر تکنولوژی شغل پیدا کنند.
            </p>

            <p className="mb-8 text-lg leading-relaxed text-slate-600">
              ماموریت من ساده است: کمک به توسعه‌دهندگان مبتدی تا از اشتباهاتی که
              من کردم جلوگیری کنند و سفر خود به سمت تبدیل شدن به متخصص Node.js
              مطمئن و ماهر را تسریع کنند. به یادگیری عملی و دست به کار همراه با
              مبانی محکم نظری اعتقاد دارم.
            </p>

            <div className="mb-8 grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="rounded-xl bg-white p-4 text-center shadow-sm"
                >
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                    <achievement.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="mb-1 text-2xl font-bold text-slate-900">
                    {achievement.number}
                  </div>
                  <div className="text-sm font-medium text-slate-600">
                    {achievement.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="rounded-xl bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-right font-bold text-slate-900">
                حوزه‌های تخصص:
              </h3>
              <div className="flex flex-wrap justify-end gap-2">
                {[
                  'Node.js',
                  'Express.js',
                  'MongoDB',
                  'PostgreSQL',
                  'REST APIs',
                  'GraphQL',
                  'Docker',
                  'AWS',
                  'Testing',
                  'Performance',
                ].map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700"
                  >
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
