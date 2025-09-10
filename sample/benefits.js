import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, TrendingUp, Shield } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Clock,
      title: "۳ برابر سریع‌تر یاد بگیرید",
      description: "از مشکلات رایج بپرهیزید و Node.js را از همان روز اول به روش درست با راهنمایی ساختاری یاد بگیرید.",
      stat: "میانگین ۶ ماه تسلط در برابر ۱۸ ماه خودآموزی"
    },
    {
      icon: TrendingUp,
      title: "پیشرفت شغلی",
      description: "۹۰٪ از شاگردان در طی ۱۲ ماه پس از تکمیل برنامه، ارتقا یا شغل بهتری پیدا می‌کنند.",
      stat: "میانگین ۴۰٪ افزایش حقوق"
    },
    {
      icon: Shield,
      title: "بهترین روش‌های صنعتی",
      description: "استانداردهای کدنویسی آماده تولید، روش‌های امنیتی و الگوهای معماری مقیاس‌پذیر یاد بگیرید.",
      stat: "دانش سطح سازمانی از روز اول"
    },
    {
      icon: CheckCircle,
      title: "تجربه پروژه واقعی",
      description: "پورتفولیوی از برنامه‌های واقعی بسازید که مهارت‌های شما را به کارفرمایان بالقوه نشان دهد.",
      stat: "۳-۵ پروژه پورتفولیو تضمینی"
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/30" dir="rtl">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              چرا یادگیری با منتور
              <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent block mt-2">
                را انتخاب کنیم؟
              </span>
            </h2>
            <p className="text-xl text-slate-600 font-light leading-relaxed">
              سریع‌ترین مسیر از توسعه‌دهنده مبتدی تا ارشد با نتایج اثبات شده
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {benefits.map((benefit, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex items-center justify-center w-12 h-12 bg-white rounded-xl shadow-sm flex-shrink-0">
                  <benefit.icon className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-right">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{benefit.title}</h3>
                  <p className="text-slate-600 mb-3 leading-relaxed">{benefit.description}</p>
                  <div className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full inline-block">
                    {benefit.stat}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-slate-900 mb-6 text-right">معیارهای موفقیت</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-slate-900">%۹۲</span>
                    <div className="w-24 h-2 bg-slate-200 rounded-full">
                      <div className="w-22 h-2 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"></div>
                    </div>
                  </div>
                  <span className="text-slate-600">نرخ استخدام</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-slate-900">%۸۵</span>
                    <div className="w-24 h-2 bg-slate-200 rounded-full">
                      <div className="w-20 h-2 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"></div>
                    </div>
                  </div>
                  <span className="text-slate-600">افزایش حقوق</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-slate-900">%۹۶</span>
                    <div className="w-24 h-2 bg-slate-200 rounded-full">
                      <div className="w-23 h-2 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"></div>
                    </div>
                  </div>
                  <span className="text-slate-600">اعتماد به مهارت</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-slate-900">%۸۸</span>
                    <div className="w-24 h-2 bg-slate-200 rounded-full">
                      <div className="w-21 h-2 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"></div>
                    </div>
                  </div>
                  <span className="text-slate-600">تکمیل برنامه</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}