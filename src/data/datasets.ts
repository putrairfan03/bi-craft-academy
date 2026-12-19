export interface SalesRecord {
  Order_ID: string;
  Order_Date: string;
  Region: string;
  Branch: string;
  Product_Category: 'Beverages' | 'Electronics' | 'Groceries' | 'Home Care';
  Product_Name: string;
  Units_Sold: number;
  Unit_Price_RM: number;
  Discount_Pct: number | string;
  Net_Revenue_RM: number;
  Payment_Method: 'QR Pay' | 'Debit Card' | 'Credit Card' | 'Cash' | 'E-Wallet';
  Status: 'Completed' | 'Returned' | 'Cancelled';
}

export const REGIONS = [
  'Johor Bahru',
  'Kota Tinggi',
  'Senai',
  'Skudai',
  'Pasir Gudang',
] as const;

export const CATEGORIES = [
  'Beverages',
  'Electronics',
  'Groceries',
  'Home Care',
] as const;

export const QUARTERS = ['Q1', 'Q2', 'Q3', 'Q4'] as const;

const BRANCHES_BY_REGION: Record<(typeof REGIONS)[number], string[]> = {
  'Johor Bahru': ['City Square', 'Mid Valley Southkey', 'Paradigm JB'],
  'Kota Tinggi': ['Kota Tinggi Central', 'Desaru Point'],
  Senai: ['Senai Airport City', 'Kulaisquare'],
  Skudai: ['Sutera Mall', 'Taman Universiti'],
  'Pasir Gudang': ['Kompleks Pusat Bandar', 'Masai Jaya'],
};

const CATALOG: Array<{
  category: (typeof CATEGORIES)[number];
  name: string;
  price: number;
}> = [
  { category: 'Beverages', name: 'Kopi O Reserve 12-Pack', price: 24.5 },
  { category: 'Beverages', name: 'Teh Tarik Oat Blend', price: 18.9 },
  { category: 'Beverages', name: 'Sparkling Calamansi 6s', price: 15.0 },
  { category: 'Beverages', name: 'Pure Mineral Water Case', price: 16.5 },
  { category: 'Electronics', name: 'USB-C Fast Charger 65W', price: 89.0 },
  { category: 'Electronics', name: 'Wireless Ergonomic Mouse', price: 69.0 },
  { category: 'Electronics', name: 'Bluetooth Mini Speaker', price: 129.0 },
  { category: 'Electronics', name: 'LED Desk Lamp Pro', price: 109.0 },
  { category: 'Groceries', name: 'Beras Wangi 5kg', price: 32.0 },
  { category: 'Groceries', name: 'Organic Honey Jar 500g', price: 42.5 },
  { category: 'Groceries', name: 'Artisan Sambal Trio', price: 28.0 },
  { category: 'Groceries', name: 'Extra Virgin Olive Oil', price: 46.0 },
  { category: 'Home Care', name: 'Citrus Dishwash Refill 2L', price: 19.9 },
  { category: 'Home Care', name: 'Eco Laundry Pods 40s', price: 38.0 },
  { category: 'Home Care', name: 'Microfiber Towel Set', price: 26.5 },
  { category: 'Home Care', name: 'Bamboo Air Purifier Bag', price: 29.0 },
];

const PAYMENT_METHODS: SalesRecord['Payment_Method'][] = [
  'QR Pay',
  'Debit Card',
  'Credit Card',
  'Cash',
  'E-Wallet',
];

function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

export function getQuarterFromDate(dateStr: string): (typeof QUARTERS)[number] {
  const month = Number(dateStr.split('-')[1]);
  if (month <= 3) return 'Q1';
  if (month <= 6) return 'Q2';
  if (month <= 9) return 'Q3';
  return 'Q4';
}

export function getMonthLabel(dateStr: string): string {
  const names = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  const month = Number(dateStr.split('-')[1]);
  return names[month - 1] ?? 'Jan';
}

function generateCleanDataset(): SalesRecord[] {
  const rand = createSeededRandom(20260419);
  const rows: SalesRecord[] = [];
  const totalRows = 160;

  for (let i = 1; i <= totalRows; i++) {
    const month = Math.floor((i - 1) / (totalRows / 12)) + 1;
    const clampedMonth = Math.min(12, Math.max(1, month));
    const maxDay = clampedMonth === 2 ? 28 : [4, 6, 9, 11].includes(clampedMonth) ? 30 : 31;
    const day = Math.floor(rand() * maxDay) + 1;
    const orderDate = `2026-${pad2(clampedMonth)}-${pad2(day)}`;

    const region = REGIONS[Math.floor(rand() * REGIONS.length)];
    const branches = BRANCHES_BY_REGION[region];
    const branch = branches[Math.floor(rand() * branches.length)];

    const product = CATALOG[Math.floor(rand() * CATALOG.length)];
    const seasonalBoost = clampedMonth >= 10 || clampedMonth === 3 ? 1.25 : 1;
    const unitsBase =
      product.category === 'Electronics'
        ? Math.floor(rand() * 4) + 1
        : Math.floor(rand() * 10) + 2;
    const units = Math.max(1, Math.round(unitsBase * seasonalBoost));

    const discountChoices = [0, 0, 5, 10, 15, 20];
    const discountPct = discountChoices[Math.floor(rand() * discountChoices.length)];
    const gross = units * product.price;
    const netRevenue = Number((gross * (1 - discountPct / 100)).toFixed(2));

    const payment = PAYMENT_METHODS[Math.floor(rand() * PAYMENT_METHODS.length)];
    const statusRoll = rand();
    const status: SalesRecord['Status'] =
      statusRoll < 0.84 ? 'Completed' : statusRoll < 0.94 ? 'Returned' : 'Cancelled';

    rows.push({
      Order_ID: `JR-2026-${String(1000 + i)}`,
      Order_Date: orderDate,
      Region: region,
      Branch: branch,
      Product_Category: product.category,
      Product_Name: product.name,
      Units_Sold: units,
      Unit_Price_RM: Number(product.price.toFixed(2)),
      Discount_Pct: discountPct,
      Net_Revenue_RM: netRevenue,
      Payment_Method: payment,
      Status: status,
    });
  }

  // Sort chronologically so CSV feels clean and natural
  return rows.sort((a, b) => a.Order_Date.localeCompare(b.Order_Date));
}

