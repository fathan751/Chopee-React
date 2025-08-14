// src/__tests__/HotDining.test.jsx
import { render, screen } from "@testing-library/react";
import HotDining from "../components/HotDining";
import React from "react";

describe("HotDining Component", () => {
  test("menampilkan judul dan deskripsi", () => {
    render(<HotDining />);

    expect(screen.getByText("Hot Dining Spots")).toBeInTheDocument();
    expect(
      screen.getByText("Restaurants people are talking about")
    ).toBeInTheDocument();
    expect(screen.getByText("See More >")).toBeInTheDocument();
  });

  test("menampilkan semua restoran", () => {
    render(<HotDining />);

    const restaurantTitles = [
      "Okuzono Japanese Dining",
      "Asia Restaurant (The Ritz-Carlton Jakarta, Mega Kuningan)",
      "PA.SO.LA Restaurant (The Ritz-Carlton Jakarta, Pacific Place)",
      "Soichiro Irori Style Japanese Steakhouse",
      "Chanba Private Room Grill (Puri)",
    ];

    restaurantTitles.forEach((title) => {
      expect(screen.getByText(title)).toBeInTheDocument();
    });
  });

  test("menampilkan tombol See more untuk mobile", () => {
    render(<HotDining />);

    expect(screen.getByText("See more")).toBeInTheDocument();
  });

  test("menampilkan jumlah item restoran sesuai data statis", () => {
    render(<HotDining />);

    const items = screen.getAllByRole("heading", { level: 1 });
    // 1 heading adalah judul utama, sisanya 5 item restoran
    expect(items.length).toBeGreaterThanOrEqual(6);
  });
});
