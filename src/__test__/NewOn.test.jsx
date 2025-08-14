// src/__tests__/NewOn.test.jsx
import React from "react";
import { render, screen } from "@testing-library/react";
import NewOn from "../components/NewOn";

describe("NewOn Component", () => {
  test("menampilkan judul dan deskripsi", () => {
    render(<NewOn />);

    expect(screen.getByText("New on Chope")).toBeInTheDocument();
    expect(
      screen.getByText("Newly-listed restaurants you don't want to miss")
    ).toBeInTheDocument();
  });

  test("menampilkan link See More versi desktop", () => {
    render(<NewOn />);
    expect(screen.getByText("See More >")).toBeInTheDocument();
  });

  test("menampilkan semua restoran sesuai data statis", () => {
    const restaurantNames = [
      "Toku Teppanyaki",
      "San Marco Italian Restaurant",
      "Nekad Papa",
      "Kai Jin Sui San (Concourse Alam Sutera)",
      "TANTA Resto & Lounge (Plaza Senayan)",
      "Ishigamaya Hamburg (Central Park)",
      "Ishigamaya Hamburg (Summarecon Mall Serpong)",
      "The J.J.A ( The St. Regis Jakarta)",
      "The Bel Étage (St. Regis Jakarta)",
      "The Drawing Room ( The St. Regis Jakarta)",
    ];

    render(<NewOn />);

    restaurantNames.forEach((name) => {
      expect(screen.getByText(name)).toBeInTheDocument();
    });
  });

  test("jumlah item restoran sesuai", () => {
    render(<NewOn />);
    const items = screen.getAllByRole("heading", { level: 1 });
    // heading pertama adalah judul utama
    expect(items.length).toBeGreaterThanOrEqual(11);
  });

  test("menampilkan tombol See more versi mobile", () => {
    render(<NewOn />);
    expect(screen.getByText("See more")).toBeInTheDocument();
  });
});
