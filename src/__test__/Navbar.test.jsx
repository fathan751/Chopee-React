import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Navbar from "../components/Navbar"; // sesuaikan path
import { MemoryRouter } from "react-router-dom";

// Mock useNavigate dari react-router-dom
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => jest.fn(),
}));

describe("Navbar component", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("menampilkan tombol login jika token tidak ada", () => {
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    expect(screen.getByText(/Login/i)).toBeInTheDocument();
  });

  test("menampilkan tombol logout jika token ada", () => {
    localStorage.setItem("token", "fakeToken");
    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );
    expect(screen.getByText(/Logout/i)).toBeInTheDocument();
  });

  test("klik logout menghapus token dan navigasi ke /login", () => {
    localStorage.setItem("token", "fakeToken");
    const navigateMock = jest.fn();
    jest.spyOn(require("react-router-dom"), "useNavigate").mockReturnValue(navigateMock);

    render(
      <MemoryRouter>
        <Navbar />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText(/Logout/i));
    expect(localStorage.getItem("token")).toBeNull();
    expect(navigateMock).toHaveBeenCalledWith("/login");
  });
});
