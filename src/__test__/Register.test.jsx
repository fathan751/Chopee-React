// src/__test__/RegisterPage.test.jsx
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import axios from "axios";
import RegisterPage from "@/pages/RegisterPage";
import { BrowserRouter } from "react-router-dom";

jest.mock("axios");
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => jest.fn(),
}));

const renderWithRouter = (ui) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

describe("RegisterPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("menampilkan error jika password dan confirm password tidak cocok", async () => {
    renderWithRouter(<RegisterPage />);

    fireEvent.change(screen.getByPlaceholderText(/Full Name/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Enter Your Password here/i), {
      target: { value: "12345" },
    });
    fireEvent.change(screen.getAllByPlaceholderText(/Enter Your Password here/i)[1], {
      target: { value: "abcde" },
    });

    fireEvent.click(screen.getByRole("button", { name: /register/i }));

    expect(await screen.findByText(/Password tidak cocok!/i)).toBeInTheDocument();
  });

  it("menampilkan toast sukses saat registrasi berhasil", async () => {
    axios.post.mockResolvedValueOnce({ data: { token: "12345" } });

    renderWithRouter(<RegisterPage />);

    fireEvent.change(screen.getByPlaceholderText(/Full Name/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Enter Your Password here/i), {
      target: { value: "12345" },
    });
    fireEvent.change(screen.getAllByPlaceholderText(/Enter Your Password here/i)[1], {
      target: { value: "12345" },
    });

    fireEvent.click(screen.getByRole("button", { name: /register/i }));

    expect(await screen.findByText(/Registrasi berhasil!/i)).toBeInTheDocument();
  });

  it("menampilkan toast error saat registrasi gagal", async () => {
    axios.post.mockRejectedValueOnce({
      response: { data: { error: "Email sudah digunakan" } },
    });

    renderWithRouter(<RegisterPage />);

    fireEvent.change(screen.getByPlaceholderText(/Full Name/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/Enter Your Password here/i), {
      target: { value: "12345" },
    });
    fireEvent.change(screen.getAllByPlaceholderText(/Enter Your Password here/i)[1], {
      target: { value: "12345" },
    });

    fireEvent.click(screen.getByRole("button", { name: /register/i }));

    expect(await screen.findByText(/Email sudah digunakan/i)).toBeInTheDocument();
  });
});
