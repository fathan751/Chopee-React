// src/__test__/HighlyRec.test.jsx
import { render, screen, waitFor } from "@testing-library/react";
import HighlyRec from "@/components/container/HighlyRec";
import React from "react";
import axios from "axios";

// Mock axios supaya nggak request beneran
jest.mock("axios");

// Mock CardStar supaya simple
jest.mock("../components/card/CardStar", () => ({ image, title, context, review, star, rating }) => (
  <div data-testid="card-star">
    <p>{title}</p>
    <p>{context}</p>
    <p>{review}</p>
    <p>{star}</p>
    <p>{rating}</p>
    <img src={image} alt={title} />
  </div>
));

describe("HighlyRec Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("menampilkan judul dan deskripsi", async () => {
    axios.get.mockResolvedValueOnce({ data: [] });

    render(<HighlyRec />);

    expect(screen.getByText("Highly Recommended")).toBeInTheDocument();
    expect(screen.getByText("Curated restaurants for you to try!")).toBeInTheDocument();
    expect(screen.getByText("See More >")).toBeInTheDocument();
  });

  test("menampilkan data dari API menggunakan CardStar", async () => {
    const mockData = [
      { id: 1, image: "img1.jpg", title: "Rest 1", context: "Desc 1", review: "100 Reviews", star: "⭐⭐⭐⭐", rating: 4.5 },
      { id: 2, image: "img2.jpg", title: "Rest 2", context: "Desc 2", review: "50 Reviews", star: "⭐⭐⭐", rating: 3.8 },
    ];

    axios.get.mockResolvedValueOnce({ data: mockData });

    render(<HighlyRec />);

    await waitFor(() => {
      expect(screen.getAllByTestId("card-star")).toHaveLength(2);
      expect(screen.getByText("Rest 1")).toBeInTheDocument();
      expect(screen.getByText("Rest 2")).toBeInTheDocument();
    });
  });

  test("menampilkan tombol 'See more' di mobile view", async () => {
    axios.get.mockResolvedValueOnce({ data: [] });

    render(<HighlyRec />);

    expect(screen.getByText("See more")).toBeInTheDocument();
  });
});
