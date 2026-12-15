/* =====================================================================
   PYQ QUESTION CODES (shared by the student site and the admin page)
   JEE Main: 2 chapter letters + number (PR001) · JEE Advanced: A in front (APR001).
   The codes themselves live in Supabase (backend/pyq_codes.sql). Letters here are only
   used when new codes are made. Never reuse letters of one bank in another.
   ===================================================================== */
const PYQ_CODE_LETTERS = {
  main: {
    'Sets, Relations and Functions': 'SF', 'Complex Numbers': 'CN', 'Quadratic Equations': 'QE', 'Matrices and Determinants': 'MD',
    'Permutations and Combinations': 'PC', 'Binomial Theorem': 'BT', 'Sequences and Series': 'SS', 'Differential Calculus': 'DC',
    'Integral Calculus': 'IC', 'Differential Equations': 'DE', 'Two Dimensional Geometry': 'CG', 'Three Dimensional Geometry': 'TD',
    'Vector Algebra': 'VA', 'Statistics': 'ST', 'Probability': 'PR', 'Trigonometry': 'TR'
  },
  adv: {
    'Functions': 'AFN', 'Equations and Inequations': 'AQE', 'Complex Numbers': 'ACN', 'Sequence and Series': 'ASS', 'Binomial Theorem': 'ABT',
    'Permutations and Combinations': 'APC', 'Probability': 'APR', 'Matrices and Determinants': 'AMD', 'Logarithms': 'ALG',
    'Trigonometric Ratios and Identities': 'ATR', 'Trigonometric Equations': 'ATE', 'Inverse Trigonometric Functions': 'AIT',
    'Limits, Continuity and Differentiability': 'ACD', 'Differentiation': 'ADF', 'Indefinite Integrals': 'AIN', 'Definite Integrals': 'ADI',
    'Application of Calculus': 'AAC', 'Differential Equations': 'ADE', 'Points and Straight Lines': 'ASL', 'Circles': 'ACR',
    'Parabola': 'APA', 'Ellipse': 'AEL', 'Hyperbola': 'AHY', '3D Geometry': 'ATD', 'Vectors': 'AVA', 'Miscellaneous Questions': 'AMS'
  }
};
/* "pr 45", "PR-045", "pr045" → "PR045"; '' when it does not look like a code */
function pyqNormCode(t){
  const m = /^([A-Z]{2,3})0*(\d{1,5})$/.exec(String(t || '').toUpperCase().replace(/[^A-Z0-9]/g, ''));
  return m && Number(m[2]) ? m[1] + m[2].padStart(3, '0') : '';
}
