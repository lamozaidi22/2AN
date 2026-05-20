/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import { Search, CalendarDays, BookOpen, AlertCircle, Sparkles, User, HelpCircle } from "lucide-react";
import { Student } from "../types";
import { motion } from "motion/react";

interface SearchFormProps {
  classes: string[];
  onSearch: (selectedClass: string, birthDate: string) => void;
  students: Student[]; // to provide smart quick test buttons
  searchError: string | null;
}

export default function SearchForm({ classes, onSearch, students, searchError }: SearchFormProps) {
  const [selectedClass, setSelectedClass] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [searchMode, setSearchMode] = useState<"name" | "date">("name");
  const [selectedStudentId, setSelectedStudentId] = useState("");

  // Retrieve and sort list of students in the currently selected class
  const studentsInClass = useMemo(() => {
    if (!selectedClass) return [];
    return students
      .filter((s) => s.division === selectedClass)
      .sort((a, b) => a.name.localeCompare(b.name, "ar"));
  }, [students, selectedClass]);

  // Reset name selection when class changes
  useEffect(() => {
    setSelectedStudentId("");
    // If not in demo mode, auto-switch to Name search if birth dates all match a generated pattern
    const hasManyGeneratedDates = students.some(s => s.birthDate && s.birthDate.startsWith("2026-") || s.birthDate.includes("."));
  }, [selectedClass, students]);

  // Auto-select first class when list loads
  useEffect(() => {
    if (classes.length > 0 && !selectedClass) {
      setSelectedClass(classes[0]);
    }
  }, [classes, selectedClass]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClass) return;

    if (searchMode === "name") {
      const match = students.find((s) => s.id === selectedStudentId && s.division === selectedClass);
      if (match) {
        onSearch(selectedClass, match.birthDate);
      } else {
        onSearch(selectedClass, "NOT_FOUND");
      }
    } else {
      onSearch(selectedClass, birthDate);
    }
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden relative">
      {/* Visual background decor */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-brand-maroon/5 rounded-bl-full pointer-events-none"></div>

      {/* Decorative colored strip */}
      <div className="h-2 bg-linear-to-r from-brand-maroon via-brand-red to-brand-gold"></div>

      <div className="p-6 md:p-8">
        
        {/* Title & Descriptors */}
        <div className="text-center mb-6">
          <BookOpen className="w-8 h-8 text-brand-maroon mx-auto mb-2 animate-bounce-subtle" />
          <h3 className="text-lg md:text-xl font-black text-gray-800">
            البحث والاستعلام عن النتائج الفردية
          </h3>
          <p className="text-xs text-gray-500 mt-1 leading-relaxed">
            الرجاء تحديد القسم الدراسي ثم يمكنك العثور على كشف النقاط الخاص بك فوراً وبمنتهى السهولة.
          </p>
        </div>

        {/* Tab Selection Bar */}
        <div className="flex bg-gray-100 p-1 rounded-xl mb-6 text-xs font-bold gap-1">
          <button
            type="button"
            onClick={() => setSearchMode("name")}
            className={`flex-1 py-2.5 rounded-lg text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              searchMode === "name"
                ? "bg-white text-brand-maroon shadow-xs border border-gray-150"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            <User className="w-4 h-4 text-brand-maroon" />
            <span>البحث السريع باسم التلميذ</span>
          </button>
          <button
            type="button"
            onClick={() => setSearchMode("date")}
            className={`flex-1 py-2.5 rounded-lg text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              searchMode === "date"
                ? "bg-white text-brand-maroon shadow-xs border border-gray-150"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            <CalendarDays className="w-4 h-4 text-brand-maroon" />
            <span>البحث الكلاسيكي بتاريخ الميلاد</span>
          </button>
        </div>

        {/* The Search Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Class Select Dropdown */}
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center gap-1">
              <span>القسم الدراسي أو الشعبة:</span>
              <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select
                value={selectedClass}
                onChange={(e) => {
                  setSelectedClass(e.target.value);
                  setSelectedStudentId("");
                }}
                required
                className="w-full bg-gray-50 border border-gray-200 text-gray-800 py-3.5 px-4 pr-10 rounded-xl font-medium text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-maroon/20 focus:border-brand-maroon transition-all"
              >
                <option value="" disabled>--- اختر القسم الدراسي ---</option>
                {classes.map((className) => (
                  <option key={className} value={className}>
                    {className}
                  </option>
                ))}
              </select>
              <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
                <BookOpen className="w-5 h-5 text-brand-maroon/70" />
              </div>
            </div>
          </div>

          {/* Conditional Input based on searchMode */}
          {searchMode === "name" ? (
            /* Search by Name Select Dropdown */
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center gap-1">
                <span>اسم التلميذ(ة) الكامل:</span>
                <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  required
                  className="w-full bg-gray-50 border border-gray-200 text-gray-800 py-3.5 px-4 pr-10 rounded-xl font-medium text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-maroon/20 focus:border-brand-maroon transition-all"
                >
                  <option value="" disabled>
                    {selectedClass ? "--- اختر الاسم من القائمة ---" : "--- الرجاء اختيار القسم أولاً ---"}
                  </option>
                  {studentsInClass.map((student) => (
                    <option key={student.id} value={student.id}>
                      {student.name}
                    </option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
                  <User className="w-5 h-5 text-brand-maroon/70" />
                </div>
              </div>
              <span className="block text-[10px] text-gray-400 mt-1.5 leading-relaxed">
                * تم ترتيب الأسماء أبجدياً لتوفير تجربة استعلام سريعة للطلاب وأولياء أمورهم.
              </span>
            </div>
          ) : (
            /* Date of Birth Input */
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1.5 flex items-center gap-1">
                <span>تاريخ مـيـلاد التلميذ(ة):</span>
                <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  required
                  className="w-full bg-gray-50 border border-gray-200 text-gray-800 py-3.5 px-4 pr-10 rounded-xl font-medium text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-maroon/20 focus:border-brand-maroon transition-all"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
                  <CalendarDays className="w-5 h-5 text-brand-maroon/70" />
                </div>
              </div>
              <span className="block text-[10px] text-gray-400 mt-1.5 leading-relaxed">
                * في حال استخدام ملف Excel يحتوي على تواريخ الميلاد، يرجى كتابة التاريخ المطابق بالضبط.
              </span>
            </div>
          )}

          {/* Form Error Message */}
          {searchError && (
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-red-50 text-red-800 hover:bg-red-100/50 p-4 rounded-xl border border-red-200/60 text-xs font-medium flex items-start gap-2.5 leading-relaxed transition-all"
            >
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">فشل العثور على نتيجة الطالب!</p>
                <p className="mt-1 text-red-600">{searchError}</p>
              </div>
            </motion.div>
          )}

          {/* Search Button */}
          <button
            type="submit"
            className="w-full bg-linear-to-r from-brand-maroon to-brand-red text-white py-4 px-6 rounded-xl font-bold text-base shadow-md hover:shadow-lg hover:brightness-110 active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 cursor-pointer border-b-4 border-brand-maroon"
          >
            <Search className="w-5 h-5 text-brand-gold-light" />
            <span>عرض النتيجة الآن 📖</span>
          </button>
        </form>

      </div>
    </div>
  );
}
