"use client";
import React from "react";

import { render, screen } from "@testing-library/react";
import CitiesList from "./CitiesList";
import { useSelector } from "react-redux";

jest.mock("@/components/CityCard", () => {
  // eslint-disable-next-line react/display-name
  return ({ city }) => <div data-testid="city-card">{city.name}</div>;
});

jest.mock("react-redux", () => ({
  useSelector: jest.fn(),
}));

describe("CitiesList", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("check if 'No cities found' appear, if list is empty", () => {
    useSelector.mockReturnValue([]);
    render(<CitiesList />);
    expect(screen.getByText(/no cities found/i)).toBeInTheDocument();
  });

  test("render cities if they exist", () => {
    const mockCities = [
      { id: 1, name: "Kyiv" },
      { id: 2, name: "Lviv" },
    ];
    useSelector.mockReturnValue(mockCities);

    render(<CitiesList />);
    expect(screen.getAllByTestId("city-card")).toHaveLength(2);
    expect(screen.getByText("Kyiv")).toBeInTheDocument();
    expect(screen.getByText("Lviv")).toBeInTheDocument();
  });
});
