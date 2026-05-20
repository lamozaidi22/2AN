/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import Header from "./components/Header";
import SearchForm from "./components/SearchForm";
import StudentCard from "./components/StudentCard";
import { Student } from "./types";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles, HelpingHand, FileSpreadsheet, Facebook, Github, Heart } from "lucide-react";
import REAL_STUDENTS from "./data_from_excel.json";

export default function App() {
  // Database states - preload real student data by default
  const [students, setStudents] = useState<Student[]>(REAL_STUDENTS as Student[]);

  // Search states
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  // Dynamic statistics from the currently active database
  const statistics = useMemo(() => {
    const total = students.length;
    
    // Extracted unique classes list
    const uniqueClasses = Array.from(new Set(students.map(s => s.division))).filter(Boolean);
    
    // Calculates percentage of passed students
    const passedCount = students.filter(s => s.status === "ناجح").length;
    const successRate = total > 0 ? (passedCount / total) * 100 : 0;

    return {
      total,
      classes: uniqueClasses,
      successRate
    };
  }, [students]);

  // Student query matching algorithm
  const handleSearch = (queryClass: string, queryBirthDate: string) => {
    setSearchError(null);
    
    // Standardize input date representation to match stored format
    // Inputs are generally in format YYYY-MM-DD
    const matched = students.find((student) => {
      const isClassMatch = student.division === queryClass;
      
      // Compare dates directly (both standardised as YYYY-MM-DD)
      const isDateMatch = student.birthDate === queryBirthDate;
      
      return isClassMatch && isDateMatch;
    });

    if (matched) {
      setSelectedStudent(matched);
      setSearchError(null);
    } else {
      setSelectedStudent(null);
      setSearchError("لا يوجد تلميذ مسجل بهذا القسم والمعلومات المدخلة. يرجى اختيار الاسم أو تاريخ الميلاد الصحيح وإعادة المحاولة.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/50 flex flex-col justify-between font-sans relative pb-12 academic-bg antialiased">
      
      {/* Top Header metrics block */}
      <Header 
        totalStudents={statistics.total}
        classesCount={statistics.classes.length}
        successRate={statistics.successRate}
        isDemo={false}
      />

      {/* Main Container Layout */}
      <main className="max-w-4xl mx-auto w-full px-4 py-8 flex-grow">
        
        {/* Step-by-Step interactive process animation */}
        <AnimatePresence mode="wait">
          {!selectedStudent ? (
            <motion.div
              key="search-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              {/* Central Elegant Lookup Input card */}
              <SearchForm 
                classes={statistics.classes}
                onSearch={handleSearch}
                students={students}
                searchError={searchError}
              />

              {/* Informative school notice block */}
              <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-gray-150 shadow-xs flex items-start gap-4">
                <div className="bg-brand-maroon/10 p-3 rounded-lg text-brand-maroon shrink-0">
                  <HelpingHand className="w-5 h-5" />
                </div>
                <div className="text-right">
                  <h4 className="text-sm font-bold text-gray-800">تنويه إداري للطلاب وأولياء الأمور</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    هذه بوابـة كشف النقاط الرسمية المعتمدة للفصل الثاني لثانوية محمد بوضياف. تتم معالجة ومعاينة النتائج مباشرة بمتصفح التلميذ بمنتهى السرعة والخصوصية والتأمين. للشكاوى أو التظلمات، يرجى مراجعة إدارة المؤسسة مباشرة.
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Results presentation details */
            <motion.div
              key="results-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              <StudentCard 
                student={selectedStudent} 
                onBack={() => setSelectedStudent(null)} 
              />
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* Elegant Footer Block */}
      <footer className="w-full text-center py-6 mt-12 bg-white border-t border-gray-100 text-xs text-gray-500 space-y-2 relative z-10 print:hidden">
        <div className="max-w-4xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="flex items-center justify-center gap-1">
            <span>تم التطوير بكل</span>
            <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 animate-pulse" />
            <span>بواسطة</span>
            <span className="font-extrabold text-brand-maroon">ثانوية محمد بوضياف</span>
            <span>© 2026</span>
          </p>
          
          <div className="flex items-center gap-4 text-gray-400">
            <span className="flex items-center gap-1 text-[11px] bg-gray-50 py-1 px-2.5 rounded-full text-gray-500 font-medium">
              <Sparkles className="w-3 h-3 text-brand-gold" />
              <span>Facebook Mini App Optimized</span>
            </span>
            <span>•</span>
            <span className="text-[10px] font-mono">V2.5.0 (RTL First)</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
