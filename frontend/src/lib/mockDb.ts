import { v4 as uuidv4 } from 'uuid';

// Types
export interface Customer {
    id: string;
    name: string;
    email: string;
    contact: string;
    address: string;
    trn: string;
    status: string;
    projectsCount: number;
}

export interface Supplier {
    id: string;
    name: string;
    contactPerson: string;
    email: string;
    phone: string;
    materials: string[];
    rating: number;
    status: string;
    trn: string;
}

export interface Inquiry {
    id: string;
    inquiryNo: string;
    customer: string;
    projectName: string;
    date: string;
    status: string;
    itemsCount: number;
    attachments: number;
}

export interface Quotation {
    id: string;
    quoteNo: string;
    inquiryRef: string;
    customer: string;
    project: string;
    amount: number;
    date: string;
    status: string;
    validUntil: string;
}

export interface Material {
    id: string;
    code: string;
    name: string;
    category: string;
    stock: number;
    unit: string;
    minStock: number;
    price: number;
    supplier: string;
    lastRestock: string;
}

// Initial Data
const initialData = {
    customers: [
        { id: '1', name: 'EMAAR Properties', email: 'procurement@emaar.ae', contact: '+971 4 367 3333', address: 'Downtown Dubai', trn: '100023456789123', status: 'Active', projectsCount: 12 },
        { id: '2', name: 'Arabtec Construction', email: 'info@arabtec.com', contact: '+971 4 340 0700', address: 'Al Quoz, Dubai', trn: '100098765432123', status: 'Active', projectsCount: 5 },
    ],
    suppliers: [
        { id: '1', name: 'Emirates Steel', contactPerson: 'Ahmed Al Mansoori', email: 'sales@emiratessteel.com', phone: '+971 2 555 1111', materials: ['GI Sheets'], rating: 5, status: 'Active', trn: '100012345678901' },
    ],
    inquiries: [
        { id: '1', inquiryNo: 'INQ-2024-001', customer: 'EMAAR Properties', projectName: 'Dubai Hills Mall', date: '2024-03-15', status: 'New', itemsCount: 145, attachments: 3 },
    ],
    quotations: [
        { id: '1', quoteNo: 'QT-2024-001', inquiryRef: 'INQ-2024-001', customer: 'EMAAR Properties', project: 'Dubai Hills Mall', amount: 450000.00, date: '2024-03-20', status: 'Sent', validUntil: '2024-04-20' },
    ],
    materials: [
        { id: '1', code: 'GI-0.8', name: 'GI Sheet 0.8mm', category: 'Raw Metal', stock: 450, unit: 'Sheets', minStock: 100, price: 125.00, supplier: 'Emirates Steel', lastRestock: '2024-03-01' },
    ]
};

// LocalStorage Keys
const KEYS = {
    CUSTOMERS: 'ac_duct_customers',
    SUPPLIERS: 'ac_duct_suppliers',
    INQUIRIES: 'ac_duct_inquiries',
    QUOTATIONS: 'ac_duct_quotations',
    MATERIALS: 'ac_duct_materials',
};

// Helpers
const get = <T>(key: string, initial: T[]): T[] => {
    const stored = localStorage.getItem(key);
    if (!stored) {
        localStorage.setItem(key, JSON.stringify(initial));
        return initial;
    }
    return JSON.parse(stored);
};

const set = (key: string, data: any[]) => {
    localStorage.setItem(key, JSON.stringify(data));
};

// DB API
export const MockDB = {
    // Customers
    getCustomers: () => get<Customer>(KEYS.CUSTOMERS, initialData.customers as Customer[]),
    addCustomer: (item: Omit<Customer, 'id'>) => {
        const items = get<Customer>(KEYS.CUSTOMERS, initialData.customers as Customer[]);
        const newItem = { ...item, id: uuidv4() };
        set(KEYS.CUSTOMERS, [newItem, ...items]);
        return newItem;
    },
    updateCustomer: (id: string, updates: Partial<Customer>) => {
        const items = get<Customer>(KEYS.CUSTOMERS, initialData.customers as Customer[]);
        const newItems = items.map(i => i.id === id ? { ...i, ...updates } : i);
        set(KEYS.CUSTOMERS, newItems);
        return newItems.find(i => i.id === id);
    },
    deleteCustomer: (id: string) => {
        const items = get<Customer>(KEYS.CUSTOMERS, initialData.customers as Customer[]);
        set(KEYS.CUSTOMERS, items.filter(i => i.id !== id));
    },

    // Suppliers
    getSuppliers: () => get<Supplier>(KEYS.SUPPLIERS, initialData.suppliers as Supplier[]),
    addSupplier: (item: Omit<Supplier, 'id'>) => {
        const items = get<Supplier>(KEYS.SUPPLIERS, initialData.suppliers as Supplier[]);
        const newItem = { ...item, id: uuidv4() };
        set(KEYS.SUPPLIERS, [newItem, ...items]);
        return newItem;
    },
    updateSupplier: (id: string, updates: Partial<Supplier>) => {
        const items = get<Supplier>(KEYS.SUPPLIERS, initialData.suppliers as Supplier[]);
        const newItems = items.map(i => i.id === id ? { ...i, ...updates } : i);
        set(KEYS.SUPPLIERS, newItems);
    },
    deleteSupplier: (id: string) => {
        const items = get<Supplier>(KEYS.SUPPLIERS, initialData.suppliers as Supplier[]);
        set(KEYS.SUPPLIERS, items.filter(i => i.id !== id));
    },

    // Inquiries
    getInquiries: () => get<Inquiry>(KEYS.INQUIRIES, initialData.inquiries as Inquiry[]),
    addInquiry: (item: Omit<Inquiry, 'id'>) => {
        const items = get<Inquiry>(KEYS.INQUIRIES, initialData.inquiries as Inquiry[]);
        const newItem = { ...item, id: uuidv4() };
        set(KEYS.INQUIRIES, [newItem, ...items]);
        return newItem;
    },
    deleteInquiry: (id: string) => {
        const items = get<Inquiry>(KEYS.INQUIRIES, initialData.inquiries as Inquiry[]);
        set(KEYS.INQUIRIES, items.filter(i => i.id !== id));
    },

    // Quotations
    getQuotations: () => get<Quotation>(KEYS.QUOTATIONS, initialData.quotations as Quotation[]),
    addQuotation: (item: Omit<Quotation, 'id'>) => {
        const items = get<Quotation>(KEYS.QUOTATIONS, initialData.quotations as Quotation[]);
        const newItem = { ...item, id: uuidv4() };
        set(KEYS.QUOTATIONS, [newItem, ...items]);
        return newItem;
    },
    deleteQuotation: (id: string) => {
        const items = get<Quotation>(KEYS.QUOTATIONS, initialData.quotations as Quotation[]);
        set(KEYS.QUOTATIONS, items.filter(i => i.id !== id));
    },

    // Materials
    getMaterials: () => get<Material>(KEYS.MATERIALS, initialData.materials as Material[]),
    addMaterial: (item: Omit<Material, 'id'>) => {
        const items = get<Material>(KEYS.MATERIALS, initialData.materials as Material[]);
        const newItem = { ...item, id: uuidv4() };
        set(KEYS.MATERIALS, [newItem, ...items]);
        return newItem;
    },
    deleteMaterial: (id: string) => {
        const items = get<Material>(KEYS.MATERIALS, initialData.materials as Material[]);
        set(KEYS.MATERIALS, items.filter(i => i.id !== id));
    },
};
