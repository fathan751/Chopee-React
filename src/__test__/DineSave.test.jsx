// src/__test__/DiscoverRest.test.jsx
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import axios from "axios";
import DiscoverRest from "@/components/container/DiscoverRest";
import React from "react";

// Mock axios supaya tidak request beneran
jest.mock("axios");

// Mock CardNoStar biar tes lebih ringan
jest.mock("../components/card/CardNoStar", () => ({ image, title, context }) => (
  <div data-testid="card-no-star">
    <p>{title}</p>
    <p>{context}</p>
    <img src={image} alt={title} />
  </div>
));

describe("DiscoverRest Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("render judul dan deskripsi", async () => {
    axios.get.mockResolvedValueOnce({ data: [] });

    render(<DiscoverRest />);

    expect(screen.getByText("Discover restaurants")).toBeInTheDocument();
    expect(
      screen.getByText("Seasonal campaigns and trending restaurants!")
    ).toBeInTheDocument();
    expect(screen.getByText("See More >")).toBeInTheDocument();
  });

  test("fetch data dari API dan render CardNoStar", async () => {
    const mockData = [
      { id: 1, image: "img1.jpg", title: "Rest A", context: "Desc A" },
      { id: 2, image: "img2.jpg", title: "Rest B", context: "Desc B" },
    ];

    axios.get.mockResolvedValueOnce({ data: mockData });

    render(<DiscoverRest />);

    await waitFor(() => {
      expect(screen.getAllByTestId("card-no-star")).toHaveLength(2);
      expect(screen.getByText("Rest A")).toBeInTheDocument();
      expect(screen.getByText("Rest B")).toBeInTheDocument();
    });
  });

  test("scrollLeft dan scrollRight dipanggil saat klik tombol", async () => {
    axios.get.mockResolvedValueOnce({ data: [] });

    render(<DiscoverRest />);

    const scrollContainer = document.querySelector("[ref]");

    // Mock scrollBy
    scrollContainer.scrollBy = jest.fn();

    const leftButton = screen.getByText("<");
    const rightButton = screen.getByText(">");

    fireEvent.click(leftButton);
    expect(scrollContainer.scrollBy).toHaveBeenCalledWith({
      left: -500,
      behavior: "smooth",
    });

    fireEvent.click(rightButton);
    expect(scrollContainer.scrollBy).toHaveBeenCalledWith({
      left: 500,
      behavior: "smooth",
    });
  });

  test("render tombol 'See more' versi mobile", async () => {
    axios.get.mockResolvedValueOnce({ data: [] });

    render(<DiscoverRest />);

    expect(screen.getByText("See more")).toBeInTheDocument();
  });
});
