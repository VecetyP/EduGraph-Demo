/* ==========================================================================
   EDUGRAPH MAIN APPLICATION CONTROLLER
   ========================================================================== */

// 1. DATA MODELS

// Curriculum Map (DAG)
const TOPICS = {
    ARITH: { 
        id: "ARITH", 
        tag: "ARI",
        label: "Arithmetic", 
        x: 80, 
        y: 250, 
        prereqs: [], 
        desc: "Foundational mathematics: operations, decimals, fractions, and order of operations.",
        guidance: "Review order of operations (PEMDAS), fractions arithmetic, and absolute value calculations. Focus on building mental arithmetic speed.",
        taught: true,
        estimatedWeeks: 1
    },
    ALG_PRE: { 
        id: "ALG_PRE", 
        tag: "PRE",
        label: "Pre-Algebra", 
        x: 200, 
        y: 250, 
        prereqs: ["ARITH"], 
        desc: "Introduction to variables, simplifying expressions, and ratio analysis.",
        guidance: "Practice translating word problems into algebraic expressions. Review distributive property and combining like terms.",
        taught: true,
        estimatedWeeks: 1
    },
    EQ_LIN: { 
        id: "EQ_LIN", 
        tag: "LIN",
        label: "Linear Equations", 
        x: 340, 
        y: 150, 
        prereqs: ["ALG_PRE"], 
        desc: "Solving single-variable equations, linear graphing, slopes, and y-intercepts.",
        guidance: "Focus on isolating variables, graphing using slope-intercept form (y = mx + b), and solving absolute value equations.",
        taught: true,
        estimatedWeeks: 2
    },
    INEQ: { 
        id: "INEQ", 
        tag: "INE",
        label: "Inequalities", 
        x: 340, 
        y: 350, 
        prereqs: ["ALG_PRE"], 
        desc: "Solving and graphing inequalities on coordinates and number lines.",
        guidance: "Practice flipping the inequality sign when multiplying or dividing by negative numbers. Review compound inequalities.",
        taught: true,
        estimatedWeeks: 1
    },
    EQ_SYS: { 
        id: "EQ_SYS", 
        tag: "SYS",
        label: "Systems of Equations", 
        x: 480, 
        y: 100, 
        prereqs: ["EQ_LIN"], 
        desc: "Solving systems of two or more linear equations using multiple methods.",
        guidance: "Study substitution, elimination, and graphing methods. Focus on real-world applications (mixture and rate problems).",
        taught: true,
        estimatedWeeks: 2
    },
    EQ_QUAD: { 
        id: "EQ_QUAD", 
        tag: "QUD",
        label: "Quadratic Equations", 
        x: 480, 
        y: 250, 
        prereqs: ["EQ_LIN", "INEQ"], 
        desc: "Factoring, graphing parabolas, and applying the quadratic formula.",
        guidance: "Master factoring trinomials, completing the square, graphing vertex form, and applying the quadratic formula to find real and complex roots.",
        taught: true,
        estimatedWeeks: 2
    },
    FUNC: { 
        id: "FUNC", 
        tag: "FNC",
        label: "Functions & Graphs", 
        x: 620, 
        y: 250, 
        prereqs: ["EQ_SYS", "EQ_QUAD"], 
        desc: "Function notation, domain, range, transformations, and composition.",
        guidance: "Work on composite functions, identifying domain restrictions (dividers, roots), and applying translations, reflections, and vertical stretches.",
        taught: true,
        estimatedWeeks: 2
    },
    EXP_LOG: { 
        id: "EXP_LOG", 
        tag: "LOG",
        label: "Exponents & Logs", 
        x: 760, 
        y: 150, 
        prereqs: ["FUNC"], 
        desc: "Laws of logarithms, exponential functions, decay rates, and bases.",
        guidance: "Practice converting between logarithmic and exponential forms. Master logarithm rules (product, quotient, power) and solving log equations.",
        taught: true,
        estimatedWeeks: 2
    },
    LIMIT: { 
        id: "LIMIT", 
        tag: "LIM",
        label: "Limits & Continuity", 
        x: 760, 
        y: 350, 
        prereqs: ["FUNC"], 
        desc: "Limits, continuity, vertical and horizontal asymptotes, and rates of change.",
        guidance: "Study graphical limits, direct substitution, factoring/conjugate algebra for indeterminate forms (0/0), and vertical/horizontal asymptotes.",
        taught: false,
        estimatedWeeks: 2
    },
    DERIV: { 
        id: "DERIV", 
        tag: "DER",
        label: "Derivatives", 
        x: 900, 
        y: 250, 
        prereqs: ["LIMIT"], 
        desc: "Rates of change, tangent lines, differentiation rules, and optimization.",
        guidance: "Focus on the definition of a derivative, power rule, product rule, quotient rule, and chain rule. Apply differentiation to solve velocity and optimization word problems.",
        taught: false,
        estimatedWeeks: 3
    }
};

// Assignments Database
const ASSIGNMENTS = {
    ARITH_HW1: { id: "ARITH_HW1", topicId: "ARITH", title: "Arithmetic Operations Sheet", weight: 0.4, type: "Homework" },
    ARITH_QZ1: { id: "ARITH_QZ1", topicId: "ARITH", title: "Order of Operations Quiz", weight: 0.6, type: "Quiz" },
    
    ALG_PRE_HW1: { id: "ALG_PRE_HW1", topicId: "ALG_PRE", title: "Algebraic Expressions Practice", weight: 0.5, type: "Homework" },
    ALG_PRE_EX1: { id: "ALG_PRE_EX1", topicId: "ALG_PRE", title: "Pre-Algebra Test", weight: 0.5, type: "Exam" },
    
    EQ_LIN_HW1: { id: "EQ_LIN_HW1", topicId: "EQ_LIN", title: "Graphing Slopes Assignment", weight: 0.3, type: "Homework" },
    EQ_LIN_HW2: { id: "EQ_LIN_HW2", topicId: "EQ_LIN", title: "Slope-Intercept Equations", weight: 0.3, type: "Homework" },
    EQ_LIN_QZ1: { id: "EQ_LIN_QZ1", topicId: "EQ_LIN", title: "Linear Equations Assessment", weight: 0.4, type: "Quiz" },
    
    INEQ_HW1: { id: "INEQ_HW1", topicId: "INEQ", title: "Graphing Inequalities Sheet", weight: 0.5, type: "Homework" },
    INEQ_QZ1: { id: "INEQ_QZ1", topicId: "INEQ", title: "Inequalities Chapter Test", weight: 0.5, type: "Quiz" },
    
    EQ_SYS_HW1: { id: "EQ_SYS_HW1", topicId: "EQ_SYS", title: "Systems Substitution Worksheet", weight: 0.4, type: "Homework" },
    EQ_SYS_QZ1: { id: "EQ_SYS_QZ1", topicId: "EQ_SYS", title: "Systems Elimination Assessment", weight: 0.6, type: "Quiz" },
    
    EQ_QUAD_HW1: { id: "EQ_QUAD_HW1", topicId: "EQ_QUAD", title: "Factoring Trinomials Practice", weight: 0.3, type: "Homework" },
    EQ_QUAD_HW2: { id: "EQ_QUAD_HW2", topicId: "EQ_QUAD", title: "Quadratic Formula Worksheet", weight: 0.3, type: "Homework" },
    EQ_QUAD_EX1: { id: "EQ_QUAD_EX1", topicId: "EQ_QUAD", title: "Midterm Exam", weight: 0.4, type: "Exam" },
    
    FUNC_HW1: { id: "FUNC_HW1", topicId: "FUNC", title: "Functions Domain & Range Homework", weight: 0.5, type: "Homework" },
    FUNC_LB1: { id: "FUNC_LB1", topicId: "FUNC", title: "Graph Transformations Lab", weight: 0.5, type: "Homework" },
    
    EXP_LOG_HW1: { id: "EXP_LOG_HW1", topicId: "EXP_LOG", title: "Exponential Growth & Decay HW", weight: 0.4, type: "Homework" },
    EXP_LOG_QZ1: { id: "EXP_LOG_QZ1", topicId: "EXP_LOG", title: "Logarithmic Laws Quiz", weight: 0.6, type: "Quiz" },
    
    LIMIT_HW1: { id: "LIMIT_HW1", topicId: "LIMIT", title: "Limits Evaluation Practice", weight: 0.4, type: "Homework" },
    LIMIT_QZ1: { id: "LIMIT_QZ1", topicId: "LIMIT", title: "Limits & Continuity Quiz", weight: 0.6, type: "Quiz" },
    
    DERIV_HW1: { id: "DERIV_HW1", topicId: "DERIV", title: "Differentiation Rules HW", weight: 0.3, type: "Homework" },
    DERIV_HW2: { id: "DERIV_HW2", topicId: "DERIV", title: "Optimization Problems Worksheet", weight: 0.3, type: "Homework" },
    DERIV_EX1: { id: "DERIV_EX1", topicId: "DERIV", title: "Final Exam", weight: 0.4, type: "Exam" }
};

// Students Database
const STUDENTS = [
    {
        id: "alex",
        name: "Alex Rivera",
        avatar: "AR",
        grades: {},
        assignmentGrades: {
            ARITH_HW1: 96, ARITH_QZ1: 99,
            ALG_PRE_HW1: 94, ALG_PRE_EX1: 96,
            EQ_LIN_HW1: 91, EQ_LIN_HW2: 93, EQ_LIN_QZ1: 92,
            INEQ_HW1: 89, INEQ_QZ1: 91,
            EQ_SYS_HW1: 86, EQ_SYS_QZ1: 89,
            EQ_QUAD_HW1: 85, EQ_QUAD_HW2: 83, EQ_QUAD_EX1: 86,
            FUNC_HW1: 81, FUNC_LB1: 83,
            EXP_LOG_HW1: 78, EXP_LOG_QZ1: 81
        }
    },
    {
        id: "chloe",
        name: "Chloe Chen",
        avatar: "CC",
        grades: {},
        assignmentGrades: {
            ARITH_HW1: 94, ARITH_QZ1: 96,
            ALG_PRE_HW1: 80, ALG_PRE_EX1: 84,
            EQ_LIN_HW1: 55, EQ_LIN_HW2: 50, EQ_LIN_QZ1: 46,
            INEQ_HW1: 48, INEQ_QZ1: 42,
            EQ_SYS_HW1: 38, EQ_SYS_QZ1: 33,
            EQ_QUAD_HW1: 30, EQ_QUAD_HW2: 25, EQ_QUAD_EX1: 29,
            FUNC_HW1: 20, FUNC_LB1: 20,
            EXP_LOG_HW1: 15, EXP_LOG_QZ1: 15
        }
    },
    {
        id: "marcus",
        name: "Marcus Vance",
        avatar: "MV",
        grades: {},
        assignmentGrades: {
            ARITH_HW1: 88, ARITH_QZ1: 91,
            ALG_PRE_HW1: 82, ALG_PRE_EX1: 88,
            EQ_LIN_HW1: 72, EQ_LIN_HW2: 78, EQ_LIN_QZ1: 75,
            INEQ_HW1: 75, INEQ_QZ1: 80,
            EQ_SYS_HW1: 45, EQ_SYS_QZ1: 40,
            EQ_QUAD_HW1: 42, EQ_QUAD_HW2: 48, EQ_QUAD_EX1: 45,
            FUNC_HW1: 52, FUNC_LB1: 58,
            EXP_LOG_HW1: 48, EXP_LOG_QZ1: 51
        }
    },
    {
        id: "sophia",
        name: "Sophia Patel",
        avatar: "SP",
        grades: {},
        assignmentGrades: {
            ARITH_HW1: 100, ARITH_QZ1: 100,
            ALG_PRE_HW1: 98, ALG_PRE_EX1: 98,
            EQ_LIN_HW1: 99, EQ_LIN_HW2: 99, EQ_LIN_QZ1: 99,
            INEQ_HW1: 96, INEQ_QZ1: 98,
            EQ_SYS_HW1: 95, EQ_SYS_QZ1: 97,
            EQ_QUAD_HW1: 94, EQ_QUAD_HW2: 96, EQ_QUAD_EX1: 95,
            FUNC_HW1: 93, FUNC_LB1: 95,
            EXP_LOG_HW1: 90, EXP_LOG_QZ1: 93
        }
    },
    {
        id: "ryan",
        name: "Ryan Gallagher",
        avatar: "RG",
        grades: {},
        assignmentGrades: {
            ARITH_HW1: 90, ARITH_QZ1: 93,
            ALG_PRE_HW1: 86, ALG_PRE_EX1: 90,
            EQ_LIN_HW1: 82, EQ_LIN_HW2: 88, EQ_LIN_QZ1: 85,
            INEQ_HW1: 80, INEQ_QZ1: 83,
            EQ_SYS_HW1: 78, EQ_SYS_QZ1: 81,
            EQ_QUAD_HW1: 75, EQ_QUAD_HW2: 81, EQ_QUAD_EX1: 78,
            FUNC_HW1: 72, FUNC_LB1: 78,
            EXP_LOG_HW1: 32, EXP_LOG_QZ1: 29
        }
    }
];

// Dynamic Question database templates for Printable Student Remediation Handouts
const REMEDIATION_TEMPLATES = {
    ARITH: {
        concept: "Order of Operations & Fractions",
        workedExample: {
            problem: "Evaluate: 18 - 3 * (4 + 2) + 12 / 4",
            steps: [
                "Step 1 (Parentheses first): Calculate (4 + 2) = 6. The expression becomes: 18 - 3 * 6 + 12 / 4",
                "Step 2 (Multiplication & Division from left to right): 3 * 6 = 18 and 12 / 4 = 3. The expression becomes: 18 - 18 + 3",
                "Step 3 (Addition & Subtraction from left to right): 18 - 18 = 0, and 0 + 3 = 3. Final answer: 3"
            ]
        },
        problems: [
            "Simplify: 24 / (6 - 2) + 3 * 5",
            "Evaluate: (8 + 4) * 2 - 16 / 4",
            "Calculate: 35 - 5 * 6 + (14 - 8)"
        ]
    },
    ALG_PRE: {
        concept: "Variables & Expressions Simplifying",
        workedExample: {
            problem: "Simplify: 4(x + 3) - 2x + 5",
            steps: [
                "Step 1 (Distributive Property): Multiply 4 across (x + 3): 4*x + 4*3 = 4x + 12. Expression is: 4x + 12 - 2x + 5",
                "Step 2 (Group Like Terms): Rearrange: (4x - 2x) + (12 + 5)",
                "Step 3 (Combine Coefficients): 4x - 2x = 2x, and 12 + 5 = 17. Final simplified expression: 2x + 17"
            ]
        },
        problems: [
            "Simplify the expression: 3(y - 2) + 5y - 7",
            "Expand and simplify: -2(a + 4) + 6a - 1",
            "Simplify: 8k - (3k - 5) + 12"
        ]
    },
    EQ_LIN: {
        concept: "Solving Two-Step Linear Equations",
        workedExample: {
            problem: "Solve for x: 3x - 7 = 14",
            steps: [
                "Step 1 (Addition Property of Equality): Add 7 to both sides of the equation: 3x - 7 + 7 = 14 + 7, simplifying to: 3x = 21",
                "Step 2 (Division Property of Equality): Divide both sides by 3: 3x / 3 = 21 / 3",
                "Step 3 (Find solution): x = 7"
            ]
        },
        problems: [
            "Solve for x: 5x + 12 = 37",
            "Solve for y: -4y - 9 = 15",
            "Solve for a: a/3 + 6 = 10"
        ]
    },
    INEQ: {
        concept: "Solving & Graphing Inequalities",
        workedExample: {
            problem: "Solve and graph: -2x + 5 < 11",
            steps: [
                "Step 1 (Subtract constant): Subtract 5 from both sides: -2x < 6",
                "Step 2 (Divide by negative coefficient): Divide both sides by -2. IMPORTANT: Flip the inequality symbol when dividing by a negative number!",
                "Step 3 (Simplify): x > -3"
            ]
        },
        problems: [
            "Solve the inequality: 3x - 8 >= 7",
            "Solve and flip symbol if negative: -5y + 4 < 24",
            "Solve: 2(a - 3) <= 10"
        ]
    },
    EQ_SYS: {
        concept: "Systems of Linear Equations (Substitution)",
        workedExample: {
            problem: "Solve system: y = 2x - 1  and  3x + y = 9",
            steps: [
                "Step 1 (Substitute): Substitute y inside the second equation: 3x + (2x - 1) = 9",
                "Step 2 (Solve for x): Combine terms: 5x - 1 = 9 => 5x = 10 => x = 2",
                "Step 3 (Solve for y): Put x=2 back into y equation: y = 2(2) - 1 = 3. Solution: (2, 3)"
            ]
        },
        problems: [
            "Solve by substitution: y = 3x + 2  and  2x + y = 12",
            "Solve the system: x + y = 8  and  2x - y = 4",
            "Solve the system: 3x - y = 7  and  x + 2y = 7"
        ]
    },
    EQ_QUAD: {
        concept: "Quadratic Factoring & Equations",
        workedExample: {
            problem: "Solve by factoring: x^2 - 5x + 6 = 0",
            steps: [
                "Step 1 (Find factors): Find two numbers that multiply to +6 and add to -5. These numbers are -2 and -3.",
                "Step 2 (Write factored form): Factor as: (x - 2)(x - 3) = 0",
                "Step 3 (Solve for x): Set each factor to 0: x - 2 = 0 => x = 2  or  x - 3 = 0 => x = 3. Solutions: x = 2, 3"
            ]
        },
        problems: [
            "Solve by factoring: x^2 - 7x + 12 = 0",
            "Solve using the quadratic formula: x^2 - 4x - 5 = 0",
            "Solve by factoring: x^2 + 8x + 15 = 0"
        ]
    },
    FUNC: {
        concept: "Functions Domain, Range & Notation",
        workedExample: {
            problem: "If f(x) = x^2 - 3, find f(4) and the domain of g(x) = 1/(x-2)",
            steps: [
                "Step 1 (Evaluate notation): Put x=4 inside f(x): f(4) = 4^2 - 3 = 16 - 3 = 13",
                "Step 2 (Domain constraint): For g(x) = 1/(x-2), division by zero is undefined, so the denominator x-2 cannot equal 0.",
                "Step 3 (Solve domain restriction): x != 2. Domain is all real numbers except x = 2."
            ]
        },
        problems: [
            "Given f(x) = -3x + 7, find f(-2)",
            "Find the domain of the function: h(x) = sqrt(x - 5)",
            "Determine the domain of the function: g(x) = 3/(2x - 8)"
        ]
    },
    EXP_LOG: {
        concept: "Logarithm Rules & Conversions",
        workedExample: {
            problem: "Solve for x: log_2(x) + log_2(x - 2) = 3",
            steps: [
                "Step 1 (Product rule): Combine log additions into multiplication: log_2(x * (x - 2)) = 3",
                "Step 2 (Exponential form): Convert to base 2 form: x(x - 2) = 2^3 = 8",
                "Step 3 (Solve quadratics): x^2 - 2x - 8 = 0 => (x - 4)(x + 2) = 0. x = 4 (discard negative root x = -2). Solution: x = 4"
            ]
        },
        problems: [
            "Convert to exponential form: log_3(81) = 4",
            "Solve for x: log_5(2x - 3) = 2",
            "Expand using log laws: log(a^2 * b^3)"
        ]
    },
    LIMIT: {
        concept: "Evaluating Limits Algebraically",
        workedExample: {
            problem: "Evaluate: lim (x -> 3) [ (x^2 - 9) / (x - 3) ]",
            steps: [
                "Step 1 (Direct substitution check): Plunging in x=3 gives (9-9)/(3-3) = 0/0 (Indeterminate Form). We must simplify first.",
                "Step 2 (Factor numerator): Factor the difference of squares: (x - 3)(x + 3) / (x - 3)",
                "Step 3 (Cancel & substitute): Cancel (x - 3): lim (x -> 3) (x + 3) = 3 + 3 = 6"
            ]
        },
        problems: [
            "Evaluate the limit: lim (x -> 2) [ (x^2 - 4) / (x - 2) ]",
            "Evaluate the limit: lim (x -> 4) [ (x^2 - 5x + 4) / (x - 4) ]",
            "Find the limit: lim (x -> 5) [ (2x - 10) / (x^2 - 25) ]"
        ]
    },
    DERIV: {
        concept: "Basic Derivative Rules (Power Rule)",
        workedExample: {
            problem: "Find f'(x) for f(x) = 3x^4 - 5x^2 + 7x - 9",
            steps: [
                "Step 1 (Apply power rule): The power rule states d/dx(x^n) = n * x^(n-1). For 3x^4: 3 * (4x^3) = 12x^3",
                "Step 2 (Differentiate second & third terms): For -5x^2: -5 * (2x^1) = -10x. For 7x: 7 * 1 = 7.",
                "Step 3 (Constant derivative): The derivative of a constant (-9) is 0. Combine results: f'(x) = 12x^3 - 10x + 7"
            ]
        },
        problems: [
            "Find the derivative of: f(x) = 4x^3 + 2x^2 - 6x + 10",
            "Calculate dy/dx for: y = 5x^4 - 3/x",
            "Find the slope of tangent line to y = x^2 - 3x at x = 4"
        ]
    }
};

