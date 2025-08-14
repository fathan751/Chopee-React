// src/__test__/App.test.jsx
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../App";

// Mock semua halaman
jest.mock("../pages/HomePage", () => () => <div>Home Page</div>);
jest.mock("../pages/LoginPage", () => () => <div>Login Page</div>);
jest.mock("../pages/RegisterPage", () => () => <div>Register Page</div>);
jest.mock("../pages/UserDetailTestimonialsPage", () => () => <div>User Detail Testimonials Page</div>);

// Mock ProtectedRoute agar langsung render children
jest.mock("../components/ProtectedRoute", () => ({ children }) => <>{children}</>);

describe("App routing", () => {
  test("menampilkan HomePage pada route '/'", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText("Home Page")).toBeInTheDocument();
  });

  test("menampilkan LoginPage pada route '/login'", () => {
    render(
      <MemoryRouter initialEntries={["/login"]}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText("Login Page")).toBeInTheDocument();
  });

  test("menampilkan RegisterPage pada route '/register'", () => {
    render(
      <MemoryRouter initialEntries={["/register"]}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText("Register Page")).toBeInTheDocument();
  });

  test("menampilkan UserDetailTestimonialsPage pada route '/user-detail-testimonials/:id'", () => {
    render(
      <MemoryRouter initialEntries={["/user-detail-testimonials/123"]}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByText("User Detail Testimonials Page")).toBeInTheDocument();
  });
});
