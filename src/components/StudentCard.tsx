/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Award, 
  Trophy, 
  User, 
  Calendar, 
  BookOpen, 
  Printer, 
  Share2, 
  Copy, 
  RotateCcw, 
  CheckCircle, 
  AlertTriangle, 
  XOctagon, 
  Sparkles,
  Heart
} from "lucide-react";
import { Student } from "../types";
import { motion } from "motion/react";

interface StudentCardProps {
  student: Student;
  onBack: () => void;
}

export default function StudentCard({ student, onBack }: StudentCardProps) {
  const [copied, setCopied] = useState(false);

  // Status visual configurations
  const statusConfig = {
    "ناجح": {
      gradient: "from-emerald-500 to-teal-600",
      text: "text-emerald-700",
      bgLight: "bg-emerald-50/70",
      border: "border-emerald-200",
      badgeText: "ناجح ومـنتقل 🎉",
      message: "تهانينا الحارة لك ولوالديك الكريمين! نتمنى لك مزيداً من التميّز والتألق في مشوارك الدراسي القادم.",
      icon: Trophy
    },
    "مستدرك": {
      gradient: "from-amber-500 to-orange-500",
      text: "text-amber-700",
      bgLight: "bg-amber-50/70",
      border: "border-amber-200",
      badgeText: "مستدرك (له دور ثانٍ) ⚠️",
      message: "لم تفت الفرصة بعد! أمامك دورة استدراكية لتعديل علامات بعض المواد وتحقيق النجاح، ثق بنفسك وثابر.",
      icon: AlertTriangle
    },
    "راسب": {
      gradient: "from-rose-500 to-red-600",
      text: "text-rose-700",
      bgLight: "bg-rose-50/70",
      border: "border-rose-200",
      badgeText: "راسب (يعيد السنة) 💔",
      message: "المحاولة والوقوف هو بداية النجاح الحقيقي. لا تستسلم، فالعام المقبل هو فرصتك للتفوق وإثبات الذات.",
      icon: XOctagon
    }
  };

  const config = statusConfig[student.status] || statusConfig["ناجح"];
  const StatusIcon = config.icon;

  // Generate customized Facebook post layout text
  const shareText = `الحمد لله حمداً كثيراً! 🎉
نتيجتي في بوابة كشف الامتحانات الرسمية:
👤 الطالب: ${student.name}
🏫 القسم: ${student.division}
📊 المعدل العام: ${student.average} / 20
📝 الحالة: ${student.status === 'ناجح' ? 'ناجح وتأهلت بفضل الله! 🎓✨' : student.status === 'مستدرك' ? 'مسجل في الدورة الاستدراكية بالدعم 💪' : 'مستمر بالمحاولة والتعلم ✊'}
#بوابة_نتائج_الطلاب #فيسبوك_ميني_أب`;

  const handleCopyShare = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="w-full space-y-6 print:m-0 print:p-0 print:border-0 print:shadow-none"
    >
      {/* Printable Back Button & Printable title */}
      <div className="flex items-center justify-between gap-4 print:hidden">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-brand-maroon transition-all cursor-pointer bg-white px-3 py-2 rounded-xl border border-gray-100 shadow-xs"
        >
          <RotateCcw className="w-4 h-4" />
          <span>الـعودة للـبحث 🔍</span>
        </button>

        <span className="text-[11px] font-bold text-brand-maroon/60 bg-brand-maroon/5 py-1 px-3 rounded-full flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
          <span>تم التحقق بمطابقة كشف الهوية</span>
        </span>
      </div>

      {/* Main Premium Card Visual */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-2xl overflow-hidden relative print:border print:border-gray-300">
        
        {/* Ribbon Status Banner */}
        <div className={`bg-linear-to-r ${config.gradient} p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right relative`}>
          <div className="absolute inset-0 bg-white/5 opacity-40 pointer-events-none">
            <svg width="100%" height="100%">
              <pattern id="card-pattern" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="currentColor" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#card-pattern)" />
            </svg>
          </div>

          <div className="flex items-center gap-4 relative z-10">
            <div className="bg-white/20 p-3.5 rounded-2xl backdrop-blur-xs border border-white/20 hidden sm:block">
              <StatusIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <span className="bg-black/20 text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider text-brand-gold-light border border-white/10 lg:text-xs">
                {student.id}
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold font-sans mt-1.5">
                {student.name}
              </h3>
            </div>
          </div>

          <div className="text-center sm:text-left relative z-10">
            <span className="bg-white text-gray-900 font-extrabold text-xs md:text-sm px-4 py-2 rounded-full shadow-lg inline-block border border-gray-100">
              {config.badgeText}
            </span>
          </div>
        </div>

        {/* Detailed Student Identity Grid */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-gray-100 pb-6 text-sm">
            <div className="flex items-center gap-3 bg-gray-50/75 p-3 rounded-xl border border-gray-100/50">
              <BookOpen className="w-5 h-5 text-brand-maroon" />
              <div>
                <p className="text-[11px] text-gray-400 font-bold">القسم / الشعبة</p>
                <p className="font-bold text-gray-800 mt-0.5">{student.division}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-gray-50/75 p-3 rounded-xl border border-gray-100/50">
              <Calendar className="w-5 h-5 text-brand-maroon" />
              <div>
                <p className="text-[11px] text-gray-400 font-bold">تاريخ المـيلاد</p>
                <p className="font-bold text-gray-800 mt-0.5">{student.birthDate}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-gray-50/75 p-3 rounded-xl border border-gray-100/50">
              <Award className="w-5 h-5 text-brand-maroon" />
              <div>
                <p className="text-[11px] text-gray-400 font-bold">الرتبة والتقدير العام</p>
                <p className="font-bold text-brand-maroon mt-0.5">
                  {student.rank ? `الرتبة: ${student.rank}` : `التقدير: ${student.grade}`}
                </p>
              </div>
            </div>
          </div>

          {/* Average circle display and appreciation quote */}
          <div className="flex flex-col md:flex-row items-center gap-6 bg-gray-50/40 p-5 rounded-2xl border border-gray-100/40">
            {/* The Huge Average Ring */}
            <div className="flex flex-col items-center justify-center relative bg-white w-32 h-32 md:w-36 md:h-36 rounded-full border-4 border-brand-maroon/20 shrink-0 shadow-inner">
              <div className="absolute inset-2 border border-brand-gold/30 rounded-full"></div>
              <span className="text-[10px] uppercase font-black tracking-widest text-gray-400">المعدل العام</span>
              <span className="text-3xl md:text-4xl font-black text-brand-maroon font-mono mt-1 leading-none">{student.average}</span>
              <span className="text-[11px] font-bold text-gray-500 mt-1">من 20</span>
            </div>

            <div className="space-y-2 text-center md:text-right">
              <span className="inline-flex items-center gap-1 text-[11px] font-black text-brand-gold uppercase tracking-wider bg-brand-maroon/10 py-1 px-3 rounded-full">
                <Trophy className="w-3.5 h-3.5" />
                <span>التقدير العام للمجلس: {student.grade}</span>
              </span>
              <h4 className="text-sm font-semibold text-gray-500 mt-2">ملاحظة الإدارة التربوية:</h4>
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed italic">
                “ {student.notes || config.message} ”
              </p>
            </div>
          </div>

          {/* Subjects and Grids breakdown tables */}
          <div>
            <h4 className="text-xs font-black text-gray-700 uppercase tracking-widest flex items-center gap-2 mb-3.5">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-maroon inline-block"></span>
              <span>كشف تفصيلي للمواد والـعلامات</span>
            </h4>

            <div className="overflow-x-auto rounded-xl border border-gray-100">
              <table className="w-full text-right border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 border-b border-gray-100 font-bold">
                    <th className="py-3.5 px-4">اسم المادة المدرسية</th>
                    <th className="py-3.5 px-4 text-center">المعامل</th>
                    <th className="py-3.5 px-4 text-center">العلامة الدراسية (من 20)</th>
                    <th className="py-3.5 px-4 text-center">الحالة الإفرادية</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {student.subjects.map((sub, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                      <td className="py-3 px-4 font-bold text-gray-700">{sub.name}</td>
                      <td className="py-3 px-4 text-center text-gray-400 font-mono">{sub.coefficient}</td>
                      <td className="py-3 px-4 text-center font-mono font-bold text-gray-900">
                        {sub.mark.toFixed(2)}
                      </td>
                      <td className="py-3 px-4 text-center">
                        {sub.isPassed ? (
                          <span className="bg-emerald-50 text-emerald-800 text-[10px] px-2 py-0.5 rounded-md font-bold border border-emerald-100">
                            مقبول (موجب) ✓
                          </span>
                        ) : (
                          <span className="bg-rose-50 text-rose-800 text-[10px] px-2 py-0.5 rounded-md font-bold border border-rose-100">
                            دون المعدل ⚠️
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Remedial warning box if 'مستدرك' */}
          {student.status === "مستدرك" && student.remedialSubjects && (
            <div className="bg-amber-50 p-4 rounded-xl border border-amber-200/60 mt-4">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-amber-900">المواد المشمولة في الدورة الاستدراكية:</h4>
                  <p className="text-[11px] text-amber-800 leading-relaxed mt-1">
                    يتعيّن على التلميذ(ة) اجتياز الامتحان الاستدراكي في المواد التالية لتحسين المعدل العام والحصول على فرصة ثانية رسمية للنجاح:
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {student.remedialSubjects.map((subName, i) => (
                      <span key={i} className="bg-white text-amber-900 text-xs px-2.5 py-1 rounded-md border border-amber-300 font-extrabold shadow-2xs">
                        📚 {subName}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer actions of result card */}
        <div className="bg-gray-50 border-t border-gray-100 py-4 px-6 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
          <div className="text-xs text-gray-500 font-medium">
            تاريخ استصدار الكشف: {new Date().toLocaleDateString("ar-DZ")} | كود النظام: {student.id}
          </div>
          
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handlePrint}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 py-2 px-3.5 rounded-xl text-xs font-bold shadow-xs cursor-pointer active:scale-95 transition-all"
            >
              <Printer className="w-4 h-4 text-brand-maroon" />
              <span>طـباعة الكـشف 🖨️</span>
            </button>
            <button
              onClick={handleCopyShare}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 bg-brand-maroon hover:bg-brand-crimson text-white py-2 px-4 rounded-xl text-xs font-bold shadow-md cursor-pointer active:scale-95 transition-all"
            >
              {copied ? (
                <>
                  <CheckCircle className="w-4 h-4 text-brand-gold" />
                  <span>تم نسخ كود فيسبوك! 🎉</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-brand-gold-light" />
                  <span>مشاركة النتيجة فيسبوك 📱</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>

      {/* Copy notification modal context if any */}
      {copied && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-emerald-800 text-white p-4 rounded-xl text-xs font-medium text-center shadow-lg border border-emerald-600 flex items-center justify-center gap-2 print:hidden"
        >
          <Sparkles className="w-4 h-4 text-brand-gold" />
          <span>تم ترتيب كود منشور فيسبوك بنجاح في الحافظة! يمكنك الآن فتح فيسبوك ولصق المنشور مباشرة ومشاركة النتيجة مع زملائك وعائلتك!</span>
          <Heart className="w-4 h-4 fill-rose-500 text-rose-500 shrink-0" />
        </motion.div>
      )}
    </motion.div>
  );
}
