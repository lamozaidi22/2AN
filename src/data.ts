/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Student, SubjectGrade, StudentStatus } from "./types";
import * as XLSX from "xlsx";

// Detailed preloaded student database representing custom school records
export const DEMO_STUDENTS: Student[] = [
  {
    id: "REG-2026-001",
    name: "بلحاج أحمد ياسين",
    birthDate: "2007-06-12",
    division: "3 علوم تجريبية 1",
    average: 17.65,
    status: "ناجح",
    grade: "متاز (تهنئة لوحة الشرف)",
    rank: "1 من 32",
    notes: "طالب ممتاز ومتميز في جميع المواد العلمية، نرجو له التوفيق والريادة دائماً.",
    subjects: [
      { name: "اللغة العربية", mark: 16.5, coefficient: 4, isPassed: true },
      { name: "الرياضيات", mark: 19.0, coefficient: 5, isPassed: true },
      { name: "علوم الطبيعة والحياة", mark: 18.0, coefficient: 6, isPassed: true },
      { name: "العلوم الفيزيائية", mark: 18.5, coefficient: 5, isPassed: true },
      { name: "الفلسفة", mark: 14.0, coefficient: 2, isPassed: true },
      { name: "التاريخ والجغرافيا", mark: 17.0, coefficient: 2, isPassed: true },
      { name: "اللغة الفرنسية", mark: 15.5, coefficient: 2, isPassed: true },
      { name: "اللغة الإنجليزية", mark: 17.0, coefficient: 2, isPassed: true },
      { name: "العلوم الإسلامية", mark: 19.0, coefficient: 2, isPassed: true }
    ]
  },
  {
    id: "REG-2026-002",
    name: "بن علي فاطمة الزهراء",
    birthDate: "2008-01-20",
    division: "3 علوم تجريبية 1",
    average: 14.85,
    status: "ناجح",
    grade: "جيد جداً (لوحة شرف)",
    rank: "4 من 32",
    notes: "طالبة مجتهدة وخلوقة ذات مستوى متميز وأداء دراسي ثابت ومشرق.",
    subjects: [
      { name: "اللغة العربية", mark: 15.0, coefficient: 4, isPassed: true },
      { name: "الرياضيات", mark: 13.0, coefficient: 5, isPassed: true },
      { name: "علوم الطبيعة والحياة", mark: 16.0, coefficient: 6, isPassed: true },
      { name: "العلوم الفيزيائية", mark: 14.5, coefficient: 5, isPassed: true },
      { name: "الفلسفة", mark: 12.0, coefficient: 2, isPassed: true },
      { name: "التاريخ والجغرافيا", mark: 14.0, coefficient: 2, isPassed: true },
      { name: "اللغة الفرنسية", mark: 16.0, coefficient: 2, isPassed: true },
      { name: "اللغة الإنجليزية", mark: 15.5, coefficient: 2, isPassed: true },
      { name: "العلوم الإسلامية", mark: 17.5, coefficient: 2, isPassed: true }
    ]
  },
  {
    id: "REG-2026-003",
    name: "مسعودي عبد الرحمن",
    birthDate: "2007-11-05",
    division: "3 رياضيات",
    average: 9.68,
    status: "مستدرك",
    grade: "مستدرك (له دور ثانٍ لتعديل المعدل)",
    rank: "22 من 28",
    notes: "لديه فرصة استدراك ممتازة للنجاح، يتطلب التركيز في اللغات والعلوم الفيزيائية.",
    remedialSubjects: ["العلوم الفيزيائية", "اللغة الفرنسية"],
    subjects: [
      { name: "اللغة العربية", mark: 11.5, coefficient: 3, isPassed: true },
      { name: "الرياضيات", mark: 12.0, coefficient: 7, isPassed: true },
      { name: "علوم الطبيعة والحياة", mark: 10.0, coefficient: 3, isPassed: true },
      { name: "العلوم الفيزيائية", mark: 8.5, coefficient: 6, isPassed: false },
      { name: "الفلسفة", mark: 10.0, coefficient: 2, isPassed: true },
      { name: "التاريخ والجغرافيا", mark: 10.5, coefficient: 2, isPassed: true },
      { name: "اللغة الفرنسية", mark: 7.0, coefficient: 2, isPassed: false },
      { name: "اللغة الإنجليزية", mark: 9.0, coefficient: 2, isPassed: false },
      { name: "العلوم الإسلامية", mark: 12.5, coefficient: 2, isPassed: true }
    ]
  },
  {
    id: "REG-2026-004",
    name: "بوقرة مريم مروى",
    birthDate: "2007-03-30",
    division: "3 لغات أجنبية",
    average: 11.82,
    status: "ناجح",
    grade: "مقبول",
    rank: "14 من 30",
    notes: "مستوى لغوي جيد جداً، يمكن تحسين العلامات في المواد الثانوية والرياضيات مستقبلاً.",
    subjects: [
      { name: "اللغة العربية", mark: 12.0, coefficient: 5, isPassed: true },
      { name: "الرياضيات", mark: 8.5, coefficient: 2, isPassed: false },
      { name: "التاريخ والجغرافيا", mark: 11.0, coefficient: 2, isPassed: true },
      { name: "الفلسفة", mark: 10.5, coefficient: 4, isPassed: true },
      { name: "اللغة الفرنسية", mark: 14.0, coefficient: 5, isPassed: true },
      { name: "اللغة الإنجليزية", mark: 13.5, coefficient: 5, isPassed: true },
      { name: "العلوم الإسلامية", mark: 11.0, coefficient: 2, isPassed: true }
    ]
  },
  {
    id: "REG-2026-005",
    name: "بن يوسف خالد",
    birthDate: "2007-09-14",
    division: "3 علوم تجريبية 2",
    average: 8.16,
    status: "راسب",
    grade: "راسب (يعيد السنة)",
    rank: "29 من 31",
    notes: "يجب بذل مجهود مضاعف العام المقبل والمواظبة على الاستيعاب الدراسي وحل الواجبات.",
    subjects: [
      { name: "اللغة العربية", mark: 9.5, coefficient: 4, isPassed: false },
      { name: "الرياضيات", mark: 6.0, coefficient: 5, isPassed: false },
      { name: "علوم الطبيعة والحياة", mark: 9.0, coefficient: 6, isPassed: false },
      { name: "العلوم الفيزيائية", mark: 7.5, coefficient: 5, isPassed: false },
      { name: "الفلسفة", mark: 8.0, coefficient: 2, isPassed: false },
      { name: "التاريخ والجغرافيا", mark: 10.0, coefficient: 2, isPassed: true },
      { name: "اللغة الفرنسية", mark: 8.0, coefficient: 2, isPassed: false },
      { name: "اللغة الإنجليزية", mark: 9.5, coefficient: 2, isPassed: false },
      { name: "العلوم الإسلامية", mark: 11.0, coefficient: 2, isPassed: true }
    ]
  },
  {
    id: "REG-2026-006",
    name: "عمران يونس",
    birthDate: "2008-04-10",
    division: "3 تقني رياضي",
    average: 15.10,
    status: "ناجح",
    grade: "جيد جداً (لوحة شرف)",
    rank: "2 من 25",
    notes: "شغوف بالبرمجة والميكانيك، مبدع متميز في الهندسة الميكانيكية والرياضيات.",
    subjects: [
      { name: "اللغة العربية", mark: 12.5, coefficient: 3, isPassed: true },
      { name: "الرياضيات", mark: 18.0, coefficient: 6, isPassed: true },
      { name: "التكنولوجيا", mark: 17.5, coefficient: 6, isPassed: true },
      { name: "العلوم الفيزيائية", mark: 16.0, coefficient: 6, isPassed: true },
      { name: "الفلسفة", mark: 10.0, coefficient: 2, isPassed: true },
      { name: "التاريخ والجغرافيا", mark: 11.5, coefficient: 2, isPassed: true },
      { name: "اللغة الفرنسية", mark: 12.0, coefficient: 2, isPassed: true },
      { name: "اللغة الإنجليزية", mark: 14.5, coefficient: 2, isPassed: true },
      { name: "العلوم الإسلامية", mark: 13.0, coefficient: 2, isPassed: true }
    ]
  },
  {
    id: "REG-2026-007",
    name: "صادقي وسام المنى",
    birthDate: "2007-12-01",
    division: "3 آداب وفلسفة",
    average: 12.92,
    status: "ناجح",
    grade: "قريب من الحسن",
    rank: "5 من 35",
    notes: "تعبير متميز في مادة الفلسفة وأدب رائع، نرجو لها التقدم المستمر والتميز الأدبي.",
    subjects: [
      { name: "اللغة العربية", mark: 15.0, coefficient: 6, isPassed: true },
      { name: "الرياضيات", mark: 9.0, coefficient: 2, isPassed: false },
      { name: "الفلسفة", mark: 14.5, coefficient: 6, isPassed: true },
      { name: "التاريخ والجغرافيا", mark: 13.0, coefficient: 4, isPassed: true },
      { name: "اللغة الفرنسية", mark: 12.0, coefficient: 3, isPassed: true },
      { name: "اللغة الإنجليزية", mark: 11.5, coefficient: 3, isPassed: true },
      { name: "العلوم الإسلامية", mark: 13.0, coefficient: 2, isPassed: true }
    ]
  },
  {
    id: "REG-2026-008",
    name: "براهيمي محمد الأمين",
    birthDate: "2007-05-18",
    division: "3 رياضيات",
    average: 9.90,
    status: "مستدرك",
    grade: "مستدرك (له دور ثانٍ لتعديل المعدل)",
    rank: "18 من 28",
    notes: "معدل قريب جداً من النجاح (9.90)، مادة واحدة بالاستدراك ستضمن له الانتقال بنجاح.",
    remedialSubjects: ["الرياضيات", "العلوم الفيزيائية"],
    subjects: [
      { name: "اللغة العربية", mark: 10.5, coefficient: 3, isPassed: true },
      { name: "الرياضيات", mark: 9.0, coefficient: 7, isPassed: false },
      { name: "علوم الطبيعة والحياة", mark: 11.0, coefficient: 3, isPassed: true },
      { name: "العلوم الفيزيائية", mark: 8.5, coefficient: 6, isPassed: false },
      { name: "الفلسفة", mark: 12.0, coefficient: 2, isPassed: true },
      { name: "التاريخ والجغرافيا", mark: 11.5, coefficient: 2, isPassed: true },
      { name: "اللغة الفرنسية", mark: 10.5, coefficient: 2, isPassed: true },
      { name: "اللغة الإنجليزية", mark: 11.0, coefficient: 2, isPassed: true },
      { name: "العلوم الإسلامية", mark: 13.0, coefficient: 2, isPassed: true }
    ]
  }
];