// Calculate overall student topic grades dynamically from their assignments
function recalculateStudentGrades(student) {
    Object.keys(TOPICS).forEach(topicId => {
        const topicAssignments = Object.values(ASSIGNMENTS).filter(a => a.topicId === topicId);
        if (topicAssignments.length === 0) return;
        
        let weightedSum = 0;
        let totalWeight = 0;
        
        topicAssignments.forEach(a => {
            const grade = student.assignmentGrades[a.id];
            if (grade !== undefined && grade !== null) {
                weightedSum += grade * a.weight;
                totalWeight += a.weight;
            }
        });
        
        student.grades[topicId] = totalWeight > 0 ? Math.round(weightedSum / totalWeight) : 0;
    });
}

// Initial recalculation
STUDENTS.forEach(recalculateStudentGrades);

// App State
let activeView = "dashboard-view";
let activeStudentId = "alex";
let selectedNodeId = null;
let activeSyllabusTopicId = null;
let activeExamId = null;

// Tooltip DOM Element
let tooltipEl = null;

// Navigate to a student's profile by their student ID
function navigateToStudentProfile(studentId) {
    const student = STUDENTS.find(s => s.id === studentId);
    if (!student) return;
    
    // Switch to student view
    switchView("student-view");
    
    // Select that student
    activeStudentId = student.id;
    
    // Highlight their roster card
    const rosterCards = document.querySelectorAll(".roster-card");
    rosterCards.forEach(c => c.classList.remove("active"));
    
    // Find the roster card matching the name
    const rosterCard = Array.from(rosterCards).find(c => c.querySelector(".roster-name").textContent === student.name);
    if (rosterCard) {
        rosterCard.classList.add("active");
    }
    
    // Load student details
    loadStudentGraphAndDetails(student);
}

// ==========================================================================
// 2. HELPER FUNCTIONS

// Get Mastery Color & Glow Class
function getMasteryClass(score) {
    if (score >= 80) return { name: "green", glow: "glow-green", color: "var(--green-base)", badge: "bg-green-badge" };
    if (score >= 60) return { name: "yellow", glow: "glow-yellow", color: "var(--yellow-base)", badge: "bg-yellow-badge" };
    return { name: "red", glow: "glow-red", color: "var(--red-base)", badge: "bg-red-badge" };
}

// Calculate Class Averages for all Topics
function getClassAverages() {
    const averages = {};
    const topicKeys = Object.keys(TOPICS);
    
    topicKeys.forEach(topicId => {
        let sum = 0;
        STUDENTS.forEach(student => {
            sum += student.grades[topicId] || 0;
        });
        averages[topicId] = Math.round((sum / STUDENTS.length) * 10) / 10;
    });
    
    return averages;
}

// Check Prerequisites status for a student
function getPrereqStatus(student, topicId) {
    const topic = TOPICS[topicId];
    if (topic.prereqs.length === 0) return { isUnlocked: true, brokenPrereqs: [] };
    
    const brokenPrereqs = [];
    topic.prereqs.forEach(preId => {
        const preScore = student.grades[preId];
        if (preScore < 60) {
            brokenPrereqs.push(preId);
        }
    });
    
    return {
        isUnlocked: brokenPrereqs.length === 0,
        brokenPrereqs: brokenPrereqs
    };
}

// Create Tooltip DOM Element
function initTooltip() {
    tooltipEl = document.createElement("div");
    tooltipEl.className = "node-tooltip";
    document.body.appendChild(tooltipEl);
}

// Show Tooltip
function showTooltip(e, contentHtml) {
    if (!tooltipEl) return;
    tooltipEl.innerHTML = contentHtml;
    tooltipEl.style.opacity = 1;
    moveTooltip(e);
}

// Move Tooltip
function moveTooltip(e) {
    if (!tooltipEl) return;
    const tooltipWidth = tooltipEl.offsetWidth;
    const tooltipHeight = tooltipEl.offsetHeight;
    
    // Position offset
    let left = e.pageX + 15;
    let top = e.pageY + 15;
    
    // Prevent screen overflow
    if (left + tooltipWidth > window.innerWidth) {
        left = e.pageX - tooltipWidth - 15;
    }
    if (top + tooltipHeight > window.innerHeight) {
        top = e.pageY - tooltipHeight - 15;
    }
    
    tooltipEl.style.left = `${left}px`;
    tooltipEl.style.top = `${top}px`;
}

// Hide Tooltip
function hideTooltip() {
    if (!tooltipEl) return;
    tooltipEl.style.opacity = 0;
}

// ==========================================================================
// 3. GRAPH RENDERING ENGINE

// Persistent viewport coordinates for dragging & zooming class-graph and student-graph
const GRAPH_STATES = {
    "class-graph": { panX: 0, panY: 0, scale: 1 },
    "student-graph": { panX: 0, panY: 0, scale: 1 }
};

// Graph interaction state machine variables (persisted globally to prevent redraw state resets)
let isPanning = false;
let hasDragged = false;
let dragNodeId = null;

function drawKnowledgeGraph(svgId, dataset, isStudentView = false, studentObj = null) {
    const svg = document.getElementById(svgId);
    if (!svg) return;
    
    // Clear previous elements
    svg.innerHTML = "";
    
    // Get or initialize persistent state
    if (!GRAPH_STATES[svgId]) {
        GRAPH_STATES[svgId] = { panX: 0, panY: 0, scale: 1 };
    }
    const state = GRAPH_STATES[svgId];
    
    // Define filters & markers
    const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
    
    // Create markers for arrows (Green, Yellow, Red, Muted)
    const markerColors = [
        { id: "arrow-green", color: "var(--green-base)" },
        { id: "arrow-yellow", color: "var(--yellow-base)" },
        { id: "arrow-red", color: "var(--red-base)" },
        { id: "arrow-muted", color: "rgba(255, 255, 255, 0.15)" }
    ];
    
    markerColors.forEach(item => {
        const marker = document.createElementNS("http://www.w3.org/2000/svg", "marker");
        marker.setAttribute("id", item.id);
        marker.setAttribute("viewBox", "0 0 10 10");
        marker.setAttribute("refX", "6");
        marker.setAttribute("refY", "5");
        marker.setAttribute("markerWidth", "6");
        marker.setAttribute("markerHeight", "6");
        marker.setAttribute("orient", "auto-start-reverse");
        
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", "M 0 1.5 L 8 5 L 0 8.5 z");
        path.style.fill = item.color;
        
        marker.appendChild(path);
        defs.appendChild(marker);
    });
    
    // Create grid pattern definition
    const pattern = document.createElementNS("http://www.w3.org/2000/svg", "pattern");
    pattern.setAttribute("id", "grid-pattern");
    pattern.setAttribute("width", "40");
    pattern.setAttribute("height", "40");
    pattern.setAttribute("patternUnits", "userSpaceOnUse");
    
    const patternPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
    patternPath.setAttribute("d", "M 40 0 L 0 0 0 40");
    patternPath.setAttribute("fill", "none");
    patternPath.setAttribute("stroke", "rgba(255, 255, 255, 0.08)");
    patternPath.setAttribute("stroke-width", "1");
    pattern.appendChild(patternPath);
    defs.appendChild(pattern);
    
    // Create radial gradient for fading mask (invisible near bounds)
    const radGrad = document.createElementNS("http://www.w3.org/2000/svg", "radialGradient");
    radGrad.setAttribute("id", "grid-fade");
    radGrad.setAttribute("cx", "50%");
    radGrad.setAttribute("cy", "50%");
    radGrad.setAttribute("r", "50%");
    
    const stop0 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
    stop0.setAttribute("offset", "0%");
    stop0.setAttribute("stop-color", "#fff");
    stop0.setAttribute("stop-opacity", "1");
    
    const stop70 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
    stop70.setAttribute("offset", "70%");
    stop70.setAttribute("stop-color", "#fff");
    stop70.setAttribute("stop-opacity", "0.65");
    
    const stop100 = document.createElementNS("http://www.w3.org/2000/svg", "stop");
    stop100.setAttribute("offset", "100%");
    stop100.setAttribute("stop-color", "#fff");
    stop100.setAttribute("stop-opacity", "0");
    
    radGrad.appendChild(stop0);
    radGrad.appendChild(stop70);
    radGrad.appendChild(stop100);
    defs.appendChild(radGrad);
    
    // Create Mask
    const mask = document.createElementNS("http://www.w3.org/2000/svg", "mask");
    mask.setAttribute("id", "grid-mask");
    
    const maskRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    maskRect.setAttribute("width", "1050");
    maskRect.setAttribute("height", "500");
    maskRect.setAttribute("fill", "url(#grid-fade)");
    mask.appendChild(maskRect);
    defs.appendChild(mask);
    
    svg.appendChild(defs);
    
    // Viewport group for panning and zooming
    const viewport = document.createElementNS("http://www.w3.org/2000/svg", "g");
    viewport.setAttribute("id", `${svgId}-viewport`);
    viewport.setAttribute("transform", `translate(${state.panX}, ${state.panY}) scale(${state.scale})`);
    
    // Draw background grid rect inside viewport (so it pans/zooms with the nodes)
    const gridRect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    gridRect.setAttribute("x", "0");
    gridRect.setAttribute("y", "0");
    gridRect.setAttribute("width", "1050");
    gridRect.setAttribute("height", "500");
    gridRect.setAttribute("fill", "url(#grid-pattern)");
    gridRect.setAttribute("mask", "url(#grid-mask)");
    viewport.appendChild(gridRect);
    
    const nodeRadius = 26;
    
    // A. DRAW EDGES (LINES) FIRST
    Object.keys(TOPICS).forEach(targetId => {
        const target = TOPICS[targetId];
        
        target.prereqs.forEach(sourceId => {
            const source = TOPICS[sourceId];
            
            // Vector calculation to stop arrows at node boundaries
            const dx = target.x - source.x;
            const dy = target.y - source.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist === 0) return;
            
            const ux = dx / dist;
            const uy = dy / dist;
            
            // Adjust start & end coordinates
            const x1 = source.x + (nodeRadius * ux);
            const y1 = source.y + (nodeRadius * uy);
            
            // Add padding for marker arrowhead
            const x2 = target.x - ((nodeRadius + 6) * ux);
            const y2 = target.y - ((nodeRadius + 6) * uy);
            
            // Create Path element
            const edgePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
            edgePath.setAttribute("d", `M ${x1} ${y1} L ${x2} ${y2}`);
            edgePath.setAttribute("class", "graph-edge");
            
            // Decide edge styling
            let strokeColor = "rgba(255,255,255,0.15)";
            let markerId = "arrow-muted";
            let isDashed = false;
            
            const isSourceTaught = TOPICS[sourceId].taught !== false;
            const isTargetTaught = TOPICS[targetId].taught !== false;
            
            if (!isSourceTaught || !isTargetTaught) {
                strokeColor = "rgba(255, 255, 255, 0.08)";
                markerId = "arrow-muted";
                isDashed = true;
            } else if (isStudentView && studentObj) {
                // If viewing a student, check if prerequisite is mastered (score >= 60%)
                const preScore = studentObj.grades[sourceId];
                const info = getMasteryClass(preScore);
                
                strokeColor = info.color;
                markerId = `arrow-${info.name}`;
                
                // If prerequisite is blocked (< 60%), make pipeline dashed
                if (preScore < 60) {
                    isDashed = true;
                    strokeColor = "var(--red-base)";
                    markerId = "arrow-red";
                }
            } else {
                // Class Average View
                const preAvg = dataset[sourceId];
                const info = getMasteryClass(preAvg);
                strokeColor = info.color;
                markerId = `arrow-${info.name}`;
                if (preAvg < 60) {
                    isDashed = true;
                }
            }
            
            edgePath.setAttribute("stroke", strokeColor);
            edgePath.setAttribute("marker-end", `url(#${markerId})`);
            edgePath.style.strokeWidth = "2.5px";
            
            if (isDashed) {
                edgePath.classList.add("dashed");
            } else {
                edgePath.classList.add("solid");
            }
            
            viewport.appendChild(edgePath);
        });
    });
    
    // (Active drag operation states are maintained in global scope)
    
    // B. DRAW NODES (CIRCLES + LABELS) SECOND
    Object.keys(TOPICS).forEach(nodeId => {
        const node = TOPICS[nodeId];
        const score = dataset[nodeId];
        const isTaught = node.taught !== false;
        const masteryInfo = isTaught 
            ? getMasteryClass(score)
            : { name: "planned", glow: "glow-planned", color: "#475569", badge: "bg-planned-badge" };
        
        const isUnlocked = isStudentView && studentObj ? getPrereqStatus(studentObj, nodeId).isUnlocked : true;
        
        // Group Container
        const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
        group.setAttribute("class", `graph-node ${masteryInfo.glow}`);
        group.setAttribute("id", `node-${svgId}-${nodeId}`);
        if (selectedNodeId === nodeId) {
            group.classList.add("active");
        }
        
        // Node Circle Background
        const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        circle.setAttribute("cx", node.x);
        circle.setAttribute("cy", node.y);
        circle.setAttribute("r", nodeRadius);
        circle.setAttribute("class", "bg-circle");
        circle.style.cursor = "grab";
        
        if (!isTaught) {
            circle.setAttribute("stroke", "rgba(255, 255, 255, 0.15)");
            circle.setAttribute("stroke-dasharray", "4,4");
        } else {
            circle.setAttribute("stroke", isUnlocked ? masteryInfo.color : "var(--text-muted)");
        }
        
        // Custom neon inline shadow variables
        circle.style.setProperty("--glow-color", isTaught ? masteryInfo.color : "transparent");
        
        // Topic short abbreviation label (ARI, LIN, etc.)
        const tagText = document.createElementNS("http://www.w3.org/2000/svg", "text");
        tagText.setAttribute("x", node.x);
        tagText.setAttribute("y", node.y + 4);
        tagText.setAttribute("class", "node-tag");
        tagText.setAttribute("fill", isUnlocked && isTaught ? "#fff" : "rgba(255,255,255,0.3)");
        tagText.style.pointerEvents = "none";
        tagText.textContent = node.tag;
        
        // Topic full title label under node
        const labelText = document.createElementNS("http://www.w3.org/2000/svg", "text");
        labelText.setAttribute("x", node.x);
        labelText.setAttribute("y", node.y + 42);
        labelText.setAttribute("class", "node-label");
        labelText.style.pointerEvents = "none";
        labelText.textContent = node.label;
        if (selectedNodeId === nodeId) {
            labelText.style.fill = "#fff";
            labelText.style.fontWeight = "700";
        } else {
            labelText.style.fill = isTaught ? "var(--text-secondary)" : "rgba(255,255,255,0.2)";
        }
        
        // Assemble Node Group
        group.appendChild(circle);
        group.appendChild(tagText);
        group.appendChild(labelText);
        
        // Score small pill badge overlay (only if taught)
        if (isTaught) {
            const badgeGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
            badgeGroup.style.pointerEvents = "none";
            
            const badgeBg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            badgeBg.setAttribute("x", node.x + 10);
            badgeBg.setAttribute("y", node.y - 30);
            badgeBg.setAttribute("width", 26);
            badgeBg.setAttribute("height", 14);
            badgeBg.setAttribute("class", "node-score-bg");
            badgeBg.setAttribute("stroke", isUnlocked ? masteryInfo.color : "var(--text-muted)");
            
            const badgeText = document.createElementNS("http://www.w3.org/2000/svg", "text");
            badgeText.setAttribute("x", node.x + 23);
            badgeText.setAttribute("y", node.y - 20);
            badgeText.setAttribute("class", "node-score-text");
            badgeText.setAttribute("fill", isUnlocked ? masteryInfo.color : "var(--text-muted)");
            badgeText.textContent = `${Math.round(score)}%`;
            
            badgeGroup.appendChild(badgeBg);
            badgeGroup.appendChild(badgeText);
            group.appendChild(badgeGroup);
        }
        
        // C. INTERACTIVE EVENTS (MOUSE & TOUCH)
        group.addEventListener("mouseenter", (e) => {
            if (dragNodeId) return; // Suppress tooltips during drag
            let tooltipHtml = `
                <div class="tooltip-title">${node.label}</div>
                <p style="color: var(--text-secondary); margin-bottom: 8px; font-size: 0.75rem;">${node.desc}</p>
                <div class="tooltip-divider" style="height: 1px; background: rgba(255,255,255,0.06); margin-bottom: 6px;"></div>
            `;
            
            if (!isTaught) {
                tooltipHtml += `
                    <div class="tooltip-row">
                        <span class="text-muted"><i class="fa-solid fa-lock"></i> Curriculum Status:</span>
                        <strong style="color: var(--text-muted);">Planned (Not Yet Taught)</strong>
                    </div>
                `;
            } else if (isStudentView && studentObj) {
                const preCheck = getPrereqStatus(studentObj, nodeId);
                const scoreClass = getMasteryClass(score);
                const statusStr = score >= 80 ? "Proficient" : (score >= 60 ? "Developing" : "Needs Intervention");
                
                tooltipHtml += `
                    <div class="tooltip-row">
                        <span>Student Mastery:</span>
                        <strong style="color: ${scoreClass.color};">${score}% (${statusStr})</strong>
                    </div>
                `;
                
                if (node.prereqs.length > 0) {
                    const statusText = preCheck.isUnlocked 
                        ? `<span style="color: var(--green-base);"><i class="fa-solid fa-lock-open"></i> OK</span>`
                        : `<span style="color: var(--red-base);"><i class="fa-solid fa-lock"></i> Blocked (${preCheck.brokenPrereqs.join(', ')})</span>`;
                    tooltipHtml += `
                        <div class="tooltip-row">
                            <span>Prerequisites:</span>
                            <strong>${statusText}</strong>
                        </div>
                    `;
                }
            } else {
                // Cohort Overview averages
                const averages = getClassAverages();
                const avgScore = averages[nodeId];
                const scoreClass = getMasteryClass(avgScore);
                
                const belowCount = STUDENTS.filter(s => s.grades[nodeId] < 60).length;
                
                tooltipHtml += `
                    <div class="tooltip-row">
                        <span>Class Average:</span>
                        <strong style="color: ${scoreClass.color};">${avgScore}%</strong>
                    </div>
                    <div class="tooltip-row">
                        <span>Students At Risk:</span>
                        <strong style="${belowCount > 0 ? 'color: var(--red-base);' : 'color: var(--text-secondary);'}">${belowCount} / ${STUDENTS.length}</strong>
                    </div>
                `;
            }
            
            showTooltip(e, tooltipHtml);
        });
        
        group.addEventListener("mousemove", moveTooltip);
        
        group.addEventListener("mouseleave", () => {
            hideTooltip();
        });
        
        // Dragging a specific Node
        let startNodeX = 0;
        let startNodeY = 0;
        let dragStartX = 0;
        let dragStartY = 0;
        
        group.addEventListener("mousedown", (e) => {
            e.stopPropagation(); // Prevent panning background
            
            hideTooltip();
            dragNodeId = nodeId;
            startNodeX = node.x;
            startNodeY = node.y;
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            hasDragged = false;
            circle.style.cursor = "grabbing";
            
            const onMouseMove = (moveEv) => {
                if (dragNodeId !== nodeId) return;
                
                // Adjust translation by active scale zoom multiplier
                const dx = (moveEv.clientX - dragStartX) / state.scale;
                const dy = (moveEv.clientY - dragStartY) / state.scale;
                
                if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
                    hasDragged = true;
                }
                
                node.x = startNodeX + dx;
                node.y = startNodeY + dy;
                
                // Live rebuild to instantly slide connecting vectors
                drawKnowledgeGraph(svgId, dataset, isStudentView, studentObj);
            };
            
            const onMouseUp = () => {
                dragNodeId = null;
                circle.style.cursor = "grab";
                window.removeEventListener("mousemove", onMouseMove);
                window.removeEventListener("mouseup", onMouseUp);
            };
            
            window.addEventListener("mousemove", onMouseMove);
            window.addEventListener("mouseup", onMouseUp);
        });
        
        // Node selection on click (only if it wasn't dragged)
        group.addEventListener("click", (e) => {
            if (hasDragged) {
                e.stopPropagation();
                return;
            }
            if (isStudentView && studentObj) {
                openTopicModal(nodeId, studentObj);
            } else {
                openTopicModal(nodeId);
            }
        });
        
        viewport.appendChild(group);
    });
    
    svg.appendChild(viewport);
    
    // D. CANVAS PAN & ZOOM EVENT HANDLERS (Registered ONLY ONCE per SVG container to prevent duplicate listener accumulation)
    if (!svg.dataset.interactivityInitialized) {
        svg.dataset.interactivityInitialized = "true";
        
        let startPanX = 0;
        let startPanY = 0;
        
        svg.addEventListener("mousedown", (e) => {
            if (e.target.closest(".graph-node")) return;
            isPanning = true;
            hasDragged = false;
            const state = GRAPH_STATES[svgId];
            startPanX = e.clientX - state.panX;
            startPanY = e.clientY - state.panY;
            svg.style.cursor = "grabbing";
        });
        
        svg.addEventListener("mousemove", (e) => {
            if (!isPanning) return;
            const state = GRAPH_STATES[svgId];
            state.panX = e.clientX - startPanX;
            state.panY = e.clientY - startPanY;
            
            const viewport = document.getElementById(`${svgId}-viewport`);
            if (viewport) {
                viewport.setAttribute("transform", `translate(${state.panX}, ${state.panY}) scale(${state.scale})`);
            }
            hasDragged = true;
        });
        
        const stopPanning = () => {
            isPanning = false;
            svg.style.cursor = "";
        };
        
        window.addEventListener("mouseup", stopPanning);
        svg.addEventListener("mouseleave", stopPanning);
        
        // Zoom with scrollwheel centered on the cursor
        svg.addEventListener("wheel", (e) => {
            e.preventDefault();
            
            const state = GRAPH_STATES[svgId];
            const viewport = document.getElementById(`${svgId}-viewport`);
            if (!viewport) return;
            
            const zoomIntensity = 0.05;
            const rect = svg.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;
            
            // Convert mouse position to viewport coordinates
            const svgX = (mouseX - state.panX) / state.scale;
            const svgY = (mouseY - state.panY) / state.scale;
            
            const zoomFactor = e.deltaY < 0 ? (1 + zoomIntensity) : (1 - zoomIntensity);
            const nextScale = Math.min(Math.max(state.scale * zoomFactor, 0.4), 3.0);
            
            state.panX = mouseX - svgX * nextScale;
            state.panY = mouseY - svgY * nextScale;
            state.scale = nextScale;
            
            viewport.setAttribute("transform", `translate(${state.panX}, ${state.panY}) scale(${state.scale})`);
        }, { passive: false });
        
        // Double click on background to reset zoom & pan
        svg.addEventListener("dblclick", (e) => {
            if (e.target.closest(".graph-node")) return;
            const state = GRAPH_STATES[svgId];
            const viewport = document.getElementById(`${svgId}-viewport`);
            if (!viewport) return;
            
            state.panX = 0;
            state.panY = 0;
            state.scale = 1;
            viewport.setAttribute("transform", `translate(${state.panX}, ${state.panY}) scale(${state.scale})`);
        });
    }
}

