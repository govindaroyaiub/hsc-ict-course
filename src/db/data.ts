/** Sample HSC board-result database used across chapter 6. Data is in English so SQL is easy to type. */

export const COLLEGES = [
  { college_id: 101, name: 'Notre Dame College', district: 'Dhaka' },
  { college_id: 102, name: 'Chittagong College', district: 'Chattogram' },
  { college_id: 103, name: 'Rajshahi College', district: 'Rajshahi' },
  { college_id: 104, name: 'MC College', district: 'Sylhet' },
  { college_id: 105, name: 'Holy Cross College', district: 'Dhaka' }
]

export const STUDENTS = [
  { roll: 110101, name: 'Rahim Uddin', college_id: 101, grp: 'Science', gpa: 5.00 },
  { roll: 110102, name: 'Nusrat Jahan', college_id: 105, grp: 'Science', gpa: 4.83 },
  { roll: 110103, name: 'Tanvir Hasan', college_id: 102, grp: 'Commerce', gpa: 4.25 },
  { roll: 110104, name: 'Sadia Islam', college_id: 103, grp: 'Humanities', gpa: 4.67 },
  { roll: 110105, name: 'Arif Hossain', college_id: 104, grp: 'Science', gpa: 3.92 },
  { roll: 110106, name: 'Mim Akter', college_id: 105, grp: 'Commerce', gpa: 5.00 },
  { roll: 110107, name: 'Fahim Ahmed', college_id: 101, grp: 'Commerce', gpa: 3.50 },
  { roll: 110108, name: 'Tasnim Rahman', college_id: 102, grp: 'Science', gpa: 4.50 },
  { roll: 110109, name: 'Rakib Khan', college_id: 103, grp: 'Science', gpa: 2.83 },
  { roll: 110110, name: 'Jannatul Ferdous', college_id: 104, grp: 'Humanities', gpa: 4.08 },
  { roll: 110111, name: 'Shakib Mahmud', college_id: 101, grp: 'Science', gpa: 4.92 },
  { roll: 110112, name: 'Lamia Chowdhury', college_id: 102, grp: 'Humanities', gpa: 3.75 }
]

export const SUBJECTS = [
  { code: 101, name: 'Bangla' },
  { code: 107, name: 'English' },
  { code: 275, name: 'ICT' },
  { code: 174, name: 'Physics' },
  { code: 253, name: 'Accounting' }
]

/** marks: junction table for the many-to-many link between students and subjects */
export const MARKS: { roll: number; code: number; mark: number }[] = (() => {
  const base: Record<number, number[]> = {
    110101: [88, 82, 95, 91], 110102: [84, 86, 90, 80], 110103: [72, 70, 81, 85], 110104: [80, 77, 83, 0],
    110105: [65, 61, 72, 58], 110106: [90, 88, 93, 92], 110107: [58, 55, 66, 70], 110108: [79, 81, 87, 76],
    110109: [48, 41, 55, 39], 110110: [76, 70, 74, 0], 110111: [86, 89, 94, 88], 110112: [68, 64, 70, 0]
  }
  const out: { roll: number; code: number; mark: number }[] = []
  for (const s of STUDENTS) {
    const m = base[s.roll]
    out.push({ roll: s.roll, code: 101, mark: m[0] }, { roll: s.roll, code: 107, mark: m[1] }, { roll: s.roll, code: 275, mark: m[2] })
    if (s.grp === 'Science') out.push({ roll: s.roll, code: 174, mark: m[3] })
    if (s.grp === 'Commerce') out.push({ roll: s.roll, code: 253, mark: m[3] })
  }
  return out
})()

const q = (v: string | number) => typeof v === 'number' ? String(v) : `'${v.replace(/'/g, "''")}'`
const rows = (tb: string, list: Record<string, string | number>[]) =>
  list.map(r => `INSERT INTO ${tb} VALUES (${Object.values(r).map(q).join(', ')});`).join('\n')

export const SEED_SQL = `
CREATE TABLE colleges (college_id INTEGER PRIMARY KEY, name TEXT NOT NULL, district TEXT);
CREATE TABLE students (roll INTEGER PRIMARY KEY, name TEXT NOT NULL, college_id INTEGER REFERENCES colleges(college_id), grp TEXT, gpa REAL);
CREATE TABLE subjects (code INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE marks (roll INTEGER REFERENCES students(roll), code INTEGER REFERENCES subjects(code), mark INTEGER, PRIMARY KEY (roll, code));
${rows('colleges', COLLEGES)}
${rows('students', STUDENTS)}
${rows('subjects', SUBJECTS)}
${rows('marks', MARKS)}
`
