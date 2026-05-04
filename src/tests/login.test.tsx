import { render, fireEvent, waitFor, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import Swal from "sweetalert2";
import { describe, beforeEach, it, expect, vi } from "vitest";
import LoginComponent from "../pages/admin/login";

// ===== MOCK =====
const mockLogin = vi.fn();
const mockNavigate = vi.fn();

vi.mock("../../store/useAuthStore", () => ({
  useAuthStore: () => ({
    login: mockLogin,
  }),
}));

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<typeof import("react-router-dom")>(
    "react-router-dom"
  );
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock("sweetalert2", () => ({
  default: {
    fire: vi.fn(),
  },
}));

// ===== HELPER =====
const renderComponent = () =>
  render(
    <BrowserRouter>
      <LoginComponent />
    </BrowserRouter>
  );

describe("LoginComponent", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("menampilkan form login", () => {
    renderComponent();

    expect(screen.getByText("EventTune Admin")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Username")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /masuk/i })).toBeInTheDocument();
  });

  it("menampilkan error jika submit tanpa input", async () => {
    renderComponent();

    fireEvent.click(screen.getByRole("button", { name: /masuk/i }));

    expect(
      await screen.findByText(/silakan isi semua kolom/i)
    ).toBeInTheDocument();
  });

  it("memanggil login dan redirect ke dashboard saat sukses", async () => {
    mockLogin.mockResolvedValueOnce(true);

    renderComponent();

    fireEvent.change(screen.getByPlaceholderText("Username"), {
      target: { value: "admin123" },
    });

    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { value: "password123" },
    });

    fireEvent.click(screen.getByRole("button", { name: /masuk/i }));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith({
        usernameOrEmail: "admin123",
        password: "password123",
      });
    });

    expect(mockNavigate).toHaveBeenCalledWith("/dashboard");
  });

  it("menampilkan alert jika login gagal 401/403", async () => {
    mockLogin.mockRejectedValueOnce({
      response: { status: 401 },
    });

    renderComponent();

    fireEvent.change(screen.getByPlaceholderText("Username"), {
      target: { value: "admin" },
    });

    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { value: "salahpassword" },
    });

    fireEvent.click(screen.getByRole("button", { name: /masuk/i }));

    await waitFor(() => {
      expect(Swal.fire).toHaveBeenCalled();
    });
  });

  it("disable button saat loading", async () => {
    mockLogin.mockImplementation(
      () => new Promise((resolve) => setTimeout(resolve, 100))
    );

    renderComponent();

    fireEvent.change(screen.getByPlaceholderText("Username"), {
      target: { value: "admin123" },
    });

    fireEvent.change(screen.getByPlaceholderText("Password"), {
      target: { value: "password123" },
    });

    const button = screen.getByRole("button", { name: /masuk/i });

    fireEvent.click(button);

    expect(button).toBeDisabled();
  });
});