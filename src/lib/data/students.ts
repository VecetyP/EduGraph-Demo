import type { Student } from "@/lib/types";

function sig(selfReport: number) {
  return { selfReport };
}

export const STUDENT_DATA: Student[] = [
  // ===== ALGEBRA & CALCULUS — Section 9-A =====
  {
    id: "alex", name: "Alex Rivera", avatar: "AR", courseId: "alg-calc", sectionId: "alg-9a",
    assignmentGrades: {
      ARITH_HW1: 96, ARITH_QZ1: 99, ALG_PRE_HW1: 94, ALG_PRE_EX1: 96,
      EQ_LIN_HW1: 91, EQ_LIN_HW2: 93, EQ_LIN_QZ1: 92, INEQ_HW1: 89, INEQ_QZ1: 91,
      EQ_SYS_HW1: 86, EQ_SYS_QZ1: 89, EQ_QUAD_HW1: 85, EQ_QUAD_HW2: 83, EQ_QUAD_EX1: 86,
      FUNC_HW1: 81, FUNC_LB1: 83, EXP_LOG_HW1: 78, EXP_LOG_QZ1: 81,
    },
    signals: { ARITH: sig(5), ALG_PRE: sig(5), EQ_LIN: sig(4), INEQ: sig(5), EQ_SYS: sig(4), EQ_QUAD: sig(3), FUNC: sig(3), EXP_LOG: sig(2) },
  },
  {
    id: "chloe", name: "Chloe Chen", avatar: "CC", courseId: "alg-calc", sectionId: "alg-9a",
    assignmentGrades: {
      ARITH_HW1: 94, ARITH_QZ1: 96, ALG_PRE_HW1: 80, ALG_PRE_EX1: 84,
      EQ_LIN_HW1: 55, EQ_LIN_HW2: 50, EQ_LIN_QZ1: 46, INEQ_HW1: 48, INEQ_QZ1: 42,
      EQ_SYS_HW1: 38, EQ_SYS_QZ1: 33, EQ_QUAD_HW1: 30, EQ_QUAD_HW2: 25, EQ_QUAD_EX1: 29,
      FUNC_HW1: 20, FUNC_LB1: 20, EXP_LOG_HW1: 15, EXP_LOG_QZ1: 15,
    },
    signals: { ARITH: { selfReport: 4 }, ALG_PRE: { selfReport: 3 }, EQ_LIN: { selfReport: 2 }, INEQ: { selfReport: 2 }, EQ_SYS: { selfReport: 1 }, EQ_QUAD: { selfReport: 1 }, FUNC: { selfReport: 1 }, EXP_LOG: { selfReport: 2 } },
  },
  {
    id: "marcus", name: "Marcus Vance", avatar: "MV", courseId: "alg-calc", sectionId: "alg-9a",
    assignmentGrades: {
      ARITH_HW1: 88, ARITH_QZ1: 91, ALG_PRE_HW1: 82, ALG_PRE_EX1: 88,
      EQ_LIN_HW1: 72, EQ_LIN_HW2: 78, EQ_LIN_QZ1: 75, INEQ_HW1: 75, INEQ_QZ1: 80,
      EQ_SYS_HW1: 45, EQ_SYS_QZ1: 40, EQ_QUAD_HW1: 42, EQ_QUAD_HW2: 48, EQ_QUAD_EX1: 45,
      FUNC_HW1: 52, FUNC_LB1: 58, EXP_LOG_HW1: 48, EXP_LOG_QZ1: 51,
    },
    signals: { ARITH: sig(4), ALG_PRE: sig(4), EQ_LIN: sig(3), INEQ: sig(4), EQ_SYS: sig(2), EQ_QUAD: sig(2), FUNC: sig(2), EXP_LOG: sig(2) },
  },
  {
    id: "sophia", name: "Sophia Patel", avatar: "SP", courseId: "alg-calc", sectionId: "alg-9b",
    assignmentGrades: {
      ARITH_HW1: 100, ARITH_QZ1: 100, ALG_PRE_HW1: 98, ALG_PRE_EX1: 98,
      EQ_LIN_HW1: 99, EQ_LIN_HW2: 99, EQ_LIN_QZ1: 99, INEQ_HW1: 96, INEQ_QZ1: 98,
      EQ_SYS_HW1: 95, EQ_SYS_QZ1: 97, EQ_QUAD_HW1: 94, EQ_QUAD_HW2: 96, EQ_QUAD_EX1: 95,
      FUNC_HW1: 93, FUNC_LB1: 95, EXP_LOG_HW1: 91, EXP_LOG_QZ1: 93,
    },
    signals: { ARITH: sig(5), ALG_PRE: sig(5), EQ_LIN: sig(5), INEQ: sig(5), EQ_SYS: sig(5), EQ_QUAD: sig(5), FUNC: sig(4), EXP_LOG: sig(4) },
  },
  {
    id: "daniel", name: "Daniel Kim", avatar: "DK", courseId: "alg-calc", sectionId: "alg-9a",
    assignmentGrades: {
      ARITH_HW1: 81, ARITH_QZ1: 84, ALG_PRE_HW1: 75, ALG_PRE_EX1: 70,
      EQ_LIN_HW1: 66, EQ_LIN_HW2: 61, EQ_LIN_QZ1: 58, INEQ_HW1: 60, INEQ_QZ1: 64,
      EQ_SYS_HW1: 55, EQ_SYS_QZ1: 52, EQ_QUAD_HW1: 50, EQ_QUAD_HW2: 48, EQ_QUAD_EX1: 52,
      FUNC_HW1: 45, FUNC_LB1: 40, EXP_LOG_HW1: 38, EXP_LOG_QZ1: 35,
    },
    signals: { ARITH: sig(3), ALG_PRE: sig(3), EQ_LIN: sig(2), INEQ: sig(3), EQ_SYS: sig(2), EQ_QUAD: sig(2), FUNC: sig(1), EXP_LOG: sig(1) },
  },
  {
    id: "emily", name: "Emily Torres", avatar: "ET", courseId: "alg-calc", sectionId: "alg-9a",
    assignmentGrades: {
      ARITH_HW1: 90, ARITH_QZ1: 88, ALG_PRE_HW1: 85, ALG_PRE_EX1: 82,
      EQ_LIN_HW1: 78, EQ_LIN_HW2: 76, EQ_LIN_QZ1: 74, INEQ_HW1: 72, INEQ_QZ1: 70,
      EQ_SYS_HW1: 62, EQ_SYS_QZ1: 60, EQ_QUAD_HW1: 56, EQ_QUAD_HW2: 52, EQ_QUAD_EX1: 50,
      FUNC_HW1: 46, FUNC_LB1: 44, EXP_LOG_HW1: 42, EXP_LOG_QZ1: 38,
    },
    signals: { ARITH: sig(4), ALG_PRE: sig(3), EQ_LIN: sig(3), INEQ: sig(3), EQ_SYS: sig(2), EQ_QUAD: sig(2), FUNC: sig(2), EXP_LOG: sig(2) },
  },
  {
    id: "liam", name: "Liam Wright", avatar: "LW", courseId: "alg-calc", sectionId: "alg-9b",
    assignmentGrades: {
      ARITH_HW1: 92, ARITH_QZ1: 94, ALG_PRE_HW1: 90, ALG_PRE_EX1: 88,
      EQ_LIN_HW1: 75, EQ_LIN_HW2: 80, EQ_LIN_QZ1: 78, INEQ_HW1: 74, INEQ_QZ1: 80,
      EQ_SYS_HW1: 60, EQ_SYS_QZ1: 55, EQ_QUAD_HW1: 52, EQ_QUAD_HW2: 58, EQ_QUAD_EX1: 55,
      FUNC_HW1: 48, FUNC_LB1: 45, EXP_LOG_HW1: 40, EXP_LOG_QZ1: 38,
    },
    signals: {},
  },

  // ===== FOUNDATIONS OF PHYSICS — SEC-1 =====
  {
    id: "nina", name: "Nina Adachi", avatar: "NA", courseId: "physics-101", sectionId: "phy-sec1",
    assignmentGrades: {
      KIN_HW1: 92, KIN_QZ1: 95, VEC_HW1: 88, VEC_QZ1: 85,
      NEWT_HW1: 70, NEWT_QZ1: 68,
    },
    signals: { KIN: sig(4), VEC: sig(3), NEWT: sig(2) },
  },
  {
    id: "omar", name: "Omar Haddad", avatar: "OH", courseId: "physics-101", sectionId: "phy-sec1",
    assignmentGrades: {
      KIN_HW1: 60, KIN_QZ1: 58, VEC_HW1: 45, VEC_QZ1: 40,
      NEWT_HW1: 35, NEWT_QZ1: 30,
    },
    signals: { KIN_HW: sig(2), VEC_HW: sig(2), NEWT_HW: sig(1) },
  },
  {
    id: "zara", name: "Zara Malik", avatar: "ZM", courseId: "physics-101", sectionId: "phy-sec1",
    assignmentGrades: {
      KIN_HW1: 98, KIN_QZ1: 99, VEC_HW1: 96, VEC_QZ1: 94,
      NEWT_HW1: 90, NEWT_QZ1: 92,
    },
    signals: { KIN: sig(4), VEC: sig(4), NEWT: sig(3) },
  },
];

export function getStudents(courseId: string): Student[] {
  return STUDENT_DATA.filter((s) => s.courseId === courseId);
}

export function getStudent(id: string): Student | undefined {
  return STUDENT_DATA.find((s) => s.id === id);
}

export function getSectionStudents(courseId: string, sectionId: string): Student[] {
  return STUDENT_DATA.filter((s) => s.courseId === courseId && s.sectionId === sectionId);
}