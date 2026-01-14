
export type UserRole = 'HEADMASTER' | 'TEACHER' | 'STUDENT' | 'OFFICE_STAFF' | 'PUBLIC';

export interface Address {
  division: string;
  district: string;
  upazila: string;
  union: string;
  village: string;
}

export interface School {
  id: string;
  masterCode: string;
  nameBn: string;
  nameEn: string;
  logo: string;
  establishedYear: string;
  eiin: string;
  phone: string;
  type: 'KG' | 'PRIMARY' | 'HIGH' | 'GIRLS_SCHOOL' | 'MADRASAH' | 'COLLEGE' | 'SCHOOL_COLLEGE';
  category: 'GOVERNMENT' | 'MPO' | 'PRIVATE';
  address: Address;
  stats: {
    totalStudents: number;
    boys: number;
    girls: number;
    passRate: number;
    gpa5Count: number;
    todayAttendance: number;
  };
  latestNotice?: string;
}

export interface UserProfile {
  id: string;
  role: UserRole;
  schoolId: string;
  nameBn: string;
  nameEn: string;
  fatherName: string;
  motherName: string;
  nid?: string;
  mobile: string;
  guardianMobile?: string;
  dob: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  bloodGroup?: string;
  religion?: string;
  photo: string;
  address: Address;
  permanentAddress?: Address;
  designation?: string;
  joinDate?: string;
  subject?: string;
  indexNo?: string;
  rollNo?: string;
  class?: string;
  section?: string;
  session?: string;
  email?: string;
}

export interface AttendanceRecord {
  studentId: string;
  date: string;
  status: 'PRESENT' | 'ABSENT';
}

export interface ResultRecord {
  studentId: string;
  examName: string;
  subject: string;
  marks: number;
  fullMarks: number;
  passMarks: number;
  grade: string;
  gpa: number;
  status: 'PENDING' | 'APPROVED';
}