// Handle Topic Node selection (Renders checklist highlighting + details view)
function selectTopicNode(nodeId) {
    selectedNodeId = nodeId;
    
    // Redraw student graph with updated selection classes
    const student = STUDENTS.find(s => s.id === activeStudentId);
    drawKnowledgeGraph("student-graph", student.grades, true, student);
    
    // Highlight list row
    const rows = document.querySelectorAll(".mastery-row");
    rows.forEach(r => r.classList.remove("selected"));
    
    const activeRow = document.getElementById(`mastery-row-${nodeId}`);
    if (activeRow) {
        activeRow.classList.add("selected");
        activeRow.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
}

// Open the Center Modal Popup with detailed stats and assignments list (supports both class average and student views)
function openTopicModal(nodeId, studentObj = null) {
    hideTooltip();
    selectedNodeId = nodeId;
    const classAverages = getClassAverages();
    const topic = TOPICS[nodeId];
    const isTaught = topic.taught !== false;
    const score = studentObj ? studentObj.grades[nodeId] : classAverages[nodeId];
    const avgScore = isTaught ? score : 0;
    
    // 1. Redraw active graph to apply active highlight
    if (studentObj) {
        drawKnowledgeGraph("student-graph", studentObj.grades, true, studentObj);
    } else {
        drawKnowledgeGraph("class-graph", classAverages, false);
    }
    
    // 2. Open Modal Backdrop
    const backdrop = document.getElementById("topic-modal-backdrop");
    backdrop.classList.remove("hidden");
    
    // 3. Fill out basic topic info
    document.getElementById("modal-topic-tag").textContent = topic.tag;
    document.getElementById("modal-topic-title").textContent = studentObj ? `${studentObj.name}: ${topic.label}` : topic.label;
    document.getElementById("modal-topic-desc").textContent = topic.desc;
    
    // 3.5 Render dynamic Taught Status Toggle button
    const toggleWrapper = document.getElementById("modal-toggle-taught-wrapper");
    toggleWrapper.innerHTML = `
        <button class="btn ${isTaught ? 'btn-outline' : 'btn-glow'}" id="btn-toggle-taught" style="width:100%; padding:8px; font-size:0.82rem; display:flex; justify-content:center; align-items:center; gap:8px;">
            ${isTaught ? '<i class="fa-solid fa-eye-slash"></i> Mark as Untaught' : '<i class="fa-solid fa-graduation-cap"></i> Mark as Taught'}
        </button>
    `;
    
    document.getElementById("btn-toggle-taught").addEventListener("click", (e) => {
        if (e) e.preventDefault();
        const currentTaught = topic.taught !== false;
        topic.taught = !currentTaught;
        
        // Refresh calculations and redrawing
        STUDENTS.forEach(recalculateStudentGrades);
        
        // Update pacing values dynamically
        updatePacingUI();
        
        // Refresh modal view itself
        openTopicModal(nodeId, studentObj);
        
        // Refresh other views
        if (activeView === "dashboard-view") {
            initDashboardView();
        } else if (activeView === "student-view") {
            const activeStudent = STUDENTS.find(s => s.id === activeStudentId);
            loadStudentGraphAndDetails(activeStudent);
        } else if (activeView === "reports-view") {
            initReportsView();
        }
    });
    
    // 4. Score metrics
    const masteryInfo = isTaught ? getMasteryClass(avgScore) : { name: "planned", glow: "glow-planned", color: "#475569", badge: "bg-planned-badge" };
    const tagBadge = document.getElementById("modal-topic-tag");
    
    if (isTaught) {
        tagBadge.className = `mastery-score-badge ${masteryInfo.badge}`;
        tagBadge.style.background = "";
        tagBadge.style.borderColor = "";
        tagBadge.style.color = "";
        
        document.getElementById("modal-topic-avg").textContent = `${avgScore}%`;
        document.getElementById("modal-topic-avg-bar").className = "progress-bar-fill";
        document.getElementById("modal-topic-avg-bar").style.background = masteryInfo.color;
        document.getElementById("modal-topic-avg-bar").style.width = `${avgScore}%`;
        
        // Progress title label (Class average vs Student mastery)
        document.getElementById("modal-progress-title").textContent = studentObj ? "Student Mastery" : "Class Average Mastery";
        
        if (studentObj) {
            const preCheck = getPrereqStatus(studentObj, nodeId);
            document.getElementById("modal-topic-passing-count").textContent = preCheck.isUnlocked ? "Prerequisites: Unlocked" : "Prerequisites: Blocked";
            
            let statusStr = "";
            let statusColorClass = "";
            if (avgScore >= 80) { statusStr = "PROFICIENT"; statusColorClass = "text-green"; }
            else if (avgScore >= 60) { statusStr = "DEVELOPING"; statusColorClass = "text-yellow"; }
            else { statusStr = "NEEDS INTERVENTION"; statusColorClass = "text-red"; }
            
            const statusEl = document.getElementById("modal-topic-status");
            statusEl.textContent = statusStr;
            statusEl.className = statusColorClass;
        } else {
            const passingCount = STUDENTS.filter(s => s.grades[nodeId] >= 60).length;
            document.getElementById("modal-topic-passing-count").textContent = `${passingCount} / ${STUDENTS.length} Passing`;
            
            let statusStr = "";
            let statusColorClass = "";
            if (avgScore >= 80) { statusStr = "OPTIMAL"; statusColorClass = "text-green"; }
            else if (avgScore >= 60) { statusStr = "WARNING"; statusColorClass = "text-yellow"; }
            else { statusStr = "CRITICAL GAP"; statusColorClass = "text-red"; }
            
            const statusEl = document.getElementById("modal-topic-status");
            statusEl.textContent = statusStr;
            statusEl.className = statusColorClass;
        }
    } else {
        tagBadge.className = `mastery-score-badge`;
        tagBadge.style.background = "rgba(255,255,255,0.05)";
        tagBadge.style.borderColor = "rgba(255,255,255,0.1)";
        tagBadge.style.color = "var(--text-muted)";
        
        document.getElementById("modal-topic-avg").textContent = "—";
        document.getElementById("modal-topic-avg-bar").className = "progress-bar-fill";
        document.getElementById("modal-topic-avg-bar").style.background = "rgba(255,255,255,0.05)";
        document.getElementById("modal-topic-avg-bar").style.width = `0%`;
        
        document.getElementById("modal-topic-passing-count").textContent = "—";
        
        const statusEl = document.getElementById("modal-topic-status");
        statusEl.textContent = "PLANNED";
        statusEl.className = "text-muted";
    }
    
    // 5. Connectives
    const prereqLabels = topic.prereqs.length > 0 
        ? topic.prereqs.map(pId => {
            const taughtStr = TOPICS[pId].taught !== false 
                ? (studentObj ? studentObj.grades[pId] + '%' : Math.round(classAverages[pId]) + '%') 
                : 'Planned';
            return `${TOPICS[pId].label} (${taughtStr})`;
        }).join(", ") 
        : "None";
    document.getElementById("modal-topic-prereqs").textContent = prereqLabels;
    
    const downstream = [];
    Object.keys(TOPICS).forEach(tId => {
        if (TOPICS[tId].prereqs.includes(nodeId)) {
            const taughtStr = TOPICS[tId].taught !== false 
                ? (studentObj ? studentObj.grades[tId] + '%' : Math.round(classAverages[tId]) + '%') 
                : 'Planned';
            downstream.push(`${TOPICS[tId].label} (${taughtStr})`);
        }
    });
    const downstreamLabels = downstream.length > 0 ? downstream.join(", ") : "None";
    document.getElementById("modal-topic-downstream").textContent = downstreamLabels;
    
    // 6. Struggling Students List vs Actionable Next Steps
    const strugglingHeader = document.getElementById("modal-struggling-header");
    const strugglingDesc = document.getElementById("modal-struggling-desc");
    const strugglingList = document.getElementById("modal-topic-struggling-list");
    strugglingList.innerHTML = "";
    
    if (studentObj) {
        // Individual Student View: Actionable Next Steps
        strugglingHeader.innerHTML = `<i class="fa-solid fa-graduation-cap text-glow-blue"></i> Actionable Next Steps`;
        strugglingDesc.textContent = "Personalized learning roadmap recommendations.";
        
        if (!isTaught) {
            strugglingList.innerHTML = `
                <div class="gap-card" style="border-color: rgba(255, 255, 255, 0.05); background: rgba(255, 255, 255, 0.01); text-align: center; padding: 14px;">
                    <i class="fa-solid fa-circle-info text-muted" style="font-size: 1.3rem; margin-bottom: 6px;"></i>
                    <div class="gap-card-title text-muted" style="font-size: 0.85rem;">Not Yet Taught</div>
                    <p class="gap-desc" style="margin-top: 2px; font-size: 0.75rem;">Planning details will display once this lesson is active.</p>
                </div>
            `;
        } else {
            const preCheck = getPrereqStatus(studentObj, nodeId);
            if (!preCheck.isUnlocked) {
                const brokenNames = preCheck.brokenPrereqs.map(pId => TOPICS[pId].label).join(", ");
                strugglingList.innerHTML = `
                    <div class="gap-card" style="border-color: rgba(239, 68, 68, 0.2); background: rgba(239, 68, 68, 0.02); padding: 14px;">
                        <i class="fa-solid fa-lock text-red" style="font-size: 1.3rem; margin-bottom: 6px;"></i>
                        <div class="gap-card-title text-red" style="font-size: 0.85rem;">Learning Blocked</div>
                        <p class="gap-desc" style="margin-top: 4px; font-size: 0.75rem; line-height: 1.4;">
                            ${studentObj.name} is blocked on this topic because they have not mastered the prerequisites: <strong>${brokenNames}</strong>.
                        </p>
                        <button class="btn btn-glow" id="modal-btn-plan-struggle" style="width: 100%; margin-top: 10px; padding: 6px; font-size: 0.78rem; justify-content: center; gap: 6px; display:flex; align-items:center;">
                            <i class="fa-solid fa-compass"></i> Generate Prereq Remediation Plan
                        </button>
                        <button class="btn btn-outline" id="modal-btn-print-handout" style="width: 100%; margin-top: 6px; padding: 6px; font-size: 0.78rem; justify-content: center; gap: 6px; display:flex; align-items:center; border-color:rgba(255,255,255,0.08); color:#fff; cursor:pointer;">
                            <i class="fa-solid fa-print"></i> Generate Printable Handout
                        </button>
                    </div>
                `;
            } else if (avgScore < 60) {
                strugglingList.innerHTML = `
                    <div class="gap-card" style="border-color: rgba(245, 158, 11, 0.2); background: rgba(245, 158, 11, 0.02); padding: 14px;">
                        <i class="fa-solid fa-circle-exclamation text-yellow" style="font-size: 1.3rem; margin-bottom: 6px;"></i>
                        <div class="gap-card-title text-yellow" style="font-size: 0.85rem;">Remediation Required</div>
                        <p class="gap-desc" style="margin-top: 4px; font-size: 0.75rem; line-height: 1.4;">
                            ${studentObj.name} is struggling with this topic (${avgScore}%). Prerequisites are unlocked, so direct concept reinforcement is recommended.
                        </p>
                        <button class="btn btn-glow" id="modal-btn-plan-struggle" style="width: 100%; margin-top: 10px; padding: 6px; font-size: 0.78rem; justify-content: center; gap: 6px; display:flex; align-items:center;">
                            <i class="fa-solid fa-brain"></i> Generate Target Concept Guide
                        </button>
                        <button class="btn btn-outline" id="modal-btn-print-handout" style="width: 100%; margin-top: 6px; padding: 6px; font-size: 0.78rem; justify-content: center; gap: 6px; display:flex; align-items:center; border-color:rgba(255,255,255,0.08); color:#fff; cursor:pointer;">
                            <i class="fa-solid fa-print"></i> Generate Printable Handout
                        </button>
                    </div>
                `;
            } else {
                strugglingList.innerHTML = `
                    <div class="gap-card" style="border-color: rgba(16, 185, 129, 0.2); background: rgba(16, 185, 129, 0.02); text-align: center; padding: 14px;">
                        <i class="fa-solid fa-circle-check text-green" style="font-size: 1.3rem; margin-bottom: 6px;"></i>
                        <div class="gap-card-title text-green" style="font-size: 0.85rem;">Mastery Demonstrated</div>
                        <p class="gap-desc" style="margin-top: 4px; font-size: 0.75rem; line-height: 1.4;">
                            ${studentObj.name} has demonstrated proficiency in this topic. No study plans are currently required.
                        </p>
                        <button class="btn btn-outline" id="modal-btn-print-handout" style="width: 100%; margin-top: 10px; padding: 6px; font-size: 0.78rem; justify-content: center; gap: 6px; display:flex; align-items:center; border-color:rgba(255,255,255,0.08); color:#fff; cursor:pointer;">
                            <i class="fa-solid fa-print"></i> Generate Review Handout
                        </button>
                    </div>
                `;
            }
            
            const planBtn = document.getElementById("modal-btn-plan-struggle");
            if (planBtn) {
                planBtn.addEventListener("click", () => {
                    closeTopicModal();
                    activeStudentId = studentObj.id;
                    switchView("guide-view");
                    document.getElementById("planner-student-select").value = studentObj.id;
                    document.getElementById("planner-topic-select").value = nodeId;
                    triggerPlanGeneration(studentObj.id, nodeId);
                });
            }
            
            const printBtn = document.getElementById("modal-btn-print-handout");
            if (printBtn) {
                printBtn.addEventListener("click", () => {
                    closeTopicModal();
                    openRemediationHandout(studentObj.id, nodeId);
                });
            }
        }
    } else {
        // Class-Wide Overview: Struggling Students List
        strugglingHeader.innerHTML = `<i class="fa-solid fa-circle-exclamation text-red"></i> Struggling Students (&lt;60%)`;
        strugglingDesc.textContent = "Click a student to view their graph details.";
        
        if (!isTaught) {
            strugglingList.innerHTML = `
                <div class="gap-card" style="border-color: rgba(255, 255, 255, 0.05); background: rgba(255, 255, 255, 0.01); text-align: center; padding: 14px;">
                    <i class="fa-solid fa-circle-info text-muted" style="font-size: 1.3rem; margin-bottom: 6px;"></i>
                    <div class="gap-card-title text-muted" style="font-size: 0.85rem;">Not Yet Taught</div>
                    <p class="gap-desc" style="margin-top: 2px; font-size: 0.75rem;">Remediation monitoring begins once this lesson is active.</p>
                </div>
            `;
        } else {
            const strugglingStudents = STUDENTS.filter(s => s.grades[nodeId] < 60);
            
            if (strugglingStudents.length === 0) {
                strugglingList.innerHTML = `
                    <div class="gap-card" style="border-color: rgba(16, 185, 129, 0.2); background: rgba(16, 185, 129, 0.02); text-align: center; padding: 14px;">
                        <i class="fa-solid fa-circle-check text-green" style="font-size: 1.3rem; margin-bottom: 6px;"></i>
                        <div class="gap-card-title text-green" style="font-size: 0.85rem;">All Students Proficient</div>
                        <p class="gap-desc" style="margin-top: 2px; font-size: 0.75rem;">Every student scored above the 60% passing threshold.</p>
                    </div>
                `;
            } else {
                strugglingStudents.forEach(student => {
                    const card = document.createElement("div");
                    card.className = "alert-card clickable-student";
                    card.style.cursor = "pointer";
                    card.innerHTML = `
                        <div class="alert-student-profile">
                            <div class="alert-student-avatar">${student.avatar}</div>
                            <div>
                                <div class="alert-student-name" style="font-size:0.85rem;">${student.name}</div>
                                <div class="alert-student-blocker" style="font-size:0.72rem;">Mastery Score: <strong class="text-red">${student.grades[nodeId]}%</strong></div>
                            </div>
                        </div>
                        <i class="fa-solid fa-chevron-right text-muted" style="font-size:0.75rem;"></i>
                    `;
                    
                    card.onclick = () => {
                        closeTopicModal();
                        navigateToStudentProfile(student.id);
                        selectTopicNode(nodeId);
                    };
                    
                    strugglingList.appendChild(card);
                });
            }
        }
    }
    
    // 7. Load Assignments related to this topic
    const assignmentsList = document.getElementById("modal-topic-assignments");
    assignmentsList.innerHTML = "";
    
    const topicAssignments = Object.values(ASSIGNMENTS).filter(a => a.topicId === nodeId);
    
    if (topicAssignments.length === 0) {
        assignmentsList.innerHTML = `<p class="text-muted" style="font-size:0.85rem; font-style:italic;">No assignments linked to this topic.</p>`;
    } else {
        topicAssignments.forEach(a => {
            // Compute assignment cohort average
            let total = 0;
            STUDENTS.forEach(s => { total += s.assignmentGrades[a.id] || 0; });
            const assignmentAvg = Math.round((total / STUDENTS.length) * 10) / 10;
            const avgClass = isTaught ? getMasteryClass(assignmentAvg) : { color: "var(--text-muted)" };
            
            const card = document.createElement("div");
            card.style.background = "rgba(255,255,255,0.015)";
            card.style.border = "1px solid rgba(255,255,255,0.03)";
            card.style.borderRadius = "var(--radius-md)";
            card.style.padding = "12px 14px";
            card.style.marginBottom = "10px";
            
            if (studentObj) {
                // Individual Student Mode: Show only this student's grade & status
                const grade = studentObj.assignmentGrades[a.id] || 0;
                const scoreClass = getMasteryClass(grade);
                
                let statusText = "Submitted";
                let statusClass = "status-submitted";
                if (grade < 40 && studentObj.id === "chloe") {
                    statusText = "Missing"; statusClass = "status-missing";
                } else if (grade >= 60 && grade < 75 && studentObj.id === "marcus") {
                    statusText = "Submitted Late"; statusClass = "status-late";
                }
                
                card.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 6px;">
                        <span style="color:${isTaught ? '#fff' : 'var(--text-muted)'}; font-family:var(--font-display); font-size:0.85rem; font-weight:600;">${a.title}</span>
                        <span class="mastery-score-badge bg-green-badge" style="font-size:0.68rem; padding:1px 6px; ${!isTaught ? 'background:rgba(255,255,255,0.03); border-color:rgba(255,255,255,0.05); color:var(--text-muted);' : ''}">${a.type} (${a.weight*100}%)</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; font-size: 0.75rem; margin-bottom: 8px;">
                        <span class="text-secondary">Class Average: <strong style="color:${avgClass.color};">${isTaught ? assignmentAvg + '%' : '—'}</strong></span>
                        <span class="text-secondary">Status: <span class="submission-status-badge ${isTaught ? statusClass : ''}" style="${!isTaught ? 'background:rgba(255,255,255,0.03); color:var(--text-muted); font-size:0.68rem; border:none;' : 'font-size:0.68rem;'}">${isTaught ? statusText : 'Planned'}</span></span>
                    </div>
                    <div style="background:rgba(0,0,0,0.15); border:1px solid rgba(255,255,255,0.03); padding:8px 12px; border-radius:var(--radius-sm); display:flex; justify-content:space-between; align-items:center;">
                        <span class="text-secondary" style="font-size:0.75rem;">${studentObj.name}'s Grade:</span>
                        <strong style="color:${isTaught ? scoreClass.color : 'var(--text-muted)'}; font-size:0.9rem;">${isTaught ? grade + '%' : '—'}</strong>
                    </div>
                `;
            } else {
                // Class-Wide Mode: Show full cohort avatars matrix grid
                const studentGradesHtml = STUDENTS.map(s => {
                    const grade = s.assignmentGrades[a.id] || 0;
                    const scoreClass = getMasteryClass(grade);
                    return `
                        <div class="modal-assignment-student-cell" data-student-id="${s.id}" style="text-align:center; font-size:0.7rem; background:rgba(0,0,0,0.15); border:1px solid rgba(255,255,255,0.03); padding: 4px; border-radius:var(--radius-sm); cursor:pointer;">
                            <div style="font-weight:600; color:var(--text-muted);">${s.avatar}</div>
                            <div style="color:${isTaught ? scoreClass.color : 'var(--text-muted)'}; font-weight:700; margin-top:2px;">${isTaught ? grade + '%' : '—'}</div>
                        </div>
                    `;
                }).join("");
                
                card.innerHTML = `
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 6px;">
                        <span style="color:${isTaught ? '#fff' : 'var(--text-muted)'}; font-family:var(--font-display); font-size:0.85rem; font-weight:600;">${a.title}</span>
                        <span class="mastery-score-badge bg-green-badge" style="font-size:0.68rem; padding:1px 6px; ${!isTaught ? 'background:rgba(255,255,255,0.03); border-color:rgba(255,255,255,0.05); color:var(--text-muted);' : ''}">${a.type} (${a.weight*100}%)</span>
                    </div>
                    <div style="display:flex; justify-content:space-between; font-size: 0.75rem; margin-bottom: 8px;">
                        <span class="text-secondary">Class Average: <strong style="color:${avgClass.color};">${isTaught ? assignmentAvg + '%' : '—'}</strong></span>
                        <span class="text-secondary">Submissions: <strong class="${isTaught ? 'text-green' : 'text-muted'}">${isTaught ? '5 / 5' : '0 / 5'}</strong></span>
                    </div>
                    <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; margin-top: 6px; border-top: 1px solid rgba(255,255,255,0.03); padding-top: 6px;">
                        ${studentGradesHtml}
                    </div>
                `;
                
                card.querySelectorAll(".modal-assignment-student-cell").forEach(cell => {
                    cell.addEventListener("click", () => {
                        const sId = cell.getAttribute("data-student-id");
                        closeTopicModal();
                        navigateToStudentProfile(sId);
                    });
                });
            }
            assignmentsList.appendChild(card);
        });
    }
}

// Close the Center Modal Popup
function closeTopicModal() {
    hideTooltip();
    selectedNodeId = null;
    const classAverages = getClassAverages();
    
    // 1. Redraw graph to clear active highlights
    if (activeView === "student-view") {
        const student = STUDENTS.find(s => s.id === activeStudentId);
        if (student) {
            drawKnowledgeGraph("student-graph", student.grades, true, student);
        }
    } else {
        drawKnowledgeGraph("class-graph", classAverages, false);
    }
    
    // 2. Hide Backdrop
    document.getElementById("topic-modal-backdrop").classList.add("hidden");
}

// Open Pre-Class Briefing Center Modal
function openPreClassModal() {
    hideTooltip();
    
    // 1. Open Modal Backdrop
    const backdrop = document.getElementById("preclass-modal-backdrop");
    backdrop.classList.remove("hidden");
    
    // 2. Compute Suggested Curriculum Target (What to teach today)
    const targetDiv = document.getElementById("preclass-lesson-target");
    targetDiv.innerHTML = "";
    
    const topicKeys = Object.keys(TOPICS);
    let targetTopicId = null;
    for (let i = 0; i < topicKeys.length; i++) {
        if (TOPICS[topicKeys[i]].taught === false) {
            targetTopicId = topicKeys[i];
            break;
        }
    }
    
    const classAverages = getClassAverages();
    
    if (!targetTopicId) {
        targetDiv.innerHTML = `
            <div class="gap-card" style="border-color: rgba(16, 185, 129, 0.2); background: rgba(16, 185, 129, 0.02); padding: 14px; border-radius: var(--radius-md);">
                <div style="display:flex; align-items:center; gap:8px;">
                    <i class="fa-solid fa-circle-check text-green" style="font-size: 1.3rem;"></i>
                    <strong class="text-green" style="font-size:0.9rem;">All Curriculum Topics Taught</strong>
                </div>
                <p class="gap-desc" style="margin-top: 6px; font-size: 0.78rem; line-height:1.4; color:var(--text-secondary);">
                    You have covered all 10 topics from Arithmetic to Derivatives. Focus class sessions on final exam preparation, cohort reviews, or advanced study roadmaps in the AI Planner.
                </p>
            </div>
        `;
    } else {
        const topic = TOPICS[targetTopicId];
        const brokenPrereqs = [];
        const prereqList = [];
        
        topic.prereqs.forEach(pId => {
            const avg = classAverages[pId] || 0;
            prereqList.push(`${TOPICS[pId].label} (${avg}%)`);
            if (avg < 60) {
                brokenPrereqs.push(pId);
            }
        });
        
        let prereqsStatusHtml = "";
        if (topic.prereqs.length === 0) {
            prereqsStatusHtml = `
                <div style="margin-top: 8px; font-size: 0.75rem; color: var(--green-base); display:flex; align-items:center; gap:6px;">
                    <i class="fa-solid fa-circle-check"></i> No prerequisites. Ideal entry-level lesson.
                </div>
            `;
        } else if (brokenPrereqs.length > 0) {
            const brokenNames = brokenPrereqs.map(pId => `<strong>${TOPICS[pId].label} (${classAverages[pId]}%)</strong>`).join(", ");
            prereqsStatusHtml = `
                <div style="margin-top: 8px; font-size: 0.75rem; color: var(--red-base); padding: 8px; background: rgba(239, 68, 68, 0.05); border: 1px solid rgba(239, 68, 68, 0.1); border-radius: var(--radius-sm); line-height: 1.4;">
                    <i class="fa-solid fa-triangle-exclamation"></i> <strong>CRITICAL GAPS DETECTED:</strong> Prerequisite averages for ${brokenNames} are below the 60% passing average. We recommend a review of these concepts before teaching this lesson.
                </div>
            `;
        } else {
            prereqsStatusHtml = `
                <div style="margin-top: 8px; font-size: 0.75rem; color: var(--green-base); display:flex; align-items:center; gap:6px; line-height: 1.4;">
                    <i class="fa-solid fa-circle-check"></i> Foundations are strong (Prereqs: ${prereqList.join(", ")}). You are ready to introduce this topic today!
                </div>
            `;
        }
        
        targetDiv.innerHTML = `
            <div class="gap-card" style="border-color: var(--accent-color); background: rgba(139, 92, 246, 0.02); padding: 14px; border-radius: var(--radius-md);">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 6px;">
                    <span style="color:#fff; font-family:var(--font-display); font-size:0.95rem; font-weight:600;">${topic.label} (${topic.tag})</span>
                    <span class="mastery-score-badge bg-planned-badge" style="font-size:0.68rem; padding:1px 8px; background:rgba(255,255,255,0.05); color:var(--text-muted); border:1px solid rgba(255,255,255,0.08);">Next Planned</span>
                </div>
                <p class="gap-desc" style="font-size: 0.78rem; line-height: 1.4; color: var(--text-secondary); margin-bottom: 8px;">
                    ${topic.desc}
                </p>
                <div style="border-top: 1px solid rgba(255,255,255,0.04); padding-top: 8px;">
                    ${prereqsStatusHtml}
                </div>
            </div>
        `;
    }
    
    // 3. Compute Student Watchlist & Reminders (Who is struggling on taught topics)
    const watchlistDiv = document.getElementById("preclass-watchlist");
    watchlistDiv.innerHTML = "";
    
    // Helper to find earliest struggling topic for a student
    function getStudentEarliestStruggle(student) {
        const topicIds = Object.keys(TOPICS);
        for (let i = 0; i < topicIds.length; i++) {
            const id = topicIds[i];
            const topic = TOPICS[id];
            if (topic.taught !== false) {
                const score = student.grades[id];
                if (score < 60) {
                    return { id, score, index: i };
                }
            }
        }
        return null;
    }
    
    // Collect struggling students
    const strugglingStudentsList = STUDENTS.map(student => {
        const struggle = getStudentEarliestStruggle(student);
        return { student, struggle };
    }).filter(item => item.struggle !== null);
    
    // Sort struggling students: prioritize those struggling on earlier topics (lower index)
    strugglingStudentsList.sort((a, b) => a.struggle.index - b.struggle.index);
    
    if (strugglingStudentsList.length === 0) {
        watchlistDiv.innerHTML = `
            <div class="gap-card" style="border-color: rgba(16, 185, 129, 0.2); background: rgba(16, 185, 129, 0.02); text-align: center; padding: 14px; border-radius: var(--radius-md);">
                <i class="fa-solid fa-circle-check text-green" style="font-size: 1.3rem; margin-bottom: 6px;"></i>
                <div class="gap-card-title text-green" style="font-size: 0.85rem;">All Students Proficient</div>
                <p class="gap-desc" style="margin-top: 2px; font-size: 0.75rem; color:var(--text-secondary);">No student has any active learning deficits on covered materials.</p>
            </div>
        `;
    } else {
        strugglingStudentsList.slice(0, 3).forEach(({ student, struggle }) => {
            const topic = TOPICS[struggle.id];
            
            const card = document.createElement("div");
            card.className = "alert-card clickable-student";
            card.style.cursor = "pointer";
            card.style.background = "rgba(255,255,255,0.01)";
            card.style.border = "1px solid rgba(255,255,255,0.03)";
            card.style.padding = "10px 12px";
            card.style.marginBottom = "8px";
            card.style.borderRadius = "var(--radius-md)";
            
            card.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center; width:100%;">
                    <div class="alert-student-profile">
                        <div class="alert-student-avatar" style="width:32px; height:32px; font-size:0.75rem;">${student.avatar}</div>
                        <div>
                            <div class="alert-student-name" style="font-size:0.85rem; font-weight:600;">${student.name}</div>
                            <div style="font-size:0.72rem; color:var(--text-secondary); margin-top:2px;">
                                Stuck on foundational topic: <strong class="text-red">${topic.label} (${struggle.score}%)</strong>
                            </div>
                        </div>
                    </div>
                    <i class="fa-solid fa-chevron-right text-muted" style="font-size:0.75rem;"></i>
                </div>
            `;
            
            card.onclick = () => {
                closePreClassModal();
                navigateToStudentProfile(student.id);
                // Also open the topic detail modal inside student profile
                openTopicModal(struggle.id, student);
            };
            
            watchlistDiv.appendChild(card);
        });
    }
    
    // 4. Logistics Checklist
    const checklistDiv = document.getElementById("preclass-checklist");
    checklistDiv.innerHTML = "";
    
    const logisticsList = [];
    
    // Check missing assignments
    STUDENTS.forEach(student => {
        Object.keys(ASSIGNMENTS).forEach(aId => {
            const assignment = ASSIGNMENTS[aId];
            if (TOPICS[assignment.topicId].taught !== false) {
                const grade = student.assignmentGrades[aId] || 0;
                if (grade < 40 && student.id === "chloe") {
                    logisticsList.push({
                        type: "collect",
                        student: student,
                        text: `Collect missing <strong>${assignment.title}</strong> from <strong>Chloe Chen</strong>`
                    });
                }
            }
        });
    });
    
    // Check late uploads (Marcus)
    STUDENTS.forEach(student => {
        Object.keys(ASSIGNMENTS).forEach(aId => {
            const assignment = ASSIGNMENTS[aId];
            if (TOPICS[assignment.topicId].taught !== false) {
                const grade = student.assignmentGrades[aId] || 0;
                if (grade >= 60 && grade < 75 && student.id === "marcus") {
                    logisticsList.push({
                        type: "late",
                        student: student,
                        text: `Review late submission of <strong>${assignment.title}</strong> from <strong>Marcus Vance</strong>`
                    });
                }
            }
        });
    });
    
    // Fallback default checklists if no logistics
    if (logisticsList.length === 0) {
        logisticsList.push({ type: "standard", text: "Pre-populate Intervention Plans for watchlisted students" });
        logisticsList.push({ type: "standard", text: "Open AI Planner to verify student learning path steps" });
    } else {
        logisticsList.push({ type: "standard", text: "Pre-populate Intervention Plans for watchlisted students" });
    }
    
    logisticsList.forEach((item, index) => {
        const row = document.createElement("div");
        row.style.display = "flex";
        row.style.alignItems = "flex-start";
        row.style.gap = "10px";
        row.style.fontSize = "0.8rem";
        row.style.color = "var(--text-secondary)";
        row.style.marginBottom = "8px";
        row.style.background = "rgba(255,255,255,0.015)";
        row.style.border = "1px solid rgba(255,255,255,0.03)";
        row.style.padding = "10px 12px";
        row.style.borderRadius = "var(--radius-sm)";
        
        row.innerHTML = `
            <input type="checkbox" id="preclass-check-${index}" style="margin-top: 2px; cursor:pointer;">
            <label for="preclass-check-${index}" style="cursor:pointer; flex-grow:1; line-height:1.4;">${item.text}</label>
        `;
        
        // Strikethrough label on checkbox change
        const cb = row.querySelector("input");
        cb.addEventListener("change", function() {
            const label = row.querySelector("label");
            if (this.checked) {
                label.style.textDecoration = "line-through";
                label.style.color = "var(--text-muted)";
            } else {
                label.style.textDecoration = "none";
                label.style.color = "var(--text-secondary)";
            }
        });
        
        checklistDiv.appendChild(row);
    });
}

function closePreClassModal() {
    document.getElementById("preclass-modal-backdrop").classList.add("hidden");
}

// ==========================================================================
// 4. TAB CONTROLLER & SPA SWITCHING

const NAV_TARGETS = {
    "dashboard-view": { title: "Classroom Diagnostics", subtitle: "Overview of student mastery and blockers." },
    "syllabus-view": { title: "Course Syllabus", subtitle: "Curriculum timeline and topic connections." },
    "student-view": { title: "Student Profiles", subtitle: "Inspect individual scores and pipelines." },
    "reports-view": { title: "Academic Reporting", subtitle: "Official academic summary and recommendations." },
    "guide-view": { title: "Intervention Planner", subtitle: "Generate prerequisite study plans." },
    "assignments-view": { title: "Assignments Gradebook", subtitle: "Review cohort submissions and homework grades." },
    "exams-view": { title: "Exams Gradebook", subtitle: "Review cohort exam results and scores." },
    "gradebook-view": { title: "Gradebook Spreadsheet", subtitle: "Spreadsheet of all coursework and exam scores." }
};

function switchView(targetViewId) {
    hideTooltip();
    activeView = targetViewId;
    
    // Update pacing UI dynamically
    updatePacingUI();
    
    // Update active nav buttons
    const navButtons = document.querySelectorAll(".nav-btn");
    navButtons.forEach(btn => {
        if (btn.getAttribute("data-target") === targetViewId) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
    
    // Toggle active view sections
    const sections = document.querySelectorAll(".view-section");
    sections.forEach(sec => {
        if (sec.id === targetViewId) {
            sec.classList.add("active");
        } else {
            sec.classList.remove("active");
        }
    });
    
    // Update Header titles
    const titleEl = document.getElementById("view-title");
    const subEl = document.getElementById("view-subtitle");
    if (titleEl && subEl && NAV_TARGETS[targetViewId]) {
        titleEl.textContent = NAV_TARGETS[targetViewId].title;
        subEl.textContent = NAV_TARGETS[targetViewId].subtitle;
    }
    
    // Trigger specific views initializers
    if (targetViewId === "dashboard-view") {
        selectedNodeId = null; // Clear active node when clicking main tab
        initDashboardView();
    } else if (targetViewId === "syllabus-view") {
        initSyllabusView();
    } else if (targetViewId === "student-view") {
        initStudentView();
    } else if (targetViewId === "reports-view") {
        initReportsView();
    } else if (targetViewId === "guide-view") {
        initGuideView();
    } else if (targetViewId === "assignments-view") {
        initAssignmentsView();
    } else if (targetViewId === "exams-view") {
        initExamsView();
    } else if (targetViewId === "gradebook-view") {
        initGradebookView();
    }
}

// ==========================================================================
// 5. VIEW INITIALIZERS

// 5.0 Syllabus View
function initSyllabusView() {
    updatePacingUI();
    const listContainer = document.getElementById("syllabus-timeline-list");
    listContainer.innerHTML = "";

    const topicKeys = Object.keys(TOPICS);
    
    topicKeys.forEach((topicId, index) => {
        const topic = TOPICS[topicId];
        const isTaught = topic.taught !== false;
        
        const card = document.createElement("button");
        card.className = `syllabus-card ${isTaught ? '' : 'untaught'} ${topicId === activeSyllabusTopicId ? 'active' : ''}`;
        card.id = `syllabus-card-${topicId}`;
        
        card.innerHTML = `
            <div class="syllabus-seq">${index + 1}</div>
            <div class="syllabus-info">
                <span class="syllabus-name">${topic.label}</span>
                <span class="syllabus-badge-status">${isTaught ? 'Taught' : 'Planned'} &bull; ${topic.estimatedWeeks} ${topic.estimatedWeeks === 1 ? 'Wk' : 'Wks'}</span>
            </div>
            <span class="syllabus-tag-badge" style="background: ${isTaught ? 'rgba(16, 185, 129, 0.1)' : 'rgba(255, 255, 255, 0.03)'}; border: 1px solid ${isTaught ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.05)'}; color: ${isTaught ? 'var(--green-base)' : 'var(--text-muted)'};">${topic.tag}</span>
        `;
        
        card.addEventListener("click", () => {
            activeSyllabusTopicId = topicId;
            document.querySelectorAll(".syllabus-card").forEach(c => c.classList.remove("active"));
            card.classList.add("active");
            renderSyllabusDetail(topicId);
        });
        
        listContainer.appendChild(card);
    });
    
    // Set default active syllabus topic if none is active or if active one is invalid
    if (!activeSyllabusTopicId || !TOPICS[activeSyllabusTopicId]) {
        activeSyllabusTopicId = topicKeys[0];
    }
    
    // Highlight active card
    const activeCard = document.getElementById(`syllabus-card-${activeSyllabusTopicId}`);
    if (activeCard) {
        activeCard.classList.add("active");
    }
    
    renderSyllabusDetail(activeSyllabusTopicId);
}

function renderSyllabusDetail(topicId) {
    const topic = TOPICS[topicId];
    const isTaught = topic.taught !== false;
    
    // Hide empty state and show details
    document.getElementById("syllabus-empty-state").classList.add("hidden");
    const detailView = document.getElementById("syllabus-detail-view");
    detailView.classList.remove("hidden");
    
    // Basic Details
    document.getElementById("syllabus-detail-tag").textContent = topic.tag;
    document.getElementById("syllabus-detail-tag").className = `mastery-score-badge ${isTaught ? 'bg-green-badge' : 'bg-planned-badge'}`;
    if (!isTaught) {
        document.getElementById("syllabus-detail-tag").style.background = "rgba(255,255,255,0.05)";
        document.getElementById("syllabus-detail-tag").style.borderColor = "rgba(255,255,255,0.1)";
        document.getElementById("syllabus-detail-tag").style.color = "var(--text-muted)";
    } else {
        document.getElementById("syllabus-detail-tag").style.background = "";
        document.getElementById("syllabus-detail-tag").style.borderColor = "";
        document.getElementById("syllabus-detail-tag").style.color = "";
    }
    
    document.getElementById("syllabus-detail-name").textContent = topic.label;
    
    const statusBadge = document.getElementById("syllabus-detail-status");
    statusBadge.textContent = isTaught ? "Taught" : "Planned";
    statusBadge.className = `submission-status-badge ${isTaught ? 'status-submitted' : 'status-missing'}`;
    if (!isTaught) {
        statusBadge.style.background = "rgba(255,255,255,0.05)";
        statusBadge.style.color = "var(--text-muted)";
        statusBadge.style.border = "1px solid rgba(255,255,255,0.08)";
    } else {
        statusBadge.style.background = "";
        statusBadge.style.color = "";
        statusBadge.style.border = "";
    }
    
    document.getElementById("syllabus-detail-desc").textContent = topic.desc;
    
    // Prerequisites
    const prereqText = topic.prereqs.length > 0 
        ? topic.prereqs.map(pId => `${TOPICS[pId].label} (${TOPICS[pId].tag})`).join(", ")
        : "None";
    document.getElementById("syllabus-detail-prereqs").textContent = prereqText;
    
    // Downstream (Required for)
    const downstream = [];
    Object.keys(TOPICS).forEach(tId => {
        if (TOPICS[tId].prereqs.includes(topicId)) {
            downstream.push(`${TOPICS[tId].label} (${TOPICS[tId].tag})`);
        }
    });
    const downstreamText = downstream.length > 0 ? downstream.join(", ") : "None";
    document.getElementById("syllabus-detail-downstream").textContent = downstreamText;
    
    // Duration
    document.getElementById("syllabus-detail-duration").textContent = `${topic.estimatedWeeks} ${topic.estimatedWeeks === 1 ? 'Week' : 'Weeks'}`;
    
    // Guidance
    document.getElementById("syllabus-detail-guidance").textContent = topic.guidance;
    
    // Linked Assignments
    const assignmentsContainer = document.getElementById("syllabus-detail-assignments");
    assignmentsContainer.innerHTML = "";
    
    const topicAssignments = Object.values(ASSIGNMENTS).filter(a => a.topicId === topicId);
    
    if (topicAssignments.length === 0) {
        assignmentsContainer.innerHTML = `<p class="text-muted" style="font-size: 0.8rem; font-style: italic;">No assignments linked to this topic.</p>`;
    } else {
        topicAssignments.forEach(a => {
            // Calculate Class Average for this assignment
            let total = 0;
            STUDENTS.forEach(s => { total += s.assignmentGrades[a.id] || 0; });
            const assignmentAvg = Math.round((total / STUDENTS.length) * 10) / 10;
            const avgClass = isTaught ? getMasteryClass(assignmentAvg) : { color: "var(--text-muted)" };
            
            const card = document.createElement("div");
            card.style.background = "rgba(255,255,255,0.015)";
            card.style.border = "1px solid rgba(255,255,255,0.03)";
            card.style.borderRadius = "var(--radius-md)";
            card.style.padding = "10px 12px";
            card.style.display = "flex";
            card.style.justifyContent = "space-between";
            card.style.alignItems = "center";
            card.style.fontSize = "0.8rem";
            
            card.innerHTML = `
                <div style="display: flex; flex-direction: column; gap: 2px;">
                    <span style="color: ${isTaught ? '#fff' : 'var(--text-muted)'}; font-weight: 600;">${a.title}</span>
                    <span class="text-secondary" style="font-size: 0.72rem;">${a.type} &bull; Weight: ${a.weight*100}%</span>
                </div>
                <div style="text-align: right;">
                    <span class="text-secondary" style="font-size: 0.72rem;">Class Avg: </span>
                    <strong style="color: ${avgClass.color}; font-size: 0.85rem;">${isTaught ? assignmentAvg + '%' : '—'}</strong>
                </div>
            `;
            assignmentsContainer.appendChild(card);
        });
    }
    
    // Toggle Taught Button
    const toggleBtn = document.getElementById("syllabus-btn-toggle-taught");
    toggleBtn.innerHTML = isTaught 
        ? '<i class="fa-solid fa-eye-slash"></i> Mark as Untaught' 
        : '<i class="fa-solid fa-graduation-cap"></i> Mark as Taught';
    toggleBtn.className = isTaught ? 'btn btn-outline' : 'btn btn-glow';
    toggleBtn.style.color = isTaught ? '#fff' : '';
    toggleBtn.style.borderColor = isTaught ? 'rgba(255,255,255,0.1)' : '';
    
    toggleBtn.onclick = (e) => {
        if (e) e.preventDefault();
        const currentTaught = topic.taught !== false;
        topic.taught = !currentTaught;
        
        // Refresh student averages
        STUDENTS.forEach(recalculateStudentGrades);
        
        // Update pacing engine UI elements
        updatePacingUI();
        
        // Redraw current syllabus view
        initSyllabusView();
    };
    
    // Remediation Handout Print Preview (as generic template)
    const remediationBtn = document.getElementById("syllabus-btn-remediation");
    remediationBtn.onclick = () => {
        openRemediationHandout("template", topicId);
    };
}

// Calculate pacing metrics
function getCurriculumPacing() {
    const TERM_START = new Date("2026-04-24");
    const TERM_END = new Date("2026-08-28"); // 18 weeks duration
    
    // Elapsed time calculation
    const now = new Date();
    let currentDate = now;
    if (now > TERM_END || now < TERM_START) {
        currentDate = new Date("2026-07-17"); // Demo fallback date
    }
    
    const msPerWeek = 1000 * 60 * 60 * 24 * 7;
    const elapsedWeeks = Math.round(((currentDate - TERM_START) / msPerWeek) * 10) / 10;
    
    // Sum estimated weeks for taught topics
    let taughtWeeks = 0;
    let totalWeeks = 0;
    
    Object.keys(TOPICS).forEach(id => {
        const topic = TOPICS[id];
        const weeks = topic.estimatedWeeks || 1;
        totalWeeks += weeks;
        if (topic.taught !== false) {
            taughtWeeks += weeks;
        }
    });
    
    const delta = Math.round((taughtWeeks - elapsedWeeks) * 10) / 10;
    const progressPercent = Math.round((taughtWeeks / totalWeeks) * 100);
    
    let statusText = "On Track";
    let colorClass = "yellow";
    let glowClass = "text-glow-yellow";
    let infoColor = "var(--yellow-base)";
    let description = `You are on track (Week ${elapsedWeeks} of the term). Keep up the steady pace.`;
    
    if (delta > 0.5) {
        statusText = "Ahead of Schedule";
        colorClass = "green";
        glowClass = "text-glow-green";
        infoColor = "var(--green-base)";
        description = `You are ${delta} weeks ahead (Week ${elapsedWeeks} of the term). You have plenty of buffer to slow down or insert student review sessions.`;
    } else if (delta < -0.5) {
        statusText = "Behind Schedule";
        colorClass = "red";
        glowClass = "text-glow-red";
        infoColor = "var(--red-base)";
        description = `You are ${Math.abs(delta)} weeks behind (Week ${elapsedWeeks} of the term). Consider accelerating future topics or adjusting assignment load.`;
    }
    
    return {
        elapsedWeeks,
        taughtWeeks,
        totalWeeks,
        delta,
        progressPercent,
        statusText,
        colorClass,
        glowClass,
        infoColor,
        description
    };
}

function getGlobalClassAverage() {
    const classAverages = getClassAverages();
    let sum = 0;
    let count = 0;
    Object.keys(TOPICS).forEach(topicId => {
        if (TOPICS[topicId].taught !== false) {
            sum += classAverages[topicId];
            count++;
        }
    });
    return count > 0 ? Math.round((sum / count) * 10) / 10 : 0;
}

function updateGlobalHeaderMetrics() {
    // 1. Class Average
    const globalClassAvg = getGlobalClassAverage();
    const avgEl = document.getElementById("global-class-avg");
    if (avgEl) {
        avgEl.textContent = `${globalClassAvg}%`;
        const avgClass = getMasteryClass(globalClassAvg);
        // Replace current glow class
        avgEl.className = `metric-value ${avgClass.glow.replace('glow-', 'text-glow-')}`;
    }
    
    // 2. Struggling Kids count
    let alertCount = 0;
    STUDENTS.forEach(student => {
        const hasBlocker = Object.keys(TOPICS)
            .filter(id => TOPICS[id].taught !== false)
            .some(id => student.grades[id] < 60);
        if (hasBlocker) {
            alertCount++;
        }
    });
    
    const countEl = document.getElementById("global-struggling-count");
    if (countEl) {
        countEl.textContent = `${alertCount} / ${STUDENTS.length}`;
    }
    
    // 3. Alert Level
    const alertEl = document.getElementById("global-alert-level");
    if (alertEl) {
        if (alertCount >= 3) {
            alertEl.textContent = "HIGH";
            alertEl.className = "metric-value text-glow-red";
        } else if (alertCount > 0) {
            alertEl.textContent = "MED";
            alertEl.className = "metric-value text-glow-yellow";
        } else {
            alertEl.textContent = "LOW";
            alertEl.className = "metric-value text-glow-green";
        }
    }
}

function updatePacingUI() {
    // Update central metric cards
    updateGlobalHeaderMetrics();
    
    const pacing = getCurriculumPacing();
    
    // 1. Update Global Header mini card elements
    const headerValue = document.getElementById("global-pacing-status");
    const headerIcon = document.getElementById("global-pacing-icon");
    if (headerValue && headerIcon) {
        const sign = pacing.delta > 0 ? "+" : "";
        headerValue.textContent = pacing.delta === 0 ? "On Track" : `${sign}${pacing.delta} Wks`;
        headerValue.className = `metric-value ${pacing.glowClass}`;
        
        headerIcon.className = `metric-icon ${pacing.colorClass}`;
    }
    
    // 2. Update Syllabus view elements
    const circle = document.getElementById("pacing-gauge-circle");
    const pctText = document.getElementById("pacing-gauge-percentage");
    const pTitle = document.getElementById("pacing-title");
    const pBadge = document.getElementById("pacing-delta-badge");
    const pDesc = document.getElementById("pacing-description");
    
    if (circle && pctText && pTitle && pBadge && pDesc) {
        pctText.textContent = `${pacing.progressPercent}%`;
        
        pTitle.textContent = pacing.statusText;
        
        const sign = pacing.delta > 0 ? "+" : "";
        pBadge.textContent = pacing.delta === 0 ? "On Track" : `${sign}${pacing.delta} Wks`;
        
        let badgeClass = "submission-status-badge";
        if (pacing.colorClass === "green") badgeClass += " status-submitted";
        else if (pacing.colorClass === "yellow") badgeClass += " status-late";
        else badgeClass += " status-missing";
        pBadge.className = badgeClass;
        
        pDesc.textContent = pacing.description;
        
        // Calculate SVG circle stroke-dashoffset:
        // Circle circumference is 2 * Math.PI * r = 2 * 3.14159 * 40 = 251.2
        const strokeDasharray = 251.2;
        const offset = strokeDasharray - (strokeDasharray * pacing.progressPercent) / 100;
        
        circle.setAttribute("stroke-dashoffset", offset);
        circle.setAttribute("stroke", pacing.infoColor);
        circle.style.setProperty("--glow-color", pacing.infoColor);
        circle.style.filter = `drop-shadow(0 0 4px ${pacing.infoColor})`;
    }
}

// 5.1 Dashboard View
function initDashboardView() {
    const classAverages = getClassAverages();
    
    // Draw Class Graph
    drawKnowledgeGraph("class-graph", classAverages, false);
    
    // Reset selection and close modal on refresh
    closeTopicModal();
    
    // Populate Critical Gaps list
    const gapList = document.getElementById("class-gap-list");
    gapList.innerHTML = "";
    
    // Sort topics by lowest class average (only include taught topics)
    const sortedGaps = Object.keys(TOPICS)
        .filter(id => TOPICS[id].taught !== false)
        .map(id => ({ id, avg: classAverages[id] }))
        .sort((a, b) => a.avg - b.avg);
        
    // Take top 3 weakest areas
    sortedGaps.slice(0, 3).forEach(gap => {
        const topic = TOPICS[gap.id];
        const masteryClass = getMasteryClass(gap.avg);
        
        // Find students struggling on this node (score < 60%)
        const strugglingStudents = STUDENTS.filter(s => s.grades[gap.id] < 60)
            .map(s => ({ id: s.id, firstName: s.name.split(" ")[0] }));
            
        const card = document.createElement("div");
        card.className = "gap-card";
        
        let pillListHtml = "";
        if (strugglingStudents.length > 0) {
            pillListHtml = `<div class="gap-pill-list">` + 
                strugglingStudents.map(s => `<span class="blocked-student-pill" data-student-id="${s.id}">${s.firstName}</span>`).join("") + 
                `</div>`;
        } else {
            pillListHtml = `<div style="font-size:0.75rem; color:var(--text-muted);">All students above passing threshold</div>`;
        }
        
        card.innerHTML = `
            <div class="gap-card-header">
                <span class="gap-card-title">${topic.label} (${topic.tag})</span>
                <span class="gap-score" style="color: ${masteryClass.color}">${gap.avg}%</span>
            </div>
            <p class="gap-desc">${topic.desc}</p>
            ${pillListHtml}
        `;
        gapList.appendChild(card);
        
        card.querySelectorAll(".blocked-student-pill").forEach(pill => {
            pill.addEventListener("click", () => {
                const sId = pill.getAttribute("data-student-id");
                navigateToStudentProfile(sId);
            });
        });
    });
    
    // Populate support warnings list
    const alertList = document.getElementById("student-alert-list");
    alertList.innerHTML = "";
    
    // Helper to find earliest struggling topic for a student
    function getStudentEarliestStruggle(student) {
        const topicIds = Object.keys(TOPICS);
        for (let i = 0; i < topicIds.length; i++) {
            const id = topicIds[i];
            const topic = TOPICS[id];
            if (topic.taught !== false) {
                const score = student.grades[id];
                if (score < 60) {
                    return { id, score, index: i };
                }
            }
        }
        return null;
    }
    
    // Collect all students who are currently struggling on any active topic
    const strugglingStudentsList = STUDENTS.map(student => {
        const struggle = getStudentEarliestStruggle(student);
        return { student, struggle };
    }).filter(item => item.struggle !== null);
    
    // Sort struggling students: prioritize those struggling on earlier topics (lower index)
    // If they struggle on the same topic, sort by the lowest score first.
    strugglingStudentsList.sort((a, b) => {
        if (a.struggle.index !== b.struggle.index) {
            return a.struggle.index - b.struggle.index;
        }
        return a.struggle.score - b.struggle.score;
    });
    
    const alertCount = strugglingStudentsList.length;
    
    strugglingStudentsList.forEach(({ student, struggle }) => {
        const topic = TOPICS[struggle.id];
        const card = document.createElement("div");
        card.className = "alert-card";
        card.innerHTML = `
            <div class="alert-student-profile" style="cursor: pointer;">
                <div class="alert-student-avatar">${student.avatar}</div>
                <div>
                    <div class="alert-student-name" style="text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 3px; transition: text-decoration-color 0.2s;">${student.name}</div>
                    <div class="alert-student-blocker">Blocked at: <strong class="text-red">${topic.label} (${struggle.score}%)</strong></div>
                </div>
            </div>
            <button class="alert-btn-action" data-student="${student.id}" data-topic="${struggle.id}">Plan</button>
        `;
        
        card.querySelector(".alert-student-profile").addEventListener("click", () => {
            navigateToStudentProfile(student.id);
        });
        
        // Connect action button to Guide Builder
        card.querySelector(".alert-btn-action").addEventListener("click", function() {
            const sId = this.getAttribute("data-student");
            const tId = this.getAttribute("data-topic");
            
            activeStudentId = sId;
            
            // Switch view first to build DOM
            switchView("guide-view");
            
            // Select values and generate
            document.getElementById("planner-student-select").value = sId;
            document.getElementById("planner-topic-select").value = tId;
            triggerPlanGeneration(sId, tId);
        });
        
        alertList.appendChild(card);
    });
    
    // Update global dashboard header counts
    document.getElementById("global-struggling-count").textContent = `${alertCount} / ${STUDENTS.length}`;
    if (alertCount >= 3) {
        document.getElementById("global-alert-level").textContent = "HIGH";
        document.getElementById("global-alert-level").className = "metric-value text-glow-red";
    } else if (alertCount > 0) {
        document.getElementById("global-alert-level").textContent = "MED";
        document.getElementById("global-alert-level").className = "metric-value text-glow-yellow";
    } else {
        document.getElementById("global-alert-level").textContent = "LOW";
        document.getElementById("global-alert-level").className = "metric-value text-glow-green";
    }
}

// 5.2 Student View
function initStudentView() {
    // Populate Student Roster list on the left
    const roster = document.getElementById("student-roster");
    roster.innerHTML = "";
    
    STUDENTS.forEach(student => {
        // Calculate average grade
        const scores = Object.values(student.grades);
        const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
        const avgClass = getMasteryClass(avg);
        
        // Find blockers
        const blockers = Object.keys(TOPICS).filter(id => student.grades[id] < 60);
        const isBlocked = blockers.length > 0;
        
        const card = document.createElement("button");
        card.className = `roster-card ${student.id === activeStudentId ? 'active' : ''}`;
        card.innerHTML = `
            <div class="roster-avatar">${student.avatar}</div>
            <div class="roster-info">
                <span class="roster-name">${student.name}</span>
                <span class="roster-alert">${isBlocked ? `${blockers.length} gap(s) detected` : 'No blockers'}</span>
            </div>
            <span class="roster-score" style="color: ${avgClass.color}">${avg}%</span>
        `;
        
        card.addEventListener("click", () => {
            activeStudentId = student.id;
            
            // Remove active classes
            document.querySelectorAll(".roster-card").forEach(c => c.classList.remove("active"));
            card.classList.add("active");
            
            loadStudentGraphAndDetails(student);
        });
        
        roster.appendChild(card);
    });
    
    // Load default active student
    const defaultStudent = STUDENTS.find(s => s.id === activeStudentId);
    loadStudentGraphAndDetails(defaultStudent);
    
    // Setup Quick Plan generator button
    document.getElementById("btn-quick-guide-go").onclick = () => {
        // Get currently selected node or default to lowest passing node
        let goalNodeId = selectedNodeId;
        if (!goalNodeId) {
            const studentObj = STUDENTS.find(s => s.id === activeStudentId);
            // Default to lowest score node
            goalNodeId = Object.keys(TOPICS)
                .map(id => ({ id, score: studentObj.grades[id] }))
                .sort((a, b) => a.score - b.score)[0].id;
        }
        
        switchView("guide-view");
        document.getElementById("planner-student-select").value = activeStudentId;
        document.getElementById("planner-topic-select").value = goalNodeId;
        triggerPlanGeneration(activeStudentId, goalNodeId);
    };
}

// Loads a student's SVG and details checklists
function loadStudentGraphAndDetails(student) {
    selectedNodeId = null; // Clear selections
    
    document.getElementById("student-graph-title").textContent = `${student.name}'s Knowledge Graph`;
    document.getElementById("student-details-title").textContent = `${student.name}'s Details`;
    
    // Draw Individual Graph
    drawKnowledgeGraph("student-graph", student.grades, true, student);
    
    // Calculate Completion (Percent of nodes with score >= 60%)
    const passingNodes = Object.keys(TOPICS).filter(id => student.grades[id] >= 60).length;
    const completionPercent = Math.round((passingNodes / Object.keys(TOPICS).length) * 100);
    
    document.getElementById("student-complete-percent").textContent = `${completionPercent}%`;
    document.getElementById("student-complete-bar").style.width = `${completionPercent}%`;
    
    // Populate granular checklist
    const list = document.getElementById("student-topic-mastery-list");
    list.innerHTML = "";
    
    Object.keys(TOPICS).forEach(id => {
        const topic = TOPICS[id];
        const isTaught = topic.taught !== false;
        const score = student.grades[id];
        const masteryInfo = isTaught ? getMasteryClass(score) : { name: "planned", glow: "glow-planned", color: "#475569", badge: "bg-planned-badge" };
        const preCheck = getPrereqStatus(student, id);
        
        const row = document.createElement("div");
        row.className = "mastery-row";
        row.id = `mastery-row-${id}`;
        
        let statusText = "";
        if (!isTaught) {
            statusText = `<span class="text-muted" style="font-size:0.7rem; margin-right: 8px;"><i class="fa-solid fa-calendar"></i> Planned</span>`;
        } else if (!preCheck.isUnlocked) {
            statusText = `<span class="text-red" style="font-size:0.7rem; margin-right: 8px;"><i class="fa-solid fa-lock"></i> Blocked</span>`;
        } else if (score < 60) {
            statusText = `<span class="text-yellow" style="font-size:0.7rem; margin-right: 8px;"><i class="fa-solid fa-circle-exclamation"></i> Action required</span>`;
        }
        
        const badgeHtml = isTaught 
            ? `<span class="mastery-score-badge ${masteryInfo.badge}">${score}%</span>`
            : `<span class="mastery-score-badge" style="background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.05); color:var(--text-muted);">—</span>`;
            
        row.innerHTML = `
            <div class="mastery-topic-info">
                <span class="mastery-bullet ${isTaught ? masteryInfo.badge.replace('-badge', '') : 'planned'}" style="${!isTaught ? 'background: #475569;' : ''}"></span>
                <div>
                    <span class="mastery-topic-title" style="${!isTaught ? 'color: var(--text-muted);' : ''}">${topic.label} (${topic.tag})</span>
                </div>
            </div>
            <div style="display:flex; align-items:center;">
                ${statusText}
                ${badgeHtml}
            </div>
        `;
        
        row.addEventListener("click", () => {
            selectTopicNode(id);
        });
        
        list.appendChild(row);
    });
}

// 5.3 Admin Reports View
function initReportsView() {
    const classAverages = getClassAverages();
    
    // Populate Cohort table in Report
    const tableBody = document.getElementById("report-cohort-table-body");
    tableBody.innerHTML = "";
    
    Object.keys(TOPICS).forEach(id => {
        const topic = TOPICS[id];
        const isTaught = topic.taught !== false;
        const avg = isTaught ? classAverages[id] : 0;
        const status = getMasteryClass(avg);
        
        let statusLabel = "";
        let classLabel = "";
        
        if (!isTaught) {
            statusLabel = "Planned";
            classLabel = "status-tag";
        } else if (avg >= 80) {
            statusLabel = "Optimal";
            classLabel = "status-tag green";
        } else if (avg >= 60) {
            statusLabel = "Progressing";
            classLabel = "status-tag yellow";
        } else {
            statusLabel = "Critical Gap";
            classLabel = "status-tag red";
        }
        
        const scoreLabel = isTaught ? `${avg}%` : "—";
        const customStyle = !isTaught ? 'background: rgba(255,255,255,0.05); color: var(--text-muted); border: 1px solid rgba(255,255,255,0.08);' : '';
        
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${topic.tag}</strong></td>
            <td>${topic.label}</td>
            <td>${topic.prereqs.length > 0 ? topic.prereqs.join(', ') : 'None'}</td>
            <td><span class="report-score-indicator ${isTaught ? status.name : 'planned'}" style="${!isTaught ? 'color: var(--text-muted); background: transparent;' : ''}">${scoreLabel}</span></td>
            <td><span class="${classLabel}" style="${customStyle}">${statusLabel}</span></td>
        `;
        tableBody.appendChild(tr);
    });
    
    // Populate Alert summaries inside Report
    const alertsContainer = document.getElementById("report-student-alerts");
    alertsContainer.innerHTML = "";
    
    let criticalCount = 0;
    STUDENTS.forEach(student => {
        // Collect blocked nodes (where prerequisite fails but student score is low)
        const gaps = [];
        Object.keys(TOPICS).filter(id => TOPICS[id].taught !== false).forEach(id => {
            const preCheck = getPrereqStatus(student, id);
            if (!preCheck.isUnlocked && student.grades[id] < 60) {
                const brokenTitles = preCheck.brokenPrereqs.map(preId => `${TOPICS[preId].label} (${student.grades[preId]}%)`);
                gaps.push(`<strong>${TOPICS[id].label}</strong> (blocked by: ${brokenTitles.join(', ')})`);
            }
        });
        
        if (gaps.length > 0) {
            criticalCount++;
            const item = document.createElement("div");
            item.className = "report-alert-item";
            item.innerHTML = `
                <h5 class="report-student-link" data-student-id="${student.id}" style="cursor:pointer; display:inline-block; text-decoration:underline; text-underline-offset:3px; transition:color 0.2s;">
                    ${student.name} - Prerequisite Deficit Alert
                </h5>
                <p>The student is unable to construct conceptual pipelines for: ${gaps.join("; ")}.</p>
            `;
            alertsContainer.appendChild(item);
            
            item.querySelector(".report-student-link").addEventListener("click", () => {
                navigateToStudentProfile(student.id);
            });
        }
    });
    
    if (criticalCount === 0) {
        alertsContainer.innerHTML = `<p style="color:#64748b; font-style:italic;">No students currently flagged in High-Alert pipeline.</p>`;
    }
}

// 5.4 Intervention Planner View
function initGuideView() {
    const studentSelect = document.getElementById("planner-student-select");
    const topicSelect = document.getElementById("planner-topic-select");
    
    // Populate dropdowns if empty
    if (studentSelect.children.length === 0) {
        STUDENTS.forEach(s => {
            const opt = document.createElement("option");
            opt.value = s.id;
            opt.textContent = s.name;
            studentSelect.appendChild(opt);
        });
    }
    
    topicSelect.innerHTML = "";
    Object.keys(TOPICS).forEach(id => {
        if (TOPICS[id].taught !== false) {
            const opt = document.createElement("option");
            opt.value = id;
            opt.textContent = `${TOPICS[id].label} (${TOPICS[id].tag})`;
            topicSelect.appendChild(opt);
        }
    });
    
    // Default selectors mapping to states
    studentSelect.value = activeStudentId;
    
    // Bind description change on selector change
    topicSelect.onchange = () => {
        const id = topicSelect.value;
        const topic = TOPICS[id];
        document.getElementById("planner-desc-title").textContent = topic.label;
        document.getElementById("planner-desc-text").textContent = topic.desc;
    };
    
    // Trigger descriptive update initially
    topicSelect.onchange();
    
    // Generate action bind
    document.getElementById("btn-generate-plan").onclick = () => {
        const sId = studentSelect.value;
        const tId = topicSelect.value;
        triggerPlanGeneration(sId, tId);
    };
}

// Simulates topological traversal computation and displays results
function triggerPlanGeneration(studentId, targetTopicId) {
    const loader = document.getElementById("plan-loader");
    const emptyState = document.getElementById("plan-empty-state");
    const results = document.getElementById("plan-results");
    const copyBtn = document.getElementById("btn-copy-guide");
    const printHandoutBtn = document.getElementById("btn-print-handout-planner");
    
    // Show Loader
    loader.classList.remove("hidden");
    emptyState.classList.add("hidden");
    results.classList.add("hidden");
    copyBtn.disabled = true;
    if (printHandoutBtn) {
        printHandoutBtn.disabled = true;
    }
    
    const statuses = [
        "Running topological dependency graph traversal...",
        "Resolving prerequisite pathways...",
        "Identifying critical gaps...",
        "Compiling custom instructional guidance..."
    ];
    
    let stateIdx = 0;
    const statusTextEl = loader.querySelector(".loader-status");
    
    const statusInterval = setInterval(() => {
        stateIdx++;
        if (stateIdx < statuses.length) {
            statusTextEl.textContent = statuses[stateIdx];
        }
    }, 300);
    
    // Complete synthesis after 1.2 seconds
    setTimeout(() => {
        clearInterval(statusInterval);
        loader.classList.add("hidden");
        results.classList.remove("hidden");
        copyBtn.disabled = false;
        if (printHandoutBtn) {
            printHandoutBtn.disabled = false;
            printHandoutBtn.onclick = () => {
                openRemediationHandout(studentId, targetTopicId);
            };
        }
        
        buildPlanOutput(studentId, targetTopicId);
    }, 1200);
}

// Builds the topological timeline and step list for the study guide
function buildPlanOutput(studentId, goalId) {
    const student = STUDENTS.find(s => s.id === studentId);
    const goalTopic = TOPICS[goalId];
    
    // Header text
    document.getElementById("plan-hero-title").textContent = `Remediation Plan: ${goalTopic.label} for ${student.name}`;
    
    // 1. DEPTH-FIRST TRAVERSAL TO FIND ALL PREREQ DEPENDENCIES
    const visited = new Set();
    const orderedPrereqs = []; // Topological sequence
    
    function dfs(nodeId) {
        if (visited.has(nodeId)) return;
        visited.add(nodeId);
        
        const node = TOPICS[nodeId];
        node.prereqs.forEach(preId => {
            dfs(preId);
        });
        
        // Add after dependencies visited
        if (nodeId !== goalId) {
            orderedPrereqs.push(nodeId);
        }
    }
    
    dfs(goalId);
    
    // 2. CONSTRUCT TIMELINE ROW
    const timeline = document.getElementById("plan-timeline");
    timeline.innerHTML = "";
    
    const fullSequence = [...orderedPrereqs, goalId];
    let failingCount = 0;
    
    fullSequence.forEach((id, idx) => {
        const node = TOPICS[id];
        const score = student.grades[id];
        const isGoal = id === goalId;
        const isMastered = score >= 60;
        
        if (!isGoal && !isMastered) failingCount++;
        
        // Circle item
        const circle = document.createElement("div");
        circle.className = "timeline-node-circle";
        circle.textContent = node.tag;
        
        if (isGoal) {
            circle.classList.add("goal");
        } else if (isMastered) {
            circle.classList.add("mastered");
        } else {
            circle.classList.add("blocked");
        }
        
        // Label under circle
        const label = document.createElement("span");
        label.className = "node-tooltip-label";
        label.textContent = isGoal ? "Goal" : `${score}%`;
        circle.appendChild(label);
        
        timeline.appendChild(circle);
        
        // Connector Line (except for last element)
        if (idx < fullSequence.length - 1) {
            const line = document.createElement("div");
            line.className = "timeline-node-line";
            
            const nextId = fullSequence[idx + 1];
            const nextMastered = student.grades[nextId] >= 60;
            
            if (isMastered && nextMastered) {
                line.classList.add("mastered");
            } else if (!isMastered) {
                line.classList.add("blocked");
            } else {
                line.classList.add("unlocked");
            }
            
            timeline.appendChild(line);
        }
    });
    
    // Update Subtitle
    document.getElementById("plan-hero-subtitle").textContent = 
        `Traversed ${fullSequence.length - 1} foundational topic nodes. Detected ${failingCount} critical prerequisite blocker(s).`;
        
    // 3. GENERATE REMEDIATION STEPS LIST
    const stepsList = document.getElementById("plan-steps-list");
    stepsList.innerHTML = "";
    
    let stepNum = 1;
    
    // Output steps for unmastered prerequisites in order
    orderedPrereqs.forEach(id => {
        const score = student.grades[id];
        if (score < 60) {
            const topic = TOPICS[id];
            
            const card = document.createElement("div");
            card.className = "step-card blocked";
            card.innerHTML = `
                <div class="step-number">${stepNum++}</div>
                <div class="step-content">
                    <div class="step-title">
                        <span>Remediate Foundational: ${topic.label}</span>
                        <span class="mastery-score-badge bg-red-badge">${score}% (Blocked)</span>
                    </div>
                    <p class="step-desc">${topic.desc}</p>
                    <div class="step-tip-box">
                        <i class="fa-solid fa-lightbulb"></i> <strong>AI Guide Recommendation:</strong> ${topic.guidance}
                    </div>
                </div>
            `;
            stepsList.appendChild(card);
        }
    });
    
    // Output target goal step
    const goalCard = document.createElement("div");
    goalCard.className = "step-card";
    goalCard.innerHTML = `
        <div class="step-number"><i class="fa-solid fa-flag-checkered" style="color:var(--accent-color)"></i></div>
        <div class="step-content">
            <div class="step-title">
                <span>Unlock Advanced Target: ${goalTopic.label}</span>
                <span class="mastery-score-badge bg-green-badge" style="background:rgba(139,92,246,0.12); color:#c084fc; border-color:rgba(139,92,246,0.2);">${student.grades[goalId]}% (Current)</span>
            </div>
            <p class="step-desc">${goalTopic.desc}</p>
            <div class="step-tip-box" style="border-color: var(--accent-color)">
                <i class="fa-solid fa-graduation-cap"></i> <strong>Goal Lesson Focus:</strong> Once all preceding steps are resolved, proceed with these topics: ${goalTopic.guidance}
            </div>
        </div>
    `;
    stepsList.appendChild(goalCard);
    
    // Bind copy button
    document.getElementById("btn-copy-guide").onclick = () => {
        let copyText = `EDUGRAPH INTERVENTION PLAN\n`;
        copyText += `Student: ${student.name}\n`;
        copyText += `Goal Topic: ${goalTopic.label}\n`;
        copyText += `===================================\n\n`;
        
        let subStep = 1;
        orderedPrereqs.forEach(id => {
            const score = student.grades[id];
            if (score < 60) {
                copyText += `Step ${subStep++}: Remediate ${TOPICS[id].label} (Current Score: ${score}%)\n`;
                copyText += `- Focus: ${TOPICS[id].guidance}\n\n`;
            }
        });
        
        copyText += `Final Step: Master ${goalTopic.label}\n`;
        copyText += `- Focus: ${goalTopic.guidance}\n`;
        
        navigator.clipboard.writeText(copyText).then(() => {
            const copyBtn = document.getElementById("btn-copy-guide");
            const originalHtml = copyBtn.innerHTML;
            copyBtn.innerHTML = `<i class="fa-solid fa-check"></i> Copied!`;
            setTimeout(() => {
                copyBtn.innerHTML = originalHtml;
            }, 1500);
        });
    };
}

// 5.5 Assignments View / Roster & grading sheet
let selectedAssignmentId = null;

function initAssignmentsView() {
    // A. Populate Left List: Assignments Directory grouped by Topic
    const roster = document.getElementById("assignments-roster");
    roster.innerHTML = "";
    
    Object.keys(TOPICS).forEach(topicId => {
        const topic = TOPICS[topicId];
        const topicAssignments = Object.values(ASSIGNMENTS).filter(a => a.topicId === topicId);
        
        if (topicAssignments.length === 0) return;
        
        // Add Topic Header
        const header = document.createElement("div");
        header.className = "assignment-topic-header";
        header.textContent = topic.label;
        roster.appendChild(header);
        
        // Add Assignments
        topicAssignments.forEach(a => {
            // Calculate Class Average for this assignment
            let total = 0;
            let count = 0;
            STUDENTS.forEach(s => { 
                const grade = s.assignmentGrades[a.id];
                if (grade !== undefined && grade !== null) {
                    total += grade;
                    count++;
                }
            });
            const avg = count > 0 ? Math.round((total / count) * 10) / 10 : "—";
            const avgClass = avg !== "—" ? getMasteryClass(avg) : { color: "var(--text-muted)" };
            
            const card = document.createElement("div");
            card.className = `assignment-row ${selectedAssignmentId === a.id ? 'active' : ''}`;
            card.id = `assignment-row-${a.id}`;
            card.innerHTML = `
                <div class="assignment-info">
                    <span class="assignment-title">${a.title}</span>
                    <span class="assignment-meta-subtitle">${a.type} &bull; Weight: ${a.weight*100}%</span>
                </div>
                <span class="assignment-avg-score" style="color: ${avgClass.color}">${avg}${avg !== "—" ? '%' : ''}</span>
            `;
            
            card.addEventListener("click", () => {
                selectedAssignmentId = a.id;
                
                // Clear active styles
                document.querySelectorAll(".assignment-row").forEach(r => r.classList.remove("active"));
                card.classList.add("active");
                
                updateGradingSheet(a);
            });
            
            roster.appendChild(card);
        });
    });
    
    // B. Re-render grading sheet of selected assignment if valid, otherwise show empty state
    if (selectedAssignmentId && ASSIGNMENTS[selectedAssignmentId]) {
        updateGradingSheet(ASSIGNMENTS[selectedAssignmentId]);
    } else {
        document.getElementById("grading-empty-state").classList.remove("hidden");
        document.getElementById("grading-results").classList.add("hidden");
        document.getElementById("grading-meta-actions").classList.add("hidden");
    }
}

function updateGradingSheet(assignment) {
    document.getElementById("grading-empty-state").classList.add("hidden");
    document.getElementById("grading-results").classList.remove("hidden");
    document.getElementById("grading-meta-actions").classList.remove("hidden");
    
    // Set Header titles
    document.getElementById("grading-title").textContent = assignment.title;
    const topic = TOPICS[assignment.topicId];
    document.getElementById("grading-subtitle").innerHTML = `Linked Topic: <strong>${topic.label} (${topic.tag})</strong> &bull; ${assignment.type}`;
    
    // Calculate assignment cohort average
    let total = 0;
    let count = 0;
    STUDENTS.forEach(s => { 
        const grade = s.assignmentGrades[assignment.id];
        if (grade !== undefined && grade !== null) {
            total += grade;
            count++;
        }
    });
    const avg = count > 0 ? Math.round((total / count) * 10) / 10 : "—";
    const avgClass = avg !== "—" ? getMasteryClass(avg) : { color: "var(--text-muted)" };
    
    const avgEl = document.getElementById("grading-class-avg");
    avgEl.textContent = avg !== "—" ? `${avg}%` : avg;
    avgEl.style.color = avgClass.color;
    
    document.getElementById("grading-weight").textContent = `${assignment.weight * 100}%`;
    
    // Render student table rows
    const tableBody = document.getElementById("grading-table-body");
    tableBody.innerHTML = "";
    
    STUDENTS.forEach(student => {
        const grade = student.assignmentGrades[assignment.id];
        const hasGrade = grade !== undefined && grade !== null;
        
        // Submission Status
        let statusText = "Submitted";
        let statusClass = "status-submitted";
        
        if (!hasGrade) {
            statusText = "Not Started";
            statusClass = "status-pending";
        } else if (grade < 40 && student.id === "chloe") {
            statusText = "Missing";
            statusClass = "status-missing";
        } else if (grade >= 60 && grade < 75 && student.id === "marcus") {
            statusText = "Submitted Late";
            statusClass = "status-late";
        }
        
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <div class="grading-student-link" data-student-id="${student.id}" style="display:flex; align-items:center; gap:12px; cursor:pointer;">
                    <div class="roster-avatar" style="width:30px; height:30px; font-size:0.75rem;">${student.avatar}</div>
                    <strong style="text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 3px; transition: text-decoration-color 0.2s;">${student.name}</strong>
                </div>
            </td>
            <td>
                <span class="submission-status-badge ${statusClass}">${statusText}</span>
            </td>
            <td>
                <div style="display:flex; align-items:center; gap:8px;">
                    <input type="number" class="grade-input" min="0" max="100" value="${hasGrade ? grade : ""}" placeholder="—"
                           data-student-id="${student.id}" data-assignment-id="${assignment.id}">
                    <span style="color:var(--text-muted); font-size:0.8rem;">%</span>
                </div>
            </td>
        `;
        
        tr.querySelector(".grading-student-link").addEventListener("click", () => {
            navigateToStudentProfile(student.id);
        });
        
        // Listen to inline grade changes
        const input = tr.querySelector(".grade-input");
        input.addEventListener("change", function() {
            let val = parseInt(this.value);
            if (isNaN(val)) {
                // Allow clearing grade (Not Started)
                delete student.assignmentGrades[assignment.id];
            } else {
                val = Math.min(100, Math.max(0, val));
                this.value = val;
                student.assignmentGrades[assignment.id] = val;
            }
            
            // 2. Recalculate Student overall topic averages
            recalculateStudentGrades(student);
            
            // 3. Re-render grading averages & list card average
            updateGradingSheet(assignment);
            
            // 4. Update Left cards average score text
            const listCard = document.getElementById(`assignment-row-${assignment.id}`);
            if (listCard) {
                // Re-calculate average
                let freshTotal = 0;
                let freshCount = 0;
                STUDENTS.forEach(s => { 
                    const g = s.assignmentGrades[assignment.id];
                    if (g !== undefined && g !== null) {
                        freshTotal += g;
                        freshCount++;
                    }
                });
                const freshAvg = freshCount > 0 ? Math.round((freshTotal / freshCount) * 10) / 10 : "—";
                const freshClass = freshAvg !== "—" ? getMasteryClass(freshAvg) : { color: "var(--text-muted)" };
                
                const scoreText = listCard.querySelector(".assignment-avg-score");
                scoreText.textContent = freshAvg !== "—" ? `${freshAvg}%` : freshAvg;
                scoreText.style.color = freshClass.color;
            }
        });
        
        tableBody.appendChild(tr);
    });
}

// 5.6 Exams View / Roster & grading sheet
function initExamsView() {
    // A. Populate Left List: Exams Directory
    const roster = document.getElementById("exams-roster");
    roster.innerHTML = "";
    
    // Filter assignments that are of type "Exam"
    const examAssignments = Object.values(ASSIGNMENTS).filter(a => a.type === "Exam");
    
    examAssignments.forEach(a => {
        // Calculate Class Average for this exam
        let total = 0;
        let count = 0;
        STUDENTS.forEach(s => { 
            const grade = s.assignmentGrades[a.id];
            if (grade !== undefined && grade !== null) {
                total += grade;
                count++;
            }
        });
        const avg = count > 0 ? Math.round((total / count) * 10) / 10 : "—";
        const avgClass = avg !== "—" ? getMasteryClass(avg) : { color: "var(--text-muted)" };
        
        const card = document.createElement("div");
        card.className = `assignment-row ${activeExamId === a.id ? 'active' : ''}`;
        card.id = `exam-row-${a.id}`;
        card.innerHTML = `
            <div class="assignment-info">
                <span class="assignment-title">${a.title}</span>
                <span class="assignment-meta-subtitle">Exam &bull; Weight: ${a.weight*100}%</span>
            </div>
            <span class="assignment-avg-score" style="color: ${avgClass.color}">${avg}${avg !== "—" ? '%' : ''}</span>
        `;
        
        card.addEventListener("click", () => {
            activeExamId = a.id;
            
            // Clear active styles
            document.querySelectorAll("#exams-roster .assignment-row").forEach(r => r.classList.remove("active"));
            card.classList.add("active");
            
            updateExamGradingSheet(a);
        });
        
        roster.appendChild(card);
    });
    
    // B. Re-render grading sheet of selected exam if valid, otherwise show empty state
    if (activeExamId && ASSIGNMENTS[activeExamId]) {
        updateExamGradingSheet(ASSIGNMENTS[activeExamId]);
    } else {
        document.getElementById("exam-grading-empty-state").classList.remove("hidden");
        document.getElementById("exam-grading-results").classList.add("hidden");
        document.getElementById("exam-grading-meta-actions").classList.add("hidden");
    }
}

function updateExamGradingSheet(exam) {
    document.getElementById("exam-grading-empty-state").classList.add("hidden");
    document.getElementById("exam-grading-results").classList.remove("hidden");
    document.getElementById("exam-grading-meta-actions").classList.remove("hidden");
    
    // Set Header titles
    document.getElementById("exam-grading-title").textContent = exam.title;
    const topic = TOPICS[exam.topicId];
    document.getElementById("exam-grading-subtitle").innerHTML = `Linked Topic: <strong>${topic.label} (${topic.tag})</strong> &bull; Exam`;
    
    // Calculate exam cohort average
    let total = 0;
    let count = 0;
    STUDENTS.forEach(s => { 
        const grade = s.assignmentGrades[exam.id];
        if (grade !== undefined && grade !== null) {
            total += grade;
            count++;
        }
    });
    const avg = count > 0 ? Math.round((total / count) * 10) / 10 : "—";
    const avgClass = avg !== "—" ? getMasteryClass(avg) : { color: "var(--text-muted)" };
    
    const avgEl = document.getElementById("exam-grading-class-avg");
    avgEl.textContent = avg !== "—" ? `${avg}%` : avg;
    avgEl.style.color = avgClass.color;
    
    document.getElementById("exam-grading-weight").textContent = `${exam.weight * 100}%`;
    
    // Render student table rows
    const tableBody = document.getElementById("exam-grading-table-body");
    tableBody.innerHTML = "";
    
    STUDENTS.forEach(student => {
        const grade = student.assignmentGrades[exam.id];
        const hasGrade = grade !== undefined && grade !== null;
        
        // Submission Status
        let statusText = "Submitted";
        let statusClass = "status-submitted";
        
        if (!hasGrade) {
            statusText = "Not Started";
            statusClass = "status-pending";
        } else if (grade < 40 && student.id === "chloe") {
            statusText = "Missing";
            statusClass = "status-missing";
        } else if (grade >= 60 && grade < 75 && student.id === "marcus") {
            statusText = "Submitted Late";
            statusClass = "status-late";
        }
        
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <div class="grading-student-link" data-student-id="${student.id}" style="display:flex; align-items:center; gap:12px; cursor:pointer;">
                    <div class="roster-avatar" style="width:30px; height:30px; font-size:0.75rem;">${student.avatar}</div>
                    <strong style="text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 3px; transition: text-decoration-color 0.2s;">${student.name}</strong>
                </div>
            </td>
            <td>
                <span class="submission-status-badge ${statusClass}">${statusText}</span>
            </td>
            <td>
                <div style="display:flex; align-items:center; gap:8px;">
                    <input type="number" class="grade-input" min="0" max="100" value="${hasGrade ? grade : ""}" placeholder="—"
                           data-student-id="${student.id}" data-exam-id="${exam.id}">
                    <span style="color:var(--text-muted); font-size:0.8rem;">%</span>
                </div>
            </td>
        `;
        
        tr.querySelector(".grading-student-link").addEventListener("click", () => {
            navigateToStudentProfile(student.id);
        });
        
        // Listen to inline grade changes
        const input = tr.querySelector(".grade-input");
        input.addEventListener("change", function() {
            let val = parseInt(this.value);
            if (isNaN(val)) {
                // Allow clearing grade (Not Started)
                delete student.assignmentGrades[exam.id];
            } else {
                val = Math.min(100, Math.max(0, val));
                this.value = val;
                student.assignmentGrades[exam.id] = val;
            }
            
            // 2. Recalculate Student overall topic averages
            recalculateStudentGrades(student);
            
            // 3. Re-render grading averages & list card average
            updateExamGradingSheet(exam);
            
            // 4. Update Left cards average score text
            const listCard = document.getElementById(`exam-row-${exam.id}`);
            if (listCard) {
                // Re-calculate average
                let freshTotal = 0;
                let freshCount = 0;
                STUDENTS.forEach(s => { 
                    const g = s.assignmentGrades[exam.id];
                    if (g !== undefined && g !== null) {
                        freshTotal += g;
                        freshCount++;
                    }
                });
                const freshAvg = freshCount > 0 ? Math.round((freshTotal / freshCount) * 10) / 10 : "—";
                const freshClass = freshAvg !== "—" ? getMasteryClass(freshAvg) : { color: "var(--text-muted)" };
                
                const scoreText = listCard.querySelector(".assignment-avg-score");
                scoreText.textContent = freshAvg !== "—" ? `${freshAvg}%` : freshAvg;
                scoreText.style.color = freshClass.color;
            }
        });
        
        tableBody.appendChild(tr);
    });
}

// 5.7 Gradebook Grid View spreadsheet
function initGradebookView() {
    // 1. Get header row elements
    const headerRow = document.getElementById("gradebook-header-row");
    headerRow.innerHTML = "";
    
    // Create Student Name column header
    const thName = document.createElement("th");
    thName.textContent = "Student Name";
    thName.style.minWidth = "200px";
    headerRow.appendChild(thName);
    
    // Get all assignments
    const assignmentsList = Object.values(ASSIGNMENTS);
    
    // Add headers for all assignments/quizzes/exams
    assignmentsList.forEach(a => {
        const th = document.createElement("th");
        th.innerHTML = `
            <div style="font-size: 0.72rem; line-height: 1.2;">
                <div>${a.title}</div>
                <div style="color: var(--text-muted); font-size: 0.65rem; font-weight: 500; margin-top: 2px;">
                    ${a.type} &bull; ${a.weight * 100}%
                </div>
            </div>
        `;
        th.style.textAlign = "center";
        th.style.minWidth = "120px";
        headerRow.appendChild(th);
    });
    
    // Add cumulative score header
    const thTotal = document.createElement("th");
    thTotal.textContent = "Total Average";
    thTotal.style.textAlign = "center";
    thTotal.style.minWidth = "120px";
    headerRow.appendChild(thTotal);
    
    // 2. Populate rows
    const tableBody = document.getElementById("gradebook-table-body");
    tableBody.innerHTML = "";
    
    STUDENTS.forEach(student => {
        const tr = document.createElement("tr");
        
        // Student Name cell
        const tdName = document.createElement("td");
        tdName.innerHTML = `
            <div class="grading-student-link" data-student-id="${student.id}" style="display:flex; align-items:center; gap:12px; cursor:pointer;">
                <div class="roster-avatar" style="width:28px; height:28px; font-size:0.7rem; flex-shrink:0;">${student.avatar}</div>
                <strong style="text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 3px; transition: text-decoration-color 0.2s;">${student.name}</strong>
            </div>
        `;
        tdName.querySelector(".grading-student-link").addEventListener("click", () => {
            navigateToStudentProfile(student.id);
        });
        tr.appendChild(tdName);
        
        // Cells for each assignment
        assignmentsList.forEach(a => {
            const td = document.createElement("td");
            td.style.textAlign = "center";
            
            const grade = student.assignmentGrades[a.id];
            const hasGrade = grade !== undefined && grade !== null;
            
            td.innerHTML = `
                <div style="display:inline-flex; align-items:center; gap:4px;">
                    <input type="number" class="grade-input" min="0" max="100" value="${hasGrade ? grade : ""}" placeholder="—"
                           data-student-id="${student.id}" data-assignment-id="${a.id}" 
                           style="width: 54px; padding: 4px 6px; font-size: 0.8rem; height: 28px;">
                    <span style="color:var(--text-muted); font-size:0.75rem;">%</span>
                </div>
            `;
            
            const input = td.querySelector(".grade-input");
            input.addEventListener("change", function() {
                let val = parseInt(this.value);
                if (isNaN(val)) {
                    // Allow clearing grade
                    delete student.assignmentGrades[a.id];
                } else {
                    val = Math.min(100, Math.max(0, val));
                    this.value = val;
                    student.assignmentGrades[a.id] = val;
                }
                
                // Recalculate Student overall topic averages
                recalculateStudentGrades(student);
                
                // Update pacing UI dynamically
                updatePacingUI();
                
                // Refresh the Gradebook Grid view
                initGradebookView();
            });
            
            tr.appendChild(td);
        });
        
        // Total Average Cell
        const tdTotal = document.createElement("td");
        tdTotal.style.textAlign = "center";
        
        // Calculate cumulative average
        const scores = Object.values(student.grades);
        const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
        const avgClass = getMasteryClass(avg);
        
        tdTotal.innerHTML = `
            <strong style="color: ${avgClass.color}; font-size: 0.95rem; font-family: var(--font-display);">${avg}%</strong>
        `;
        tr.appendChild(tdTotal);
        
        tableBody.appendChild(tr);
    });
}

// Open Personal Study Remediation Handout Print Preview modal
function openRemediationHandout(studentId, topicId) {
    hideTooltip();
    let student;
    if (studentId === "template") {
        student = {
            name: "_________________________",
            grades: { [topicId]: "—" }
        };
    } else {
        student = STUDENTS.find(s => s.id === studentId);
    }
    const topic = TOPICS[topicId];
    const template = REMEDIATION_TEMPLATES[topicId];
    
    if (!student || !topic || !template) return;
    
    const printArea = document.getElementById("handout-print-area");
    
    printArea.innerHTML = `
        <!-- Header Banner -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #1e293b; padding-bottom: 12px; margin-bottom: 24px;">
            <div>
                <h1 style="font-size: 1.6rem; font-weight: 800; color: #0f172a; margin: 0; letter-spacing: -0.5px;">EduGraph Personalized Worksheet</h1>
                <p style="font-size: 0.85rem; color: #475569; margin: 4px 0 0 0; text-transform: uppercase; font-weight: 600; letter-spacing: 0.5px;">Remediation & Guided Study Plan</p>
            </div>
            <div style="text-align: right; font-size: 0.85rem; color: #475569; line-height: 1.4;">
                <div><strong>Date:</strong> ${new Date().toLocaleDateString()}</div>
                <div><strong>Subject:</strong> High School Mathematics</div>
            </div>
        </div>
        
        <!-- Student Info Box -->
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 14px 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; font-size: 0.9rem; color: #334155;">
            <div><strong>Student Name:</strong> <span style="font-size: 1.05rem; font-weight: 700; color: #0f172a;">${student.name}</span></div>
            <div><strong>Topic Focus:</strong> <span style="font-size: 1.05rem; font-weight: 700; color: #0f172a;">${topic.label} (${topic.tag})</span></div>
            <div><strong>Target Mastery:</strong> <span style="font-weight:700; color:${studentId === 'template' ? '#475569' : '#ef4444'};">${studentId === 'template' ? '— (Template)' : 'Needs Reinforcement (' + student.grades[topicId] + '%)'}</span></div>
            <div><strong>Prerequisites Check:</strong> <span style="font-weight:600; color:#10b981;">Foundations Active</span></div>
        </div>
        
        <!-- Core Concept Summary -->
        <div style="margin-bottom: 24px;">
            <h2 style="font-size: 1.1rem; font-weight: 700; color: #0f172a; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; margin-bottom: 10px;">
                I. Conceptual Breakdown: ${template.concept}
            </h2>
            <p style="font-size: 0.85rem; line-height: 1.5; color: #334155; margin: 0;">
                ${topic.desc} When solving problems, remember to follow correct mathematical structures. For this topic, focus on the following rule of thumb: <em>${topic.guidance}</em>
            </p>
        </div>
        
        <!-- Scaffolded Worked Example -->
        <div style="margin-bottom: 28px; background: #fffbeb; border: 1px solid #fef3c7; border-left: 5px solid #d97706; border-radius: 6px; padding: 16px;">
            <h3 style="font-size: 0.95rem; font-weight: 700; color: #b45309; margin: 0 0 10px 0;">II. Guided Worked Example</h3>
            <div style="font-size: 0.9rem; font-weight: 700; color: #0f172a; margin-bottom: 8px;">Problem: ${template.workedExample.problem}</div>
            <div style="display:flex; flex-direction:column; gap:6px; font-size:0.82rem; color:#451a03; line-height:1.45;">
                ${template.workedExample.steps.map(step => `<div>${step}</div>`).join("")}
            </div>
        </div>
        
        <!-- Practice Exercises -->
        <div style="margin-bottom: 28px;">
            <h2 style="font-size: 1.1rem; font-weight: 700; color: #0f172a; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; margin-bottom: 16px;">
                III. Practice Exercises
            </h2>
            ${template.problems.map((prob, idx) => `
                <div style="margin-bottom: 20px; font-size: 0.9rem; line-height: 1.4; color: #0f172a;">
                    <div style="font-weight: 600; margin-bottom: 8px;">Problem ${idx + 1}: ${prob}</div>
                    <div style="height: 90px; border: 1px dashed #cbd5e1; border-radius: 4px; background: #fafafa; position:relative;">
                        <span style="position:absolute; bottom:6px; right:8px; font-size:0.75rem; color:#94a3b8; font-style:italic;">Show working here...</span>
                    </div>
                </div>
            `).join("")}
        </div>
        
        <!-- Self Reflection & Signature -->
        <div style="border-top: 1px solid #cbd5e1; padding-top: 16px; margin-top: 36px; display: grid; grid-template-columns: 1.5fr 1fr; gap: 40px; font-size: 0.8rem; color: #475569;">
            <div>
                <strong>Student Self-Assessment:</strong>
                <div style="display: flex; gap: 14px; margin-top: 8px;">
                    <label style="display:flex; align-items:center; gap:4px; cursor:pointer;"><input type="checkbox"> Needs Review</label>
                    <label style="display:flex; align-items:center; gap:4px; cursor:pointer;"><input type="checkbox"> Getting There</label>
                    <label style="display:flex; align-items:center; gap:4px; cursor:pointer;"><input type="checkbox"> Fully Understand</label>
                </div>
            </div>
            <div style="text-align: right; display:flex; flex-direction:column; justify-content:flex-end;">
                <div style="border-top: 1px solid #94a3b8; width: 100%; margin-top: 24px; padding-top: 4px;">
                    Teacher Signature / Reviewer Sign-Off
                </div>
            </div>
        </div>
    `;
    
    document.getElementById("handout-modal-backdrop").classList.remove("hidden");
}

function closeRemediationHandout() {
    document.getElementById("handout-modal-backdrop").classList.add("hidden");
}

// ==========================================================================
// 6. INITIALIZATION & LISTENERS

document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Tooltips
    initTooltip();
    
    // 2. Bind Navigation Click events
    const navButtons = document.querySelectorAll(".nav-btn");
    navButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const target = btn.getAttribute("data-target");
            switchView(target);
        });
    });
    
    // 3. Close Topic Modal bindings
    const closeModalBtn = document.getElementById("btn-close-modal");
    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", () => {
            closeTopicModal();
        });
    }
    
    const modalBackdrop = document.getElementById("topic-modal-backdrop");
    if (modalBackdrop) {
        modalBackdrop.addEventListener("click", (e) => {
            // Only close if clicking the backdrop overlay itself, not the card content
            if (e.target === modalBackdrop) {
                closeTopicModal();
            }
        });
    }
    
    // 4. Print Report button setup
    const printBtn = document.getElementById("btn-print-report");
    if (printBtn) {
        printBtn.addEventListener("click", () => {
            window.print();
        });
    }
    
    // 4.5 Bind Pre-Class Briefing modal events
    const preClassBtn = document.getElementById("btn-preclass-brief");
    if (preClassBtn) {
        preClassBtn.addEventListener("click", () => {
            openPreClassModal();
        });
    }
    const closePreClassBtn = document.getElementById("btn-close-preclass");
    if (closePreClassBtn) {
        closePreClassBtn.addEventListener("click", () => {
            closePreClassModal();
        });
    }
    const preClassBackdrop = document.getElementById("preclass-modal-backdrop");
    if (preClassBackdrop) {
        preClassBackdrop.addEventListener("click", (e) => {
            if (e.target === preClassBackdrop) {
                closePreClassModal();
            }
        });
    }
    
    // 4.6 Bind Printable Handout preview modal events
    const printHandoutTriggerBtn = document.getElementById("btn-print-handout-trigger");
    if (printHandoutTriggerBtn) {
        printHandoutTriggerBtn.addEventListener("click", () => {
            window.print();
        });
    }
    const closeHandoutBtn = document.getElementById("btn-close-handout");
    if (closeHandoutBtn) {
        closeHandoutBtn.addEventListener("click", () => {
            closeRemediationHandout();
        });
    }
    const handoutBackdrop = document.getElementById("handout-modal-backdrop");
    if (handoutBackdrop) {
        handoutBackdrop.addEventListener("click", (e) => {
            if (e.target === handoutBackdrop) {
                closeRemediationHandout();
            }
        });
    }
    
    // 5. Initialize Dashboard View and Pacing UI initially
    updatePacingUI();
    initDashboardView();
});
