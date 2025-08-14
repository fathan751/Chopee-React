// src/__test__/DiscoverRest.test.jsx
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import axios from "axios";
import DiscoverRest from "@/components/container/DiscoverRest";

// Mock axios
jest.mock("axios");

// Mock CardNoStar agar tidak render UI asli
jest.mock("../components/card/CardNoStar", () => ({ image, title, context }) => (
  <div data-testid="card">
    <p>{title}</p>
    <p>{context}</p>
    <img src={image} alt={title} />
  </div>
));

describe("DiscoverRest Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("menampilkan data dari API", async () => {
    const mockData = [
      { id: 1, image: "img1.jpg", title: "Rest 1", context: "Desc 1" },
      { id: 2, image: "img2.jpg", title: "Rest 2", context: "Desc 2" },
    ];
    axios.get.mockResolvedValueOnce({ data: mockData });

    render(<DiscoverRest />);

    // Tunggu sampai data tampil
    await waitFor(() => {
      expect(screen.getByText("Rest 1")).toBeInTheDocument();
      expect(screen.getByText("Rest 2")).toBeInTheDocument();
    });
  });

  test("scrollLeft dan scrollRight terpanggil saat tombol diklik", async () => {
    axios.get.mockResolvedValueOnce({ data: [] }); // Tidak perlu data
    render(<DiscoverRest />);

    const scrollMock = jest.fn();
    // Mock scrollRef.current
    Object.defineProperty(HTMLElement.prototype, "scrollBy", {
      value: scrollMock,
      writable: true,
    });

    const leftButton = screen.getByText("<");
    const rightButton = screen.getByText(">");

    fireEvent.click(leftButton);
    expect(scrollMock).toHaveBeenCalledWith({ left: -500, behavior: "smooth" });

    fireEvent.click(rightButton);
    expect(scrollMock).toHaveBeenCalledWith({ left: 500, behavior: "smooth" });
  });
});
