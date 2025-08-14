import React from "react";
import { render, screen } from "@testing-library/react";
import BoxDiscover from "@/components/container/BoxDiscover";
describe("BoxDiscover Component", () => {
  test("render heading Discover and book restaurants", () => {
    render(<BoxDiscover />);
    const heading = screen.getAllByText(/Discover and book restaurants/i);
    expect(heading.length).toBeGreaterThan(0);
  });

  test("render input placeholders (mobile version)", () => {
    render(<BoxDiscover />);
    expect(screen.getAllByPlaceholderText(/Discover your next happy place/i).length).toBeGreaterThan(0);
    expect(screen.getAllByPlaceholderText(/Guests/i).length).toBeGreaterThan(0);
    expect(screen.getAllByPlaceholderText(/Date/i).length).toBeGreaterThan(0);
    expect(screen.getAllByPlaceholderText(/Time/i).length).toBeGreaterThan(0);
  });

  test("render Let's Go button", () => {
    render(<BoxDiscover />);
    const letsGoButtons = screen.getAllByText(/Let.?s Go/i); // match "Let's Go" & "Lets Go"
    expect(letsGoButtons.length).toBeGreaterThan(0);
  });

  test("render search icon", () => {
    render(<BoxDiscover />);
    const searchIcons = screen.getAllByRole("img", { name: "" });
    expect(searchIcons.length).toBeGreaterThan(0);
  });
});
