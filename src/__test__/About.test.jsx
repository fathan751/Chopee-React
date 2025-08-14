import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import About from "../components/container/About"; // pastikan path-nya sesuai

describe("About Component", () => {
  test("renders initial content correctly", () => {
    render(<About />);
    
    // Teks utama tampil
    expect(screen.getByText(/About Chope/i)).toBeInTheDocument();

    // Tombol tampil
    expect(screen.getByText(/read more/i)).toBeInTheDocument();

    // Konten tambahan ada tapi hidden
    const hiddenParagraph = screen.getByText(/DISCOVERY MADE EASY/i).closest("p");
    expect(hiddenParagraph).toHaveClass("hidden");
  });

  test("shows additional content when 'read more' is clicked", () => {
    render(<About />);
    const button = screen.getByText(/read more/i);
    fireEvent.click(button);

    const visibleParagraph = screen.getByText(/DISCOVERY MADE EASY/i).closest("p");
    expect(visibleParagraph).toHaveClass("block");
  });

  test("hides additional content when 'read less' is clicked again", () => {
    render(<About />);
    const button = screen.getByText(/read more/i);
    fireEvent.click(button); // buka
    fireEvent.click(screen.getByText(/read less/i)); // tutup

    const hiddenAgain = screen.getByText(/DISCOVERY MADE EASY/i).closest("p");
    expect(hiddenAgain).toHaveClass("hidden");
  });
});
