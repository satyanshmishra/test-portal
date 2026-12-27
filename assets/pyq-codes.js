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
  },
  /* BITSAT: BP = Physics, BC = Chemistry, BM = Maths, BE = English, BL = Logical Reasoning + one chapter letter */
  'bitsat-phy': { 'Units, Measurements and Errors': 'BPA', 'Kinematics': 'BPB', 'Laws of Motion': 'BPC', 'Work, Energy and Power': 'BPD', 'Rotational Motion': 'BPE', 'Gravitation': 'BPF', 'Properties of Solids and Liquids': 'BPG', 'Heat, Thermodynamics and Kinetic Theory': 'BPH', 'Oscillations': 'BPI', 'Waves and Sound': 'BPJ', 'Electrostatics and Capacitors': 'BPK', 'Current Electricity': 'BPL', 'Magnetic Effects of Current and Magnetism': 'BPM', 'Electromagnetic Induction and AC': 'BPN', 'Electromagnetic Waves': 'BPO', 'Ray Optics': 'BPP', 'Wave Optics': 'BPQ', 'Modern Physics': 'BPR', 'Semiconductors and Communication': 'BPS' },
  'bitsat-chem': { 'Some Basic Concepts of Chemistry': 'BCA', 'Atomic Structure': 'BCB', 'Periodic Properties': 'BCC', 'Chemical Bonding': 'BCD', 'States of Matter': 'BCE', 'Thermodynamics and Thermochemistry': 'BCF', 'Chemical and Ionic Equilibrium': 'BCG', 'Redox and Electrochemistry': 'BCH', 'Solutions': 'BCI', 'Chemical Kinetics': 'BCJ', 'Surface Chemistry': 'BCK', 's-Block Elements and Hydrogen': 'BCL', 'p-Block Elements': 'BCM', 'd and f-Block Elements': 'BCN', 'Coordination Compounds': 'BCO', 'Metallurgy': 'BCP', 'General Organic Chemistry': 'BCQ', 'Hydrocarbons': 'BCR', 'Haloalkanes and Haloarenes': 'BCS', 'Alcohols, Phenols and Ethers': 'BCT', 'Aldehydes, Ketones and Carboxylic Acids': 'BCU', 'Amines and Diazonium Salts': 'BCV', 'Biomolecules, Polymers and Everyday Chemistry': 'BCW', 'Environmental Chemistry': 'BCX' },
  'bitsat-math': { 'Sets, Relations and Functions': 'BMA', 'Complex Numbers and Quadratic Equations': 'BMB', 'Matrices and Determinants': 'BMC', 'Permutations and Combinations': 'BMD', 'Binomial Theorem and Mathematical Induction': 'BME', 'Sequences and Series': 'BMF', 'Limits, Continuity and Differentiability': 'BMG', 'Differentiation and its Applications': 'BMH', 'Integral Calculus': 'BMI', 'Differential Equations': 'BMJ', 'Straight Lines and Pair of Lines': 'BMK', 'Circles': 'BML', 'Conic Sections': 'BMM', 'Three Dimensional Geometry': 'BMN', 'Vector Algebra': 'BMO', 'Trigonometry': 'BMP', 'Probability': 'BMQ', 'Statistics': 'BMR', 'Mathematical Reasoning': 'BMS', 'Linear Programming': 'BMT' },
  'bitsat-eng': { 'Synonyms': 'BEA', 'Antonyms': 'BEB', 'One Word Substitution': 'BEC', 'Fill in the Blanks': 'BED', 'Grammar and Sentence Correction': 'BEE', 'Idioms and Phrases': 'BEF', 'Para Jumbles': 'BEG', 'Reading Comprehension': 'BEH', 'Verbal Analogy and Spelling': 'BEI' },
  'bitsat-lr': { 'Series': 'BLA', 'Analogy': 'BLB', 'Classification (Odd One Out)': 'BLC', 'Coding and Decoding': 'BLD', 'Blood Relations and Puzzles': 'BLE', 'Logical Deduction': 'BLF', 'Non-Verbal Reasoning': 'BLG', 'Mathematical Operations': 'BLH' }
};
/* "pr 45", "PR-045", "pr045" → "PR045"; '' when it does not look like a code */
function pyqNormCode(t){
  const m = /^([A-Z]{2,3})0*(\d{1,5})$/.exec(String(t || '').toUpperCase().replace(/[^A-Z0-9]/g, ''));
  return m && Number(m[2]) ? m[1] + m[2].padStart(3, '0') : '';
}
