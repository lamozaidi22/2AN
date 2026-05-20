/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SubjectGrade {
  name: string;
  mark: number;
  coefficient: number;
  isPassed: boolean;
}

export type StudentStatus = "ناجح" | "راسب" | "مستدرك";

export interface Student {
  id: string; // Registration number or index
  name: string; // Full Arabic Name
  birthDate: string; // Standard format YYYY-MM-DD or DD/MM/YYYY
  division: string; // Class/Section (e.g., "3 علوم تجريبية 1")
  average: number; // General average out of 20
  status: StudentStatus; // Passed, Failed, Remedial
  grade: string; // Evaluation text (e.g. ممتاز / جيد جداً)
  subjects: SubjectGrade[]; // Detailed subject marks
  remedialSubjects?: string[]; // Subjects with mark < 10 if status is "مستدرك"
  rank?: string; // Class rank if available, e.g., "3 من 28"
  notes?: string; // Optional remarks from teachers
}

export interface SpreadsheetParsedState {
  fileName: string;
  totalStudents: number;
  classes: string[];
  students: Student[];
  sheetsDetected: string[];
}
