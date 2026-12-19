export interface ModuleMeta {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  duration: string;
}

export const MODULES: ModuleMeta[] = [
  {
    id: 'module-1',
    number: '01',
    title: 'What is Power BI?',
    subtitle: 'Static grids vs. interactive stories',
    duration: '3 min',
  },
  {
    id: 'module-2',
    number: '02',
    title: 'Power Query Cleaning',
    subtitle: 'Fix messy data before charts',
    duration: '5 min',
  },
  {
    id: 'module-3',
    number: '03',
    title: 'Star Schema Modeling',
    subtitle: 'Link tables the fast, clean way',
    duration: '4 min',
  },
  {
    id: 'module-4',
    number: '04',
    title: 'Essential DAX Formulas',
    subtitle: 'Copy-paste core measures',
    duration: '4 min',
  },
  {
    id: 'module-5',
    number: '05',
    title: 'Live Dashboard Sandbox',
    subtitle: 'Feel cross-filtering right now',
    duration: '5 min',
  },
  {
    id: 'module-6',
    number: '06',
    title: 'Desktop Build Checklist',
    subtitle: 'Ship your first portfolio report',
    duration: '6 min',
  },
];

export interface GlossaryTerm {
  term: string;
  shortDef: string;
}

export const GLOSSARY: Record<string, GlossaryTerm> = {
  ETL: {
    term: 'ETL',
    shortDef: 'Extract, Transform, Load — pulling raw data, cleaning it up, and saving it ready for charts.',
  },
  'Power Query': {
    term: 'Power Query',
    shortDef: 'Power BI’s built-in data kitchen where you trim, fix dates, and remove duplicates without coding.',
  },
  DAX: {
    term: 'DAX',
    shortDef: 'Data Analysis Expressions — the formula language in Power BI, similar to Excel formulas but smarter.',
  },
  Slicer: {
    term: 'Slicer',
    shortDef: 'An on-screen filter button or dropdown that lets viewers slice the whole dashboard instantly.',
  },
  'Star Schema': {
    term: 'Star Schema',
    shortDef: 'A clean table layout where one central Sales table links outward to smaller lookup tables like Customers and Products.',
  },
  Cardinality: {
    term: 'Cardinality',
    shortDef: 'How rows match between two tables—most often 1-to-Many (one product can appear in many orders).',
  },
  KPI: {
    term: 'KPI',
    shortDef: 'Key Performance Indicator — a headline metric like Total Revenue or Return Rate that tracks business health.',
  },
};

export interface DaxFormula {
  id: string;
  name: string;
  tag: string;
  formula: string;
  plainEnglish: string;
  whenToUse: string;
}

export const DAX_FORMULAS: DaxFormula[] = [
  {
    id: 'total-revenue',
    name: 'Total Revenue',
    tag: 'Core',
    formula: `Total Revenue = SUM(Sales[Net_Revenue_RM])`,
    plainEnglish: 'Adds up every ringgit in the Net_Revenue_RM column after discounts.',
    whenToUse: 'Your main headline KPI card and baseline for every chart.',
  },
  {
    id: 'total-orders',
    name: 'Total Orders',
    tag: 'Core',
    formula: `Total Orders = DISTINCTCOUNT(Sales[Order_ID])`,
    plainEnglish: 'Counts each unique Order_ID once so duplicate line items never inflate order totals.',
    whenToUse: 'Order volume KPI card and conversion tracking.',
  },
  {
    id: 'avg-order-value',
    name: 'Avg Order Value',
    tag: 'Ratio',
    formula: `Avg Order Value = DIVIDE([Total Revenue], [Total Orders], 0)`,
    plainEnglish: 'Safely divides revenue by orders and returns 0 instead of crashing on empty filters.',
    whenToUse: 'Understanding basket size across branches and regions.',
  },
  {
    id: 'completed-revenue',
    name: 'Completed Revenue',
    tag: 'Filter',
    formula: `Completed Revenue =
CALCULATE(
    [Total Revenue],
    Sales[Status] = "Completed"
)`,
    plainEnglish: 'Recalculates Total Revenue while keeping only successfully completed orders.',
    whenToUse: 'Executive finance views excluding returned or cancelled sales.',
  },
  {
    id: 'yoy-growth',
    name: 'YoY Growth %',
    tag: 'Time Intel',
    formula: `YoY Growth % =
VAR PrevYear =
    CALCULATE(
        [Total Revenue],
        SAMEPERIODLASTYEAR('Calendar'[Date])
    )
RETURN
    DIVIDE([Total Revenue] - PrevYear, PrevYear, 0)`,
    plainEnglish: 'Compares this period’s revenue against the exact same dates one year earlier.',
    whenToUse: 'Trend cards and annual performance reviews (requires a Date table).',
  },
];

