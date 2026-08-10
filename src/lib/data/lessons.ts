import type { Lesson } from "@/lib/types";

export const LESSON_DATA: Record<string, Lesson> = {
  // ============================== ALGEBRA & CALCULUS ==============================
  ARITH: {
    id: "ARITH", courseId: "alg-calc", tag: "ARI", label: "Arithmetic",
    x: 80, y: 250, prereqs: [], hours: 6, estimatedWeeks: 1, taught: true, taughtWeek: 1,
    desc: "Foundational mathematics: operations, decimals, fractions, and order of operations.",
    guidance: "Review order of operations (PEMDAS), fractions arithmetic, and absolute value calculations. Focus on building mental arithmetic speed.",
    subtopics: ["Integer operations", "Fractions & decimals", "Order of operations", "Absolute value"],
    assessments: [{ name: "HW", weight: 0.4 }, { name: "Quiz", weight: 0.6 }],
  },
  ALG_PRE: {
    id: "ALG_PRE", courseId: "alg-calc", tag: "PRE", label: "Pre-Algebra",
    x: 200, y: 250, prereqs: ["ARITH"], hours: 6, estimatedWeeks: 1, taught: true, taughtWeek: 2,
    desc: "Introduction to variables, simplifying expressions, and ratio analysis.",
    guidance: "Practice translating word problems into algebraic expressions. Review distributive property and combining like terms.",
    subtopics: ["Variables & expressions", "Distributive property", "Ratios & proportions"],
    assessments: [{ name: "HW", weight: 0.4 }, { name: "EX", weight: 0.6 }],
  },
  EQ_LIN: {
    id: "EQ_LIN", courseId: "alg-calc", tag: "LIN", label: "Linear Equations",
    x: 340, y: 150, prereqs: ["ALG_PRE"], hours: 12, estimatedWeeks: 2, taught: true, taughtWeek: 4,
    desc: "Solving single-variable equations, linear graphing, slopes, and y-intercepts.",
    guidance: "Focus on isolating variables, graphing using slope-intercept form (y = mx + b), and solving absolute value equations.",
    subtopics: ["One-step & multi-step equations", "Slope-intercept form", "Absolute value equations"],
    assessments: [{ name: "HW", weight: 0.3 }, { name: "HW", weight: 0.25 }, { name: "Quiz", weight: 0.45 }],
  },
  INEQ: {
    id: "INEQ", courseId: "alg-calc", tag: "INE", label: "Inequalities",
    x: 340, y: 350, prereqs: ["ALG_PRE"], hours: 6, estimatedWeeks: 1, taught: true, taughtWeek: 5,
    desc: "Solving and graphing inequalities on coordinates and number lines.",
    guidance: "Practice flipping the inequality sign when multiplying by negatives. Review compound inequalities.",
    subtopics: ["Linear inequalities", "Compound inequalities", "Graphing solutions"],
    assessments: [{ name: "HW", weight: 0.4 }, { name: "Quiz", weight: 0.6 }],
  },
  EQ_SYS: {
    id: "EQ_SYS", courseId: "alg-calc", tag: "SYS", label: "Systems of Equations",
    x: 480, y: 100, prereqs: ["EQ_LIN"], hours: 6, estimatedWeeks: 2, taught: true, taughtWeek: 7,
    desc: "Solving systems of two or more linear equations using multiple methods.",
    guidance: "Study substitution, elimination, and graphing methods. Focus on real-world applications (mixture and rate problems).",
    subtopics: ["Substitution", "Elimination", "Graphing systems", "Word problems"],
    assessments: [{ name: "HW", weight: 0.4 }, { name: "Quiz", weight: 0.6 }],
  },
  EQ_QUAD: {
    id: "EQ_QUAD", courseId: "alg-calc", tag: "QUD", label: "Quadratic Equations",
    x: 480, y: 250, prereqs: ["EQ_LIN", "INEQ"], hours: 6, estimatedWeeks: 2, taught: true, taughtWeek: 9,
    desc: "Factoring, graphing parabolas, and applying the quadratic formula.",
    guidance: "Master factoring trinomials, completing the square, graphing vertex form, and applying the quadratic formula.",
    subtopics: ["Factoring trinomials", "Vertex form", "Quadratic formula", "Complex roots"],
    assessments: [{ name: "HW", weight: 0.3 }, { name: "HW", weight: 0.3 }, { name: "EX", weight: 0.4 }],
  },
  FUNC: {
    id: "FUNC", courseId: "alg-calc", tag: "FNC", label: "Functions & Graphs",
    x: 620, y: 250, prereqs: ["EQ_SYS", "EQ_QUAD"], hours: 6, estimatedWeeks: 2, taught: true, taughtWeek: 11,
    desc: "Function notation, domain, range, transformations, and composition.",
    guidance: "Work on composite functions, identifying domain restrictions, and applying translations, reflections, and vertical stretches.",
    subtopics: ["Function notation", "Domain & range", "Transformations", "Composition"],
    assessments: [{ name: "HW", weight: 0.4 }, { name: "Lab", weight: 0.6 }],
  },
  EXP_LOG: {
    id: "EXP_LOG", courseId: "alg-calc", tag: "LOG", label: "Exponents & Logs",
    x: 760, y: 150, prereqs: ["FUNC"], hours: 6, estimatedWeeks: 2, taught: true, taughtWeek: 13,
    desc: "Laws of logarithms, exponential functions, decay rates, and bases.",
    guidance: "Practice converting between logarithmic and exponential forms. Master logarithm rules (product, quotient, power).",
    subtopics: ["Exponential growth/decay", "Log rules", "Log equations"],
    assessments: [{ name: "HW", weight: 0.4 }, { name: "Quiz", weight: 0.6 }],
  },
  LIMIT: {
    id: "LIMIT", courseId: "alg-calc", tag: "LIM", label: "Limits & Continuity",
    x: 760, y: 350, prereqs: ["FUNC"], hours: 6, estimatedWeeks: 2, taught: false, taughtWeek: null,
    desc: "Limits, continuity, asymptotes, and rates of change.",
    guidance: "Study graphical limits, direct substitution, factoring/conjugate algebra for indeterminate forms (0/0).",
    subtopics: ["Graphical limits", "Direct substitution", "Limits at infinity"],
    assessments: [{ name: "HW", weight: 0.4 }, { name: "Quiz", weight: 0.6 }],
  },
  DERIV: {
    id: "DERIV", courseId: "alg-calc", tag: "DER", label: "Derivatives",
    x: 900, y: 250, prereqs: ["LIMIT"], hours: 6, estimatedWeeks: 3, taught: false, taughtWeek: null,
    desc: "Rates of change, tangent lines, differentiation rules, and optimization.",
    guidance: "Focus on the definition of a derivative, power rule, product rule, quotient rule, and chain rule.",
    subtopics: ["Difference quotient", "Power/product/quotient rules", "Chain rule", "Optimization"],
    assessments: [{ name: "HW", weight: 0.3 }, { name: "Quiz", weight: 0.3 }, { name: "EX", weight: 0.4 }],
  },

  // ============================== FOUNDATIONS OF PHYSICS ==============================
  KIN: {
    id: "KIN", courseId: "physics-101", tag: "KIN", label: "Kinematics",
    x: 80, y: 250, prereqs: [], hours: 6, estimatedWeeks: 1, taught: true, taughtWeek: 1,
    desc: "Describing motion: position, velocity, and acceleration.",
    guidance: "Practice unit conversion and interpreting position-time graphs.",
    subtopics: ["Position & displacement", "Velocity vs speed", "Acceleration", "Motion graphs"],
    assessments: [{ name: "HW", weight: 0.4 }, { name: "Quiz", weight: 0.6 }],
  },
  VEC: {
    id: "VEC", courseId: "physics-101", tag: "VEC", label: "Vectors & 2D Motion",
    x: 200, y: 250, prereqs: ["KIN"], hours: 6, estimatedWeeks: 1, taught: true, taughtWeek: 2,
    desc: "Vector components, addition, and projectile motion basics.",
    guidance: "Practice decomposing vectors into x/y components.",
    subtopics: ["Vector components", "Vector addition", "Projectile motion"],
    assessments: [{ name: "HW", weight: 0.4 }, { name: "Quiz", weight: 0.6 }],
  },
  NEWT: {
    id: "NEWT", courseId: "physics-101", tag: "NEW", label: "Newton's Laws",
    x: 340, y: 150, prereqs: ["VEC"], hours: 6, estimatedWeeks: 2, taught: true, taughtWeek: 4,
    desc: "Force, inertia, F = ma, and action-reaction pairs.",
    guidance: "Always draw free-body diagrams first.",
    subtopics: ["Inertia", "F = ma", "Action-reaction", "Free-body diagrams"],
    assessments: [{ name: "HW", weight: 0.3 }, { name: "Quiz", weight: 0.7 }],
  },
  ENERGY: {
    id: "ENERGY", courseId: "physics-101", tag: "ENR", label: "Work & Energy",
    x: 340, y: 350, prereqs: ["NEWT"], hours: 6, estimatedWeeks: 2, taught: false, taughtWeek: null,
    desc: "Work, kinetic and potential energy, and conservation of energy.",
    guidance: "Use energy conservation instead of kinematics where possible.",
    subtopics: ["Work done", "Kinetic & potential energy", "Conservation of energy"],
    assessments: [{ name: "HW", weight: 0.4 }, { name: "Quiz", weight: 0.6 }],
  },
  MOM: {
    id: "MOM", courseId: "physics-101", tag: "MOM", label: "Momentum & Collisions",
    x: 480, y: 100, prereqs: ["NEWT"], hours: 6, estimatedWeeks: 2, taught: false, taughtWeek: null,
    desc: "Momentum, impulse, and elastic/inelastic collisions.",
    guidance: "Practice applying conservation of momentum in 1D.",
    subtopics: ["Momentum", "Impulse", "Elastic collisions", "Inelastic collisions"],
    assessments: [{ name: "HW", weight: 0.4 }, { name: "Quiz", weight: 0.6 }],
  },
  CIRC: {
    id: "CIRC", courseId: "physics-101", tag: "CIR", label: "Circular Motion",
    x: 480, y: 250, prereqs: ["NEWT"], hours: 6, estimatedWeeks: 2, taught: false, taughtWeek: null,
    desc: "Centripetal acceleration and uniform circular motion.",
    guidance: "Centripetal force is always directed toward the center.",
    subtopics: ["Centripetal acceleration", "Centripetal force", "Banked curves"],
    assessments: [{ name: "HW", weight: 0.4 }, { name: "Quiz", weight: 0.6 }],
  },
  OSC: {
    id: "OSC", courseId: "physics-101", tag: "OSC", label: "Oscillations",
    x: 620, y: 250, prereqs: ["ENERGY", "MOM"], hours: 6, estimatedWeeks: 2, taught: false, taughtWeek: null,
    desc: "Simple harmonic motion, springs, and pendulums.",
    guidance: "Compare SHM energy between kinetic and potential forms.",
    subtopics: ["SHM basics", "Spring-mass systems", "Pendulum motion"],
    assessments: [{ name: "HW", weight: 0.4 }, { name: "Quiz", weight: 0.6 }],
  },
  WAV: {
    id: "WAV", courseId: "physics-101", tag: "WAV", label: "Waves & Sound",
    x: 760, y: 250, prereqs: ["OSC"], hours: 6, estimatedWeeks: 2, taught: false, taughtWeek: null,
    desc: "Wave properties, superposition, and sound intensity.",
    guidance: "Wave speed = frequency × wavelength for all waves.",
    subtopics: ["Wave properties", "Superposition", "Sound intensity"],
    assessments: [{ name: "HW", weight: 0.4 }, { name: "Quiz", weight: 0.6 }],
  },
};

