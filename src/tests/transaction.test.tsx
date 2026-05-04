import { fireEvent, render, waitFor } from "@testing-library/react";
import Swal from "sweetalert2";
import { vi } from "vitest";
import Transaction from "../pages/admin/transaction";
import * as XLSX from "xlsx";

// ================= MOCK DATA =================
const mockTransactions = [
  {
    id: "TX-1",
    bookingId: 1,
    createdAt: "2024-01-01 10:00:00",
    paymentType: "bank_transfer",
    bank: "bca",
    grossAmount: 500000,
    transactionStatus: "pending",
  },
];

const mockBookings = [
  { id: 1, purpose: "Shooting Iklan", talentId: 10 },
];

const mockTalents = [
  { id: 10, name: "Budi Talent" },
];

// ================= MOCK STORE =================
const fetchTransaction = vi.fn();
const fetchTransactionAll = vi.fn();
const fetchBooking = vi.fn();
const fetchTalent = vi.fn();

vi.mock("../../store/useTransactionStore", () => ({
  useTransactionStore: () => ({
    transactions: mockTransactions,
    fetchTransaction,
    fetchTransactionAll,
    isLoading: false,
    error: null,
  }),
}));

vi.mock("../../store/useBookingStore", () => ({
  useBookingStore: () => ({
    Bookings: mockBookings,
    fetchBooking,
  }),
}));

vi.mock("../../store/useTalentStore", () => ({
  useTalentStore: () => ({
    talents: mockTalents,
    fetchTalent,
  }),
}));

// ================= MOCK EXTERNAL =================
vi.mock("sweetalert2", () => ({
  default: {
    fire: vi.fn(),
  },
}));

vi.mock("xlsx", () => ({
  utils: {
    json_to_sheet: vi.fn(),
    book_new: vi.fn(),
    book_append_sheet: vi.fn(),
  },
  writeFile: vi.fn(),
}));

// ================= TEST =================
describe("Transaction Page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("menampilkan halaman transaksi", () => {
    render(<Transaction />);

    expect(screen.getByText("Transaksi Keuangan")).toBeInTheDocument();
    expect(screen.getByText("Shooting Iklan")).toBeInTheDocument();
    expect(screen.getByText("Budi Talent")).toBeInTheDocument();
    expect(screen.getByText("PENDING")).toBeInTheDocument();
  });

  it("memanggil fetch transaksi saat mount", async () => {
    render(<Transaction />);

    await waitFor(() => {
      expect(fetchTransaction).toHaveBeenCalled();
      expect(fetchBooking).toHaveBeenCalled();
      expect(fetchTalent).toHaveBeenCalled();
    });
  });

  it("filter status memanggil ulang fetchTransaction", async () => {
    render(<Transaction />);

    fireEvent.change(screen.getByRole("combobox", { name: /semua status/i }), {
      target: { value: "PAID" },
    });

    await waitFor(() => {
      expect(fetchTransaction).toHaveBeenCalledTimes(2);
    });
  });

  it("menampilkan empty state jika tidak ada transaksi", () => {
    vi.mocked(fetchTransaction).mockResolvedValueOnce({
      data: [],
      paging: {
        page: 1,
        size: 5,
        totalItems: 0,
        totalPages: 0,
      },
    });

    vi.mock("../../store/useTransactionStore", () => ({
      useTransactionStore: () => ({
        transactions: [],
        fetchTransaction,
        fetchTransactionAll,
        isLoading: false,
        error: null,
      }),
    }));

    render(<Transaction />);

    expect(
      screen.getByText("Tidak ada transaksi ditemukan")
    ).toBeInTheDocument();
  });

  it("export excel gagal jika data kosong", async () => {
    fetchTransactionAll.mockResolvedValueOnce({ data: [] });

    render(<Transaction />);

    fireEvent.click(screen.getByText("export ke excel"));

    await waitFor(() => {
      expect(Swal.fire).toHaveBeenCalledWith({
        icon: "error",
        title: "Oops...",
        text: "Tidak ada data untuk diexport",
      });
    });
  });

  it("export excel berhasil jika data ada", async () => {
    fetchTransactionAll.mockResolvedValueOnce({
      data: mockTransactions,
    });

    render(<Transaction />);

    fireEvent.click(screen.getByText("Export ke Excel"));

    await waitFor(() => {
      expect(XLSX.writeFile).toHaveBeenCalled();
    });
  });

  it("pagination next & previous bekerja", async () => {
    render(<Transaction />);

    fireEvent.click(screen.getByText("Next"));
    fireEvent.click(screen.getByText("Previous"));

    await waitFor(() => {
      expect(fetchTransaction).toHaveBeenCalled();
    });
  });
});