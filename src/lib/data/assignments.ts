import type { Assignment } from "@/lib/types";
import { getLessons } from "@/lib/data/lessons";

const ASSIGNMENT_DATA: Record<string, Assignment> = {
  // ==== MATH assignments ====
  ARITH_HW1: { id: "ARITH_HW1", courseId: "alg-calc", lessonId: "ARITH", title: "Arithmetic Problem Set", type: "Homework", weight: 0.5, dueWeek: 1 },
  ARITH_QZ1: { id: "ARITH_QZ1", courseId: "alg-calc", lessonId: "ARITH", title: "Arithmetic Speed Quiz", type: "Quiz", weight: 0.5, dueWeek: 1 },
  ALG_PRE_HW1: { id: "ALG_PRE_HW1", courseId: "alg-calc", lessonId: "ALG_PRE", title: "Expressions Homework", type: "Homework", weight: 0.4, dueWeek: 2 },
  ALG_PRE_EX1: { id: "ALG_PRE_EX1", courseId: "alg-calc", lessonId: "ALG_PRE", title: "Pre-Algebra Exercise", type: "Exam", weight: 0.6, dueWeek: 2 },
  EQ_LIN_HW1: { id: "EQ_LIN_HW1", courseId: "alg-calc", lessonId: "EQ_LIN", title: "Linear Equations Homework 1", type: "Homework", weight: 0.3, dueWeek: 3 },
  EQ_LIN_HW2: { id: "EQ_LIN_HW2", courseId: "alg-calc", lessonId: "EQ_LIN", title: "Linear Equations Homework 2", type: "Homework", weight: 0.25, dueWeek: 4 },
  EQ_LIN_QZ1: { id: "EQ_LIN_QZ1", courseId: "alg-calc", lessonId: "EQ_LIN", title: "Graphing & Slope Quiz", type: "Quiz", weight: 0.45, dueWeek: 4 },
  INEQ_HW1: { id: "INEQ_HW1", courseId: "alg-calc", lessonId: "INEQ", title: "Inequality Practice", type: "Homework", weight: 0.4, dueWeek: 5 },
  INEQ_QZ1: { id: "INEQ_QZ1", courseId: "alg-calc", lessonId: "INEQ", title: "Inequalities Quiz", type: "Quiz", weight: 0.6, dueWeek: 5 },
  EQ_SYS_HW1: { id: "EQ_SYS_HW1", courseId: "alg-calc", lessonId: "EQ_SYS", title: "Systems Homework", type: "Homework", weight: 0.4, dueWeek: 6 },
  EQ_SYS_QZ1: { id: "EQ_SYS_QZ1", courseId: "alg-calc", lessonId: "EQ_SYS", title: "Systems of Equations Quiz", type: "Quiz", weight: 0.6, dueWeek: 7 },
  EQ_QUAD_HW1: { id: "EQ_QUAD_HW1", courseId: "alg-calc", lessonId: "EQ_QUAD", title: "Factoring Drill", type: "Homework", weight: 0.3, dueWeek: 8 },
  EQ_QUAD_HW2: { id: "EQ_QUAD_HW2", courseId: "alg-calc", lessonId: "EQ_QUAD", title: "Quadratic Formula Practice", type: "Homework", weight: 0.3, dueWeek: 9 },
  EQ_QUAD_EX1: { id: "EQ_QUAD_EX1", courseId: "alg-calc", lessonId: "EQ_QUAD", title: "Quadratic Exam", type: "Exam", weight: 0.4, dueWeek: 9 },
  FUNC_HW1: { id: "FUNC_HW1", courseId: "alg-calc", lessonId: "FUNC", title: "Functions Homework", type: "Homework", weight: 0.4, dueWeek: 10 },
  FUNC_LB1: { id: "FUNC_LB1", courseId: "alg-calc", lessonId: "FUNC", title: "Graph Transformations Lab", type: "Exam", weight: 0.6, dueWeek: 11 },
  EXP_LOG_HW1: { id: "EXP_LOG_HW1", courseId: "alg-calc", lessonId: "EXP_LOG", title: "Exponents & Logs Drill", type: "Homework", weight: 0.4, dueWeek: 12 },
  EXP_LOG_QZ1: { id: "EXP_LOG_QZ1", courseId: "alg-calc", lessonId: "EXP_LOG", title: "Logarithm Rules Quiz", type: "Quiz", weight: 0.6, dueWeek: 13 },
  LIMIT_HW1: { id: "LIMIT_HW1", courseId: "alg-calc", lessonId: "LIMIT", title: "Limits Homework", type: "Homework", weight: 0.4, dueWeek: 14 },
  LIMIT_QZ1: { id: "LIMIT_QZ1", courseId: "alg-calc", lessonId: "LIMIT", title: "Limits Quiz", type: "Quiz", weight: 0.6, dueWeek: 14 },
  DERIV_HW1: { id: "DERIV_HW1", courseId: "alg-calc", lessonId: "DERIV", title: "Derivative Rules Practice", type: "Homework", weight: 0.3, dueWeek: 15 },
  DERIV_QZ1: { id: "DERIV_QZ1", courseId: "alg-calc", lessonId: "DERIV", title: "Differentiation Quiz", type: "Quiz", weight: 0.3, dueWeek: 16 },
  DERIV_EX1: { id: "DERIV_EX1", courseId: "alg-calc", lessonId: "DERIV", title: "Derivatives Exam", type: "Exam", weight: 0.4, dueWeek: 16 },

  // ============================== PHYSICS assignments ==============================
  KIN_HW1: { id: "KIN_HW1", courseId: "physics-101", lessonId: "KIN", title: "Kinematics Problem Set", type: "Homework", weight: 0.5, dueWeek: 1 },
  KIN_QZ1: { id: "KIN_QZ1", courseId: "physics-101", lessonId: "KIN", title: "Motion Graphs Quiz", type: "Quiz", weight: 0.5, dueWeek: 1 },
  VEC_HW1: { id: "VEC_HW1", courseId: "physics-101", lessonId: "VEC", title: "Vector Decomposition Drill", type: "Homework", weight: 0.4, dueWeek: 2 },
  VEC_QZ1: { id: "VEC_QZ1", courseId: "physics-101", lessonId: "VEC", title: "Vectors Quiz", type: "Quiz", weight: 0.6, dueWeek: 2 },
  NEWT_HW1: { id: "NEWT_HW1", courseId: "physics-101", lessonId: "NEWT", title: "Free-Body Diagrams", type: "Homework", weight: 0.3, dueWeek: 3 },
  NEWT_QZ1: { id: "NEWT_QZ1", courseId: "physics-101", lessonId: "NEWT", title: "Newton's Laws Quiz", type: "Quiz", weight: 0.7, dueWeek: 4 },
  ENERGY_HW1: { id: "ENERGY_HW1", courseId: "physics-101", lessonId: "ENERGY", title: "Work & Energy Practice", type: "Homework", weight: 0.4, dueWeek: 5 },
  ENERGY_QZ1: { id: "ENERGY_QZ1", courseId: "physics-101", lessonId: "ENERGY", title: "Energy Conservation Quiz", type: "Quiz", weight: 0.6, dueWeek: 6 },
  MOM_HW1: { id: "MOM_HW1", courseId: "physics-101", lessonId: "MOM", title: "Collision Problems", type: "Homework", weight: 0.4, dueWeek: 7 },
  MOM_QZ1: { id: "MOM_QZ1", courseId: "physics-101", lessonId: "MOM", title: "Momentum Quiz", type: "Quiz", weight: 0.6, dueWeek: 8 },
  CIRC_HW1: { id: "CIRC_HW1", courseId: "physics-101", lessonId: "CIRC", title: "Circular Motion Practice", type: "Homework", weight: 0.4, dueWeek: 9 },
  CIRC_QZ1: { id: "CIRC_QZ1", courseId: "physics-101", lessonId: "CIRC", title: "Circular Motion Quiz", type: "Quiz", weight: 0.6, dueWeek: 10 },
  OSC_HW1: { id: "OSC_HW1", courseId: "physics-101", lessonId: "OSC", title: "Oscillations Homework", type: "Homework", weight: 0.4, dueWeek: 11 },
  OSC_QZ1: { id: "OSC_QZ1", courseId: "physics-101", lessonId: "OSC", title: "SHM Quiz", type: "Quiz", weight: 0.6, dueWeek: 12 },
  WAV_HW1: { id: "WAV_HW1", courseId: "physics-101", lessonId: "WAV", title: "Waves Problem Set", type: "Homework", weight: 0.4, dueWeek: 13 },
  WAV_QZ1: { id: "WAV_QZ1", courseId: "physics-101", lessonId: "WAV", title: "Waves & Sound Quiz", type: "Quiz", weight: 0.6, dueWeek: 14 },
};

export const ASSIGNMENT_LIST: Assignment[] = Object.values(ASSIGNMENT_DATA);

export function getCourseAssignments(courseId: string): Assignment[] {
  return ASSIGNMENT_LIST.filter((a) => a.courseId === courseId).sort((a, b) => a.dueWeek - b.dueWeek);
}

export function getLessonAssignments(courseId: string, lessonId: string): Assignment[] {
  return ASSIGNMENT_LIST.filter((a) => a.courseId === courseId && a.lessonId === lessonId);
}

export function getTopicCount(courseId: string): number {
  return getLessons(courseId).length;
}