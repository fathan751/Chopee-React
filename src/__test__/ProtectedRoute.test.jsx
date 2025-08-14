import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import "@testing-library/jest-dom";

// Mock komponen dummy
function LoginPage() {
  return <div>Halaman Login</div>;
}
function SecretPage() {
  return <div>Halaman Rahasia</div>;
}

describe("ProtectedRoute", () => {
  afterEach(() => {
    localStorage.clear();
  });

  test("redirect ke /login jika tidak ada token", () => {
    render(
      <MemoryRouter initialEntries={["/secret"]}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/secret" element={<SecretPage />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Halaman Login")).toBeInTheDocument();
  });

  test("render children jika token ada", () => {
    localStorage.setItem("token", "fakeToken");

    render(
      <MemoryRouter initialEntries={["/secret"]}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/secret" element={<SecretPage />} />
          </Route>
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Halaman Rahasia")).toBeInTheDocument();
  });
});
