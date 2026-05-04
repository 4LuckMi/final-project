import {
    createContext,
    useContext,
    useState,
    useCallback,
    type ReactNode,
} from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export type RoleAdmin = "ROLE_SUPERADMIN" | "ROLE_ADMIN" | "ROLE_CLIENT";

export interface TalentItem {
    id: number;
    name: string;
    description: string;
    hourlyRate: number;
    category: string;
    genre: string;
    imageUrl: string | null;
    orders: any[];
    schedules: any[];
    deleted: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface TalentRequest {
    name: string;
    description: string;
    hourlyRate: number;
    category: string;
    genre: string;
}

export interface BookingItem {
    id: number;
    userId: number;
    clientName: string;
    talentId: number;
    talentName: string;
    scheduleId: number | null;
    purpose: string;
    orderDate: string;
    location: string;
    totalPrice: number;
    status: string;
}

export interface TransactionItem {
    id: string;
    bookingId: number;
    midtransOrderId: string;
    midtransTransactionId: string;
    paymentType: string | null;
    transactionStatus: string;
    grossAmount: number;
    vaNumber: string | null;
    bank: string | null;
    redirectUrl: string;
    pdfUrl: string | null;
    createdAt: string;
}

export interface UserItem {
    id: number;
    username: string;
    email: string;
    phoneNumber: string;
    role: RoleAdmin;
    deleted: boolean;
    profileResponse: null;
    orders: null;
    createdAt: string;
    updatedAt: string;
}

export interface UserCreateRequest {
    userName: string;
    email: string;
    phoneNumber: string;
    password: string;
    role: RoleAdmin;
    profileRequest: null;
}

export interface ScheduleItem {
    id: number;
    talentId: number;
    talentName: string;
    date: string;
    startTime: string;
    endTime: string;
    scheduleStatus: string;
}

export interface ScheduleRequest {
    talentId: number;
    date: string;
    startTime: string;
    endTime: string;
    status: string;
}

// ─── Seed Data ────────────────────────────────────────────────────────────────

const SEED_TALENTS: TalentItem[] = [
    { id: 1, name: "Rizky Febian", description: "Penyanyi pop berbakat asal Bandung dengan suara khas dan ratusan penghargaan.", hourlyRate: 5000000, category: "SOLO", genre: "POP", imageUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=200", orders: [], schedules: [], deleted: false, createdAt: "2024-01-01", updatedAt: "2024-01-01" },
    { id: 2, name: "Sheila on 7", description: "Band legendaris Indonesia dengan hits timeless selama dua dekade.", hourlyRate: 12000000, category: "GROUP", genre: "POP", imageUrl: "https://images.unsplash.com/photo-1511735111819-9a3efd16269a?w=200", orders: [], schedules: [], deleted: false, createdAt: "2024-01-02", updatedAt: "2024-01-02" },
    { id: 3, name: "Reality Club", description: "Band indie pop modern dengan aransemen unik dan lirik yang dalam.", hourlyRate: 8000000, category: "GROUP", genre: "POP", imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200", orders: [], schedules: [], deleted: false, createdAt: "2024-01-03", updatedAt: "2024-01-03" },
    { id: 4, name: "Dira Sugandi", description: "Vocalist jazz ternama dengan teknik vokal international standard.", hourlyRate: 9000000, category: "SOLO", genre: "JAZZ", imageUrl: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=200", orders: [], schedules: [], deleted: false, createdAt: "2024-01-04", updatedAt: "2024-01-04" },
    { id: 5, name: "Nidji", description: "Band rock populer Indonesia dengan energi panggung yang luar biasa.", hourlyRate: 11000000, category: "GROUP", genre: "ROCK", imageUrl: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=200", orders: [], schedules: [], deleted: false, createdAt: "2024-01-05", updatedAt: "2024-01-05" },
    { id: 6, name: "DJ Yasmin", description: "DJ elektronik profesional spesialis corporate event dan gala dinner.", hourlyRate: 7000000, category: "SOLO", genre: "ELECTRONIC", imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200", orders: [], schedules: [], deleted: false, createdAt: "2024-01-06", updatedAt: "2024-01-06" },
];

const SEED_BOOKINGS: BookingItem[] = [
    { id: 1, userId: 10, clientName: "PT Teknologi Maju", talentId: 1, talentName: "Rizky Febian", scheduleId: null, purpose: "Gathering Tahunan 2024", orderDate: "2024-03-15", location: "Jakarta Convention Center", totalPrice: 5000000, status: "CONFIRMED" },
    { id: 2, userId: 11, clientName: "Wedding Organizer Indo", talentId: 2, talentName: "Sheila on 7", scheduleId: null, purpose: "Resepsi Pernikahan Andin & Reza", orderDate: "2024-04-20", location: "Ballroom Hotel Mulia, Jakarta", totalPrice: 12000000, status: "WAITING PAYMENT" },
    { id: 3, userId: 12, clientName: "CV Kreatif Digital", talentId: 3, talentName: "Reality Club", scheduleId: null, purpose: "Festival Musik Kampus", orderDate: "2024-05-10", location: "Lapangan Parkir Timur UI, Depok", totalPrice: 8000000, status: "PENDING" },
    { id: 4, userId: 10, clientName: "PT Teknologi Maju", talentId: 4, talentName: "Dira Sugandi", scheduleId: null, purpose: "Gala Dinner Quarter 2", orderDate: "2024-06-01", location: "Gran Melia Hotel, Jakarta", totalPrice: 9000000, status: "REJECTED" },
    { id: 5, userId: 13, clientName: "Yayasan Seni Nusantara", talentId: 5, talentName: "Nidji", scheduleId: null, purpose: "Konser Amal Peduli Lingkungan", orderDate: "2024-07-17", location: "Istora Senayan, Jakarta", totalPrice: 11000000, status: "PENDING" },
];

const SEED_TRANSACTIONS: TransactionItem[] = [
    { id: "TRX-001", bookingId: 1, midtransOrderId: "ORDER-001", midtransTransactionId: "MID-001", paymentType: "bank_transfer", transactionStatus: "settlement", grossAmount: 5000000, vaNumber: "8277001234567890", bank: "bca", redirectUrl: "", pdfUrl: null, createdAt: "2024-03-10 09:30:00" },
    { id: "TRX-002", bookingId: 2, midtransOrderId: "ORDER-002", midtransTransactionId: "MID-002", paymentType: "bank_transfer", transactionStatus: "pending", grossAmount: 12000000, vaNumber: "8277009876543210", bank: "mandiri", redirectUrl: "", pdfUrl: null, createdAt: "2024-04-15 14:20:00" },
    { id: "TRX-003", bookingId: 5, midtransOrderId: "ORDER-003", midtransTransactionId: "MID-003", paymentType: "gopay", transactionStatus: "settlement", grossAmount: 11000000, vaNumber: null, bank: null, redirectUrl: "", pdfUrl: null, createdAt: "2024-07-12 11:00:00" },
];

const SEED_ADMINS: UserItem[] = [
    { id: 1, username: "superadmin", email: "superadmin@eventtune.id", phoneNumber: "08111234567", role: "ROLE_SUPERADMIN", deleted: false, profileResponse: null, orders: null, createdAt: "2024-01-01", updatedAt: "2024-01-01" },
    { id: 2, username: "admin", email: "admin@eventtune.id", phoneNumber: "08119876543", role: "ROLE_ADMIN", deleted: false, profileResponse: null, orders: null, createdAt: "2024-01-02", updatedAt: "2024-01-02" },
    { id: 3, username: "staff_budi", email: "budi@eventtune.id", phoneNumber: "08987654321", role: "ROLE_ADMIN", deleted: false, profileResponse: null, orders: null, createdAt: "2024-02-01", updatedAt: "2024-02-01" },
];

const SEED_CLIENTS: UserItem[] = [
    { id: 10, username: "pt_tekmaju", email: "contact@tekmaju.com", phoneNumber: "021555666", role: "ROLE_CLIENT", deleted: false, profileResponse: null, orders: null, createdAt: "2023-01-10", updatedAt: "2023-01-10" },
    { id: 11, username: "wo_indo", email: "hello@woindo.com", phoneNumber: "08123456789", role: "ROLE_CLIENT", deleted: false, profileResponse: null, orders: null, createdAt: "2023-03-15", updatedAt: "2023-03-15" },
    { id: 12, username: "cv_kreatif", email: "info@kreatif.id", phoneNumber: "08198765432", role: "ROLE_CLIENT", deleted: false, profileResponse: null, orders: null, createdAt: "2023-05-20", updatedAt: "2023-05-20" },
    { id: 13, username: "yayasan_seni", email: "seni@nusantara.org", phoneNumber: "02145678901", role: "ROLE_CLIENT", deleted: false, profileResponse: null, orders: null, createdAt: "2023-08-01", updatedAt: "2023-08-01" },
];

const SEED_SCHEDULES: ScheduleItem[] = [
    { id: 1, talentId: 1, talentName: "Rizky Febian", date: "2024-08-10", startTime: "00:00", endTime: "23:59", scheduleStatus: "OFF" },
    { id: 2, talentId: 2, talentName: "Sheila on 7", date: "2024-09-05", startTime: "00:00", endTime: "23:59", scheduleStatus: "OFF" },
];

// ─── Context Type ─────────────────────────────────────────────────────────────

interface AppContextType {
    // Talent
    talents: TalentItem[];
    talentLoading: boolean;
    fetchTalents: (opts?: { genre?: string; category?: string; search?: string }) => void;
    createTalent: (data: TalentRequest) => void;
    updateTalent: (id: number, data: TalentRequest) => void;
    deleteTalent: (id: number) => void;

    // Booking
    bookings: BookingItem[];
    bookingLoading: boolean;
    fetchBookings: (opts?: { status?: string }) => void;
    updateBookingStatus: (id: number, status: "ACCEPTED" | "REJECTED") => void;

    // Transaction
    transactions: TransactionItem[];
    transactionLoading: boolean;
    fetchTransactions: (opts?: { status?: string }) => void;

    // Admin Users
    adminUsers: UserItem[];
    adminLoading: boolean;
    fetchAdmins: () => void;
    createAdmin: (data: UserCreateRequest) => void;
    updateAdmin: (id: number, data: Partial<UserCreateRequest>) => void;
    deleteAdmin: (id: number) => void;

    // Client Users
    clientUsers: UserItem[];
    clientLoading: boolean;
    fetchClients: () => void;
    deleteClient: (id: number) => void;

    // Schedules
    schedules: ScheduleItem[];
    scheduleLoading: boolean;
    fetchSchedules: (talentId: number) => void;
    addSchedule: (data: ScheduleRequest) => void;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AppContext = createContext<AppContextType | null>(null);

let _talentIdSeq = SEED_TALENTS.length + 1;
let _adminIdSeq = SEED_ADMINS.length + 1;
let _scheduleIdSeq = SEED_SCHEDULES.length + 1;

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AppProvider({ children }: { children: ReactNode }) {
    // ── Talent State ──────────────────────────────────────────────────────────
    const [talentsData, setTalentsData] = useState<TalentItem[]>(SEED_TALENTS);
    const [talents, setTalents] = useState<TalentItem[]>(SEED_TALENTS);
    const [talentLoading, setTalentLoading] = useState(false);

    const fetchTalents = useCallback(
        (opts?: { genre?: string; category?: string; search?: string }) => {
            setTalentLoading(true);
            setTimeout(() => {
                let result = talentsData.filter((t) => !t.deleted);
                if (opts?.genre) result = result.filter((t) => t.genre === opts.genre);
                if (opts?.category) result = result.filter((t) => t.category === opts.category);
                if (opts?.search) result = result.filter((t) => t.name.toLowerCase().includes(opts.search!.toLowerCase()));
                setTalents(result);
                setTalentLoading(false);
            }, 300);
        },
        [talentsData]
    );

    const createTalent = useCallback((data: TalentRequest) => {
        const newItem: TalentItem = {
            id: _talentIdSeq++,
            ...data,
            imageUrl: null,
            orders: [],
            schedules: [],
            deleted: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        setTalentsData((prev) => [...prev, newItem]);
        setTalents((prev) => [...prev, newItem]);
    }, []);

    const updateTalent = useCallback((id: number, data: TalentRequest) => {
        const updated = (prev: TalentItem[]) =>
            prev.map((t) => t.id === id ? { ...t, ...data, updatedAt: new Date().toISOString() } : t);
        setTalentsData(updated);
        setTalents(updated);
    }, []);

    const deleteTalent = useCallback((id: number) => {
        setTalentsData((prev) => prev.map((t) => t.id === id ? { ...t, deleted: true } : t));
        setTalents((prev) => prev.filter((t) => t.id !== id));
    }, []);

    // ── Booking State ─────────────────────────────────────────────────────────
    const [bookingsData, setBookingsData] = useState<BookingItem[]>(SEED_BOOKINGS);
    const [bookings, setBookings] = useState<BookingItem[]>(SEED_BOOKINGS);
    const [bookingLoading, setBookingLoading] = useState(false);

    const fetchBookings = useCallback(
        (opts?: { status?: string }) => {
            setBookingLoading(true);
            setTimeout(() => {
                let result = [...bookingsData];
                if (opts?.status) result = result.filter((b) => b.status === opts.status);
                setBookings(result);
                setBookingLoading(false);
            }, 300);
        },
        [bookingsData]
    );

    const updateBookingStatus = useCallback((id: number, status: "ACCEPTED" | "REJECTED") => {
        const newStatus = status === "ACCEPTED" ? "WAITING PAYMENT" : "REJECTED";
        const updated = (prev: BookingItem[]) =>
            prev.map((b) => b.id === id ? { ...b, status: newStatus } : b);
        setBookingsData(updated);
        setBookings(updated);
    }, []);

    // ── Transaction State ─────────────────────────────────────────────────────
    const [transactionsData] = useState<TransactionItem[]>(SEED_TRANSACTIONS);
    const [transactions, setTransactions] = useState<TransactionItem[]>(SEED_TRANSACTIONS);
    const [transactionLoading, setTransactionLoading] = useState(false);

    const fetchTransactions = useCallback(
        (opts?: { status?: string }) => {
            setTransactionLoading(true);
            setTimeout(() => {
                let result = [...transactionsData];
                if (opts?.status) {
                    const s = opts.status.toLowerCase();
                    result = result.filter((t) => {
                        if (s === "pending") return t.transactionStatus === "pending";
                        if (s === "paid") return t.transactionStatus === "settlement" || t.transactionStatus === "capture";
                        if (s === "failed") return t.transactionStatus === "expire" || t.transactionStatus === "cancel";
                        return true;
                    });
                }
                setTransactions(result);
                setTransactionLoading(false);
            }, 300);
        },
        [transactionsData]
    );

    // ── Admin Users State ─────────────────────────────────────────────────────
    const [adminData, setAdminData] = useState<UserItem[]>(SEED_ADMINS);
    const [adminUsers, setAdminUsers] = useState<UserItem[]>(SEED_ADMINS);
    const [adminLoading, setAdminLoading] = useState(false);

    const fetchAdmins = useCallback(() => {
        setAdminLoading(true);
        setTimeout(() => {
            setAdminUsers(adminData.filter((u) => !u.deleted));
            setAdminLoading(false);
        }, 200);
    }, [adminData]);

    const createAdmin = useCallback((data: UserCreateRequest) => {
        const newUser: UserItem = {
            id: _adminIdSeq++,
            username: data.userName,
            email: data.email,
            phoneNumber: data.phoneNumber,
            role: data.role,
            deleted: false,
            profileResponse: null,
            orders: null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        setAdminData((prev) => [...prev, newUser]);
        setAdminUsers((prev) => [...prev, newUser]);
    }, []);

    const updateAdmin = useCallback((id: number, data: Partial<UserCreateRequest>) => {
        const updated = (prev: UserItem[]) =>
            prev.map((u) =>
                u.id === id
                    ? { ...u, username: data.userName ?? u.username, email: data.email ?? u.email, phoneNumber: data.phoneNumber ?? u.phoneNumber, role: data.role ?? u.role, updatedAt: new Date().toISOString() }
                    : u
            );
        setAdminData(updated);
        setAdminUsers(updated);
    }, []);

    const deleteAdmin = useCallback((id: number) => {
        setAdminData((prev) => prev.map((u) => u.id === id ? { ...u, deleted: true } : u));
        setAdminUsers((prev) => prev.filter((u) => u.id !== id));
    }, []);

    // ── Client Users State ────────────────────────────────────────────────────
    const [clientData, setClientData] = useState<UserItem[]>(SEED_CLIENTS);
    const [clientUsers, setClientUsers] = useState<UserItem[]>(SEED_CLIENTS);
    const [clientLoading, setClientLoading] = useState(false);

    const fetchClients = useCallback(() => {
        setClientLoading(true);
        setTimeout(() => {
            setClientUsers(clientData.filter((u) => !u.deleted));
            setClientLoading(false);
        }, 200);
    }, [clientData]);

    const deleteClient = useCallback((id: number) => {
        setClientData((prev) => prev.map((u) => u.id === id ? { ...u, deleted: true } : u));
        setClientUsers((prev) => prev.filter((u) => u.id !== id));
    }, []);

    // ── Schedule State ────────────────────────────────────────────────────────
    const [schedulesData, setSchedulesData] = useState<ScheduleItem[]>(SEED_SCHEDULES);
    const [schedules, setSchedules] = useState<ScheduleItem[]>([]);
    const [scheduleLoading, setScheduleLoading] = useState(false);

    const fetchSchedules = useCallback(
        (talentId: number) => {
            setScheduleLoading(true);
            setTimeout(() => {
                setSchedules(schedulesData.filter((s) => s.talentId === talentId));
                setScheduleLoading(false);
            }, 200);
        },
        [schedulesData]
    );

    const addSchedule = useCallback((data: ScheduleRequest) => {
        const talent = talentsData.find((t) => t.id === data.talentId);
        const newSchedule: ScheduleItem = {
            id: _scheduleIdSeq++,
            talentId: data.talentId,
            talentName: talent?.name ?? "Unknown",
            date: data.date,
            startTime: data.startTime,
            endTime: data.endTime,
            scheduleStatus: data.status || "OFF",
        };
        setSchedulesData((prev) => [...prev, newSchedule]);
    }, [talentsData]);

    return (
        <AppContext.Provider
            value={{
                // Talent
                talents,
                talentLoading,
                fetchTalents,
                createTalent,
                updateTalent,
                deleteTalent,
                // Booking
                bookings,
                bookingLoading,
                fetchBookings,
                updateBookingStatus,
                // Transaction
                transactions,
                transactionLoading,
                fetchTransactions,
                // Admin Users
                adminUsers,
                adminLoading,
                fetchAdmins,
                createAdmin,
                updateAdmin,
                deleteAdmin,
                // Client Users
                clientUsers,
                clientLoading,
                fetchClients,
                deleteClient,
                // Schedules
                schedules,
                scheduleLoading,
                fetchSchedules,
                addSchedule,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useApp(): AppContextType {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
    return ctx;
}