export interface ChecklistStep {
  id: string;
  phase: string;
  title: string;
  detail: string;
}

export const DESKTOP_CHECKLIST: ChecklistStep[] = [
  {
    id: 'chk-1',
    phase: '1. Import',
    title: 'Download & import the practice CSV',
    detail: 'Grab Jualan_Runcit_2026_Dirty.csv (or Clean), open Power BI Desktop → Get Data → Text/CSV.',
  },
  {
    id: 'chk-2',
    phase: '2. Clean',
    title: 'Run Power Query cleanup steps',
    detail: 'Trim whitespace, standardize Region casing ("JB" → "Johor Bahru"), remove duplicate Order_IDs, and verify data types.',
  },
  {
    id: 'chk-3',
    phase: '3. Model',
    title: 'Build a simple Star Schema',
    detail: 'Connect Sales_Fact to Products_Dim and Regions_Dim using 1-to-Many single-direction relationships.',
  },
  {
    id: 'chk-4',
    phase: '4. Measure',
    title: 'Create a _Measures table & paste DAX',
    detail: 'Paste Total Revenue, Total Orders, Avg Order Value, and Completed Revenue from Module 4.',
  },
  {
    id: 'chk-5',
    phase: '5. Layout',
    title: 'Design a 3-row executive canvas',
    detail: 'Top row: 4 KPI cards. Middle row: Monthly Trend line + Revenue by Category bar. Bottom row: Clean detail table.',
  },
  {
    id: 'chk-6',
    phase: '6. Share',
    title: 'Screenshot & publish to your portfolio',
    detail: 'Add clean slicer pills, export a crisp PDF/PNG showcase, and post your walkthrough on LinkedIn or GitHub.',
  },
];

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Which part of Power BI is specifically designed for cleaning messy data before building visuals?',
    options: ['DAX Editor', 'Power Query', 'Format Pane', 'Tooltips Canvas'],
    correctIndex: 1,
    explanation: 'Power Query handles ETL—trimming whitespace, removing duplicates, fixing casing, and setting column types.',
  },
  {
    id: 'q2',
    question: 'Why do Power BI pros prefer a Star Schema over one giant flat Excel sheet?',
    options: [
      'It adds more colors to charts automatically',
      'It avoids repeating lookup text, speeds up refreshes, and simplifies DAX filters',
      'Power BI refuses to load tables with more than 5 columns',
      'It turns CSV files into PDFs',
    ],
    correctIndex: 1,
    explanation: 'A Star Schema keeps the Fact table slim and stores descriptive text in small Dimension tables linked 1-to-Many.',
  },
  {
    id: 'q3',
    question: 'Which DAX function safely avoids division-by-zero errors when computing Avg Order Value?',
    options: ['SUMX()', 'IFERROR()', 'DIVIDE()', 'COUNTROWS()'],
    correctIndex: 2,
    explanation: 'DIVIDE([Total Revenue], [Total Orders], 0) cleanly returns 0 (your alternate result) instead of NaN or Infinity.',
  },
  {
    id: 'q4',
    question: 'What happens when a user clicks "Johor Bahru" inside a dashboard Slicer or Bar Chart?',
    options: [
      'The CSV file is permanently deleted',
      'All connected KPIs and charts cross-filter live to show only Johor Bahru',
      'Power BI sends an email alert',
      'Nothing happens until you press Save',
    ],
    correctIndex: 1,
    explanation: 'Cross-filtering is Power BI’s signature superpower—every visual responds together to your active selection.',
  },
  {
    id: 'q5',
    question: 'Which 3-row visual layout works best for a clean beginner executive dashboard?',
    options: [
      '10 pie charts stacked on top of each other',
      'Top: KPI Cards → Middle: Trends & Breakdown Charts → Bottom: Detail Table',
      'Raw CSV text on top and small numbers at the bottom',
      'Only one giant table covering the whole page',
    ],
    correctIndex: 1,
    explanation: 'The executive F-pattern puts headline KPIs first, trend/category visuals in the middle, and row-level details at the bottom.',
  },
];