export function getLessons(courseId: string): Lesson[] {
  return Object.values(LESSON_DATA).filter((l) => l.courseId === courseId);
}

export interface RawParsedLesson {
  id: string;
  label: string;
  hours: number;
  subtopics: string[];
  prereqs?: string[];
  assessments: Array<{ name: string; weight: number }>;
  estimatedWeeks: number;
  tag?: string;
}

/** ใช้สำหรับ course ที่ teacher สร้างเอง (จาก OCR) — ลงทะเบียนเข้า registry เดียวกัน */
export function registerLessons(courseId: string, raw: RawParsedLesson[]): string[] {
  const rawIds = raw.map((r) => r.id);
  raw.forEach((l, i) => {
    const col = (i % 4) * 200 + 80;
    const row = Math.floor(i / 4) * 150 + 150;
    const lesson: Lesson = {
      id: l.id,
      courseId,
      tag: l.tag ?? l.id.slice(0, 3).toUpperCase(),
      label: l.label,
      x: col,
      y: row,
      prereqs: (l.prereqs ?? []).filter((p) => rawIds.includes(p)),
      hours: l.hours,
      estimatedWeeks: l.estimatedWeeks,
      taught: false,
      taughtWeek: null,
      desc: "",
      guidance: "",
      subtopics: l.subtopics,
      assessments: l.assessments,
    };
    if (!LESSON_DATA[l.id]) LESSON_DATA[l.id] = lesson;
  });
  return rawIds;
}

export function getLesson(id: string): Lesson | undefined {
  return LESSON_DATA[id];
}

export function getLessonIds(courseId: string): string[] {
  return getLessons(courseId).map((l) => l.id);
}