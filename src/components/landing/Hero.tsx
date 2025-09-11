'use client';

import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowLeft, Code, TrendingUp, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50"
      dir="rtl"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-20 right-20 h-72 w-72 rounded-full bg-blue-100 opacity-30 mix-blend-multiply blur-xl filter"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute top-40 left-20 h-96 w-96 rounded-full bg-emerald-100 opacity-30 mix-blend-multiply blur-xl filter"
        />
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute right-1/2 bottom-20 h-80 w-80 rounded-full bg-purple-100 opacity-30 mix-blend-multiply blur-xl filter"
        />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-medium text-blue-700 shadow-sm backdrop-blur-sm">
              <Zap className="h-4 w-4" />
              مهارت‌های Node.js خود را متحول کنید
            </div>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            className="mb-6 text-5xl leading-tight font-bold tracking-tight text-slate-900 md:text-7xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            سفر Node.js خود را
            <span className="mt-2 block bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent">
              سرعت ببخشید
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="mx-auto mb-12 max-w-3xl text-xl leading-relaxed font-light text-slate-600 md:text-2xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            منتورینگ شخصی‌سازی شده، بررسی کدها و راهنمایی شغلی دریافت کنید تا در
            نصف زمان به یک توسعه‌دهنده Node.js مطمئن تبدیل شوید.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <Button
              size="lg"
              className="group rounded-xl bg-blue-600 px-8 py-4 text-lg font-medium text-white shadow-lg transition-all duration-200 hover:bg-blue-700 hover:shadow-xl"
            >
              سفر رشد خود را آغاز کنید
              <ArrowLeft className="mr-2 h-5 w-5 transition-transform group-hover:-translate-x-1" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-xl border-2 border-gray-200 px-8 py-4 text-lg transition-all duration-200 hover:border-blue-300"
            >
              داستان‌های موفقیت را ببینید
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="mx-auto grid max-w-2xl grid-cols-1 gap-8 md:grid-cols-3"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                <Code className="h-6 w-6 text-blue-600" />
              </div>
              <div className="mb-1 text-3xl font-bold text-slate-900">+۵۰۰</div>
              <div className="font-medium text-slate-600">
                توسعه‌دهنده تحت منتورینگ
              </div>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100">
                <TrendingUp className="h-6 w-6 text-emerald-600" />
              </div>
              <div className="mb-1 text-3xl font-bold text-slate-900">
                ۳ برابر
              </div>
              <div className="font-medium text-slate-600">
                رشد سریع‌تر مهارت
              </div>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100">
                <Zap className="h-6 w-6 text-purple-600" />
              </div>
              <div className="mb-1 text-3xl font-bold text-slate-900">%۹۰</div>
              <div className="font-medium text-slate-600">پیشرفت شغلی</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