function formatMixedDate(isoDate: string, variant: number): string {
  const [y, m, d] = isoDate.split('-');
  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ];
  if (variant === 0) return `${d}/${m}/${y}`;
  if (variant === 1) return `${y}/${m}/${d}`;
  return `${d}-${months[Number(m) - 1]}-${y}`;
}

function generateDirtyDataset(cleanRows: SalesRecord[]): SalesRecord[] {
  const rand = createSeededRandom(998877);
  const dirtyRows: SalesRecord[] = cleanRows.map((row, index) => {
    const copy: SalesRecord = { ...row };

    // Extra whitespace and inconsistent casing/abbreviations on Region
    if (index % 7 === 0 && copy.Region === 'Johor Bahru') {
      copy.Region = index % 14 === 0 ? 'johor bahru  ' : 'JB';
    } else if (index % 11 === 0) {
      copy.Region = `  ${copy.Region.toLowerCase()} `;
    } else if (index % 17 === 0) {
      copy.Region = copy.Region.toUpperCase();
    }

    // Blank Region cells
    if (index === 9 || index === 34 || index === 71 || index === 118 || index === 142) {
      copy.Region = '';
    }

    // Blank Discount_Pct cells
    if (index === 14 || index === 52 || index === 88 || index === 127 || index === 151) {
      copy.Discount_Pct = '';
    }

    // Extra whitespace in Product_Name
    if (index % 13 === 0) {
      copy.Product_Name = `  ${copy.Product_Name}  `;
    }

    // Mixed date formats
    if (index % 9 === 0) {
      copy.Order_Date = formatMixedDate(copy.Order_Date, Math.floor(rand() * 3));
    }

    return copy;
  });

  // Inject exactly 10 duplicate Order_ID rows
  const duplicateIndices = [4, 18, 29, 44, 61, 79, 93, 108, 129, 146];
  duplicateIndices.forEach((idx, dupPos) => {
    const source = dirtyRows[idx];
    if (source) {
      dirtyRows.splice(idx + 1 + dupPos, 0, {
        ...source,
        Order_ID: `${source.Order_ID} `,
      });
    }
  });

  return dirtyRows;
}

export const CLEAN_SALES_DATA: SalesRecord[] = generateCleanDataset();
export const DIRTY_SALES_DATA: SalesRecord[] = generateDirtyDataset(CLEAN_SALES_DATA);

export const CSV_HEADERS: (keyof SalesRecord)[] = [
  'Order_ID',
  'Order_Date',
  'Region',
  'Branch',
  'Product_Category',
  'Product_Name',
  'Units_Sold',
  'Unit_Price_RM',
  'Discount_Pct',
  'Net_Revenue_RM',
  'Payment_Method',
  'Status',
];

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function toCsvString(rows: SalesRecord[]): string {
  const headerLine = CSV_HEADERS.join(',');
  const dataLines = rows.map((row) =>
    CSV_HEADERS.map((key) => escapeCsvCell(row[key])).join(',')
  );
  return [headerLine, ...dataLines].join('\n');
}

export function downloadCsvFile(filename: string, rows: SalesRecord[]): void {
  const csv = toCsvString(rows);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export interface SimulatorRow {
  id: string;
  orderId: string;
  orderDate: string;
  region: string;
  category: string;
  revenue: string;
}

export const INITIAL_SIMULATOR_ROWS: SimulatorRow[] = [
  {
    id: 'r1',
    orderId: 'JR-2026-1001',
    orderDate: '12/01/2026',
    region: '  johor bahru ',
    category: 'beverages',
    revenue: '147.00',
  },
  {
    id: 'r2',
    orderId: 'JR-2026-1002',
    orderDate: '2026-01-14',
    region: 'JB',
    category: 'Electronics',
    revenue: '178.00',
  },
  {
    id: 'r3',
    orderId: 'JR-2026-1002',
    orderDate: '2026-01-14',
    region: 'JB',
    category: 'Electronics',
    revenue: '178.00',
  },
  {
    id: 'r4',
    orderId: 'JR-2026-1003',
    orderDate: '18-Jan-2026',
    region: '',
    category: '  groceries',
    revenue: '96.00',
  },
  {
    id: 'r5',
    orderId: 'JR-2026-1004',
    orderDate: '2026/01/22',
    region: 'SKUDAI  ',
    category: 'home care',
    revenue: '76.00',
  },
  {
    id: 'r6',
    orderId: 'JR-2026-1005',
    orderDate: '2026-01-25',
    region: 'kota tinggi',
    category: 'Beverages',
    revenue: '113.40',
  },
];