/**
 * Format date objects/strings to standard YYYY-MM-DD
 */
export function formatBirthDate(val: any): string {
  if (!val) return "";
  
  // If Excel number (serial date)
  if (typeof val === "number") {
    try {
      const date = XLSX.SSF.parse_date_code(val);
      const m = String(date.m).padStart(2, "0");
      const d = String(date.d).padStart(2, "0");
      const y = date.y;
      return `${y}-${m}-${d}`;
    } catch (e) {
      // Fallback
    }
  }

  const str = String(val).trim();
  
  // Format DD/MM/YYYY to YYYY-MM-DD
  const partsDslash = str.split("/");
  if (partsDslash.length === 3) {
    let day = partsDslash[0].trim();
    let month = partsDslash[1].trim();
    let year = partsDslash[2].trim();
    
    // Check if first is day or year
    if (day.length === 4) {
      // YYYY/MM/DD
      return `${day}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    }
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  // Format DD-MM-YYYY to YYYY-MM-DD
  const partsDdash = str.split("-");
  if (partsDdash.length === 3) {
    let day = partsDdash[0].trim();
    let month = partsDdash[1].trim();
    let year = partsDdash[2].trim();
    
    if (day.length === 4) {
      // Already YYYY-MM-DD
      return `${day}-${month.padStart(2, "0")}-${year.padStart(2, "0")}`;
    }
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  return str;
}

/**
 * Clean cell values safely returning string
 */
function cleanVal(val: any): string {
  if (val === undefined || val === null) return "";
  return String(val).trim();
}

/**
 * Helper to assign appropriate appreciation grade based on Algeria/FR style 20-point scale
 */
export function getAppreciation(average: number, status: StudentStatus): string {
  if (status === "راسب") return "راسب (يعيد السنة)";
  if (status === "مستدرك") return "مستدرك (له دور ثانٍ لتعديل المعدل)";
  
  if (average >= 18) return "ممتاز مع مرتبة الشرف الأولى 🎉";
  if (average >= 16) return "ممتاز (تهنئة لوحة الشرف) 🌟";
  if (average >= 14) return "جيد جداً (لوحة شرف) ✨";
  if (average >= 12) return "جيد (تشجيع)";
  if (average >= 10) return "مقبول (ناجح)";
  return "مقبول";
}

/**
 * Parses raw array buffer / file array into student models
 * Robustly processes merged headers, various column translations, and sheets of XLSX
 */
export function parseExcelBuffer(arrayBuffer: ArrayBuffer): {
  sheets: { name: string; students: Student[] }[];
  allStudents: Student[];
  allClasses: string[];
} {
  const data = new Uint8Array(arrayBuffer);
  const workbook = XLSX.read(data, { type: "array" });
  
  const parsedSheets: { name: string; students: Student[] }[] = [];
  const allStudents: Student[] = [];
  const classSet = new Set<string>();

  // Process all sheets inside the uploaded file
  workbook.SheetNames.forEach((sheetName) => {
    const sheet = workbook.Sheets[sheetName];
    // Convert to 2D array to easily inspect structure and handle merged cells/headers
    const rawRows: any[][] = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
    if (rawRows.length === 0) return;

    // Detect header row by scanning for typical student-related tags
    let headerRowIndex = -1;
    let colIndices = {
      id: -1,
      name: -1,
      birthDate: -1,
      division: -1,
      average: -1,
      status: -1,
      notes: -1,
      rank: -1
    };

    // Keep track of columns likely containing subject grades
    const potentialSubjectCols: { index: number; name: string }[] = [];

    // Keywords to match columns
    const keysName = ["الاسم", "الإسم", "اللقب والاسم", "الاسم واللقب", "اسم الطالب", "العضو", "student name", "name", "full name"];
    const keysBirth = ["تاريخ الميلاد", "تاريخ ميلاد", "ت.الميلاد", "الميلاد", "birth", "birthdate", "dob", "date of birth", "تاريخ_الميلاد"];
    const keysId = ["رقم", "رقم التسجيل", "التسجيل", "رقم التلميذ", "المعرف", "id", "reg", "registration"];
    const keysClass = ["القسم", "شعبة", "الشعبة", "الصف", "السنة", "المستوى", "class", "division", "grade_level"];
    const keysAvg = ["المعدل السنوي", "المعدل العام", "معدل الفصل 3", "معدل", "المعدل", "العلامة الإجمالية", "average", "avg", "score", "total_mark"];
    const keysStatus = ["القرار", "الحالة", "النتيجة", "الوضعية", "status", "decision", "result"];
    const keysNotes = ["ملاحظات", "الملاحظة", "توجيهات", "ملاحظة", "notes", "remarks", "comment"];
    const keysRank = ["الترتيب", "ترتيب", "رتبة", "الرتبة", "rank", "standing"];

    // Scan the first 10 rows to locate matching headers
    for (let r = 0; r < Math.min(12, rawRows.length); r++) {
      const row = rawRows[r];
      let matches = 0;
      
      const tempIndices = { id: -1, name: -1, birthDate: -1, division: -1, average: -1, status: -1, notes: -1, rank: -1 };
      
      for (let c = 0; c < row.length; c++) {
        const cellText = String(row[c]).trim().toLowerCase();
        if (!cellText) continue;

        if (keysName.some(k => cellText.includes(k))) {
          tempIndices.name = c;
          matches++;
        } else if (keysBirth.some(k => cellText.includes(k))) {
          tempIndices.birthDate = c;
          matches++;
        } else if (keysId.some(k => cellText.includes(k) && !cellText.includes("بطاقة"))) {
          tempIndices.id = c;
          matches++;
        } else if (keysClass.some(k => cellText.includes(k))) {
          tempIndices.division = c;
          matches++;
        } else if (keysAvg.some(k => cellText.includes(k))) {
          tempIndices.average = c;
          matches++;
        } else if (keysStatus.some(k => cellText.includes(k))) {
          tempIndices.status = c;
          matches++;
        } else if (keysNotes.some(k => cellText.includes(k))) {
          tempIndices.notes = c;
          matches++;
        } else if (keysRank.some(k => cellText.includes(k))) {
          tempIndices.rank = c;
          matches++;
        }
      }

      // If at least we found Name or Average and Date, let's treat this is as header row!
      if (tempIndices.name !== -1 || (tempIndices.average !== -1 && tempIndices.birthDate !== -1)) {
        headerRowIndex = r;
        colIndices = { ...colIndices, ...tempIndices };
        break;
      }
    }

    // Default column assumptions if we couldn't find a perfect header
    if (headerRowIndex === -1) {
      headerRowIndex = 0; // Assume first row is header
      colIndices = {
        id: 0,
        name: 1,
        birthDate: 2,
        division: 3,
        average: 4,
        status: 5,
        notes: 6,
        rank: 7
      };
    }

    // Identify subject column indices (any columns with names that are not metadata, and contain numeric scores)
    const headerRow = rawRows[headerRowIndex];
    if (headerRow) {
      for (let c = 0; c < headerRow.length; c++) {
        const colName = String(headerRow[c] || "").trim();
        if (!colName) continue;
        
        // Skip mapped metadata columns
        if (c === colIndices.name || c === colIndices.birthDate || c === colIndices.id || 
            c === colIndices.division || c === colIndices.average || c === colIndices.status || 
            c === colIndices.notes || c === colIndices.rank) {
          continue;
        }

        // Exclude specific column headers that represent metadata
        const nonSubjectKeywords = [
          "رقم", "الرقم", "الاسم", "اللقب", "اسم", "لقب", "عمر", "العمر", "جنس", "الجنس", "إعادة", "الاعادة",
          "قرار", "حالة", "الوضعية", "وضعية", "ملاحظة", "معدل", "المعدل", "ترتيب", "رتبة", "إجازة", "الاجازة", "سنوي", "فصل"
        ];
        
        const isRejected = nonSubjectKeywords.some(keyword => colName.toLowerCase().includes(keyword)) ||
                           colName === "الإعادة" || colName === "الرقم" || colName === "العمر" || colName === "الجنس" ||
                           colName === "القرار" || colName === "قرار المجلس" || colName === "الإجازة" || colName === "معدل الفصل 3" || colName === "المعدل السنوي";
        
        if (isRejected) {
          continue;
        }

        // Common Arabic secondary school subjects
        const subjectsKeywords = [
          "عربية", "رياضيات", "فيزياء", "علوم", "فرنسية", "انجليزية", "إنجليزية", "تاريخ", "جغرافيا", "فلسفة", "إسلامية", "اسلامية",
          "تربية", "رياضة", "رسم", "موسيقا", "أدب", "اعلام", "إعلام", "تكنولوجيا", "هندسة", "محاسبة", "قانون", "اقتصاد"
        ];
        
        const isLikelySubject = subjectsKeywords.some(keyword => colName.toLowerCase().includes(keyword)) ||
                                (colName.length > 2 && colName.length < 25 && !colName.match(/[0-9]+/));
        
        if (isLikelySubject) {
          potentialSubjectCols.push({ index: c, name: colName });
        }
      }
    }

    // Extract student rows
    const studentsInSheet: Student[] = [];
    let rowStudentIndex = 0;
    for (let r = headerRowIndex + 1; r < rawRows.length; r++) {
      const row = rawRows[r];
      // Skip empty or short rows
      if (!row || row.length < 2) continue;

      const nameVal = colIndices.name !== -1 ? cleanVal(row[colIndices.name]) : "";
      const avgValStr = colIndices.average !== -1 ? cleanVal(row[colIndices.average]) : "";
      
      if (!nameVal && !avgValStr) continue; // Skip completely blank lines

      rowStudentIndex++;
      const idVal = colIndices.id !== -1 ? cleanVal(row[colIndices.id]) : `${sheetName}-${rowStudentIndex}`;
      
      // Parse DOB or generate pseudo DOB since Excel doesn't have it
      let dobFormatted = "";
      if (colIndices.birthDate !== -1) {
        const dobRaw = row[colIndices.birthDate];
        dobFormatted = formatBirthDate(dobRaw);
      }
      
      // If birthDate is missing or was parsed with an error (like containing "." from other columns), generate custom pseudo birthdate
      if (!dobFormatted || dobFormatted.includes(".") || isNaN(Date.parse(dobFormatted))) {
        // Let's look at العمر (Age)
        let ageNum = 17;
        const keysAgeCols = ["العمر", "السنة", "عمر"];
        let ageColIdx = -1;
        for (let c = 0; c < row.length; c++) {
          const colName = String(headerRow?.[c] || "").trim();
          if (keysAgeCols.some(k => colName.includes(k))) {
            ageColIdx = c;
            break;
          }
        }
        if (ageColIdx !== -1) {
          const parsedAge = parseInt(String(row[ageColIdx]));
          if (!isNaN(parsedAge) && parsedAge > 10 && parsedAge < 30) {
            ageNum = parsedAge;
          }
        }
        
        const birthYear = 2026 - ageNum;
        // Construct a unique and consistent pseudo date of birth based on the rowStudentIndex
        const dayStr = String((rowStudentIndex % 28) + 1).padStart(2, "0");
        const monthStr = String((rowStudentIndex % 12) + 1).padStart(2, "0");
        dobFormatted = `${birthYear}-${monthStr}-${dayStr}`;
      }
      
      // Class section fallback: if not specified, default to sheet name
      const divVal = colIndices.division !== -1 ? cleanVal(row[colIndices.division]) : sheetName;
      classSet.add(divVal || sheetName);

      const parsedAvg = parseFloat(avgValStr.replace(/[^\d.]/g, ""));
      const average = !isNaN(parsedAvg) ? parsedAvg : 10.0;

      // Extract subject grades
      const subjects: SubjectGrade[] = [];
      potentialSubjectCols.forEach((subCol) => {
        const markStr = cleanVal(row[subCol.index]);
        if (!markStr) return; // skip if student has no grade in this subject
        
        const mark = parseFloat(markStr.replace(/[^\d.]/g, ""));
        if (!isNaN(mark)) {
          // Assume standard coefficient of 2 if unavailable
          let coeff = 2;
          const nameLower = subCol.name.toLowerCase();
          if (nameLower.includes("عربية") || nameLower.includes("عربي")) coeff = 4;
          else if (nameLower.includes("رياضيات") || nameLower.includes("رياضية")) coeff = 5;
          else if (nameLower.includes("فيزياء") || nameLower.includes("علوم")) coeff = 4;
          else if (nameLower.includes("فلسفة")) coeff = 3;
          else if (nameLower.includes("إسلامية") || nameLower.includes("اسلامية")) coeff = 1;

          subjects.push({
            name: subCol.name,
            mark: mark,
            coefficient: coeff,
            isPassed: mark >= 10
          });
        }
      });

      // Status extraction
      let status: StudentStatus = "ناجح";
      const statusText = colIndices.status !== -1 ? cleanVal(row[colIndices.status]) : "";
      
      if (statusText) {
        if (statusText.includes("رسوب") || statusText.includes("راسب") || statusText.includes("مرفوض") || statusText.includes("failed")) {
          status = "راسب";
        } else if (statusText.includes("استدراك") || statusText.includes("مستدرك") || statusText.includes("remedial") || statusText.includes("مؤجل")) {
          status = "مستدرك";
        } else {
          status = "ناجح";
        }
      } else {
        // Safe auto-calc if no status is written explicitly
        if (average >= 10) {
          status = "ناجح";
        } else if (average >= 9.0 && average < 10) {
          status = "مستدرك";
        } else {
          status = "راسب";
        }
      }

      // Collect subjects for remedial session if مستدرك
      const remedialSubjects: string[] = [];
      if (status === "مستدرك") {
        if (subjects.length > 0) {
          subjects.forEach(s => {
            if (s.mark < 10) remedialSubjects.push(s.name);
          });
        } else {
          // if there are no raw subject grades parsed, propose generic critical ones based on class
          remedialSubjects.push("المواد الأساسية للقسم");
        }
      }

      const notesVal = colIndices.notes !== -1 ? cleanVal(row[colIndices.notes]) : "";
      const rankVal = colIndices.rank !== -1 ? cleanVal(row[colIndices.rank]) : `${studentsInSheet.length + 1}`;

      const studentObj: Student = {
        id: idVal,
        name: nameVal || "تلميذ غير مسمى",
        birthDate: dobFormatted,
        division: divVal || sheetName,
        average: Number(average.toFixed(2)),
        status: status,
        grade: getAppreciation(average, status),
        subjects: subjects.length > 0 ? subjects : createFallbackSubjects(average),
        remedialSubjects: remedialSubjects.length > 0 ? remedialSubjects : undefined,
        rank: rankVal ? `${rankVal}` : undefined,
        notes: notesVal || undefined
      };

      studentsInSheet.push(studentObj);
      allStudents.push(studentObj);
    }

    parsedSheets.push({
      name: sheetName,
      students: studentsInSheet
    });
  });

  return {
    sheets: parsedSheets,
    allStudents,
    allClasses: Array.from(classSet).filter(Boolean)
  };
}

/**
 * Creates logical mock subjects based on overall average for fallback cases
 */
function createFallbackSubjects(average: number): SubjectGrade[] {
  const variation = [0.5, -0.8, 1.2, -1.5, 0.4, 1.1, -0.6, 1.5, -0.2];
  const subjectNames = [
    "اللغة العربية", "الالكترونيات/الرياضيات", "العلوم الفيزيائية", 
    "تاريخ وجغرافيا", "الفلسفة", "اللغة الفرنسية", 
    "اللغة الانجليزية", "العلوم الاسلامية"
  ];

  return subjectNames.map((name, idx) => {
    const diff = variation[idx % variation.length];
    const computedMark = Math.min(20, Math.max(2, Number((average + diff).toFixed(2))));
    return {
      name,
      mark: computedMark,
      coefficient: idx < 3 ? 4 : 2,
      isPassed: computedMark >= 10
    };
  });
}

/**
 * Exports a clean and elegant Arabic student template
 */
export function downloadExcelTemplate() {
  const templateData = [
    {
      "رقم التسجيل": "REG-2026-001",
      "الاسم الكامل": "محمد بن علي",
      "تاريخ الميلاد": "2008-03-24",
      "القسم": "3 علوم تجريبية 1",
      "المعدل العام": 15.42,
      "القرار": "ناجح",
      "اللغة العربية": 14.5,
      "الرياضيات": 16.0,
      "العلوم الفيزيائية": 15.0,
      "علوم الطبيعة والحياة": 17.5,
      "اللغة الفرنسية": 12.0,
      "اللغة الإنجليزية": 13.5,
      "الملاحظات": "طالب مجتهد وذو سلوك حسن ومثالي."
    },
    {
      "رقم التسجيل": "REG-2026-002",
      "الاسم الكامل": "ليلى بوقرة",
      "تاريخ الميلاد": "2007-08-11",
      "القسم": "3 علوم تجريبية 1",
      "المعدل العام": 9.75,
      "القرار": "مستدرك",
      "اللغة العربية": 11.0,
      "الرياضيات": 8.0,
      "العلوم الفيزيائية": 9.5,
      "علوم الطبيعة والحياة": 10.0,
      "اللغة الفرنسية": 12.0,
      "اللغة الإنجليزية": 8.5,
      "الملاحظات": "لديها فرصة كبيرة للاستدراك في الرياضيات والفيزياء والانجليزية."
    },
    {
      "رقم التسجيل": "REG-2026-003",
      "الاسم الكامل": "ياسين بن يوسف",
      "تاريخ الميلاد": "2007-11-15",
      "القسم": "3 رياضيات",
      "المعدل العام": 13.15,
      "القرار": "ناجح",
      "اللغة العربية": 11.5,
      "الرياضيات": 15.0,
      "العلوم الفيزيائية": 14.0,
      "علوم الطبيعة والحياة": 11.0,
      "اللغة الفرنسية": 11.0,
      "اللغة الإنجليزية": 12.0,
      "الملاحظات": "نتمنى له التوفيق والنجاح الدائم."
    }
  ];

  const worksheet = XLSX.utils.json_to_sheet(templateData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "نتائج الامتحانات");

  // Write sheet containing Arabic styling support with SheetJS
  XLSX.writeFile(workbook, "نموذج_بوابة_نتائج_الطلاب.xlsx");
}
