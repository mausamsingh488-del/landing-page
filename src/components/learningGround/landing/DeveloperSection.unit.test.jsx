import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import DeveloperSection from "./DeveloperSection";
import { MemoryRouter } from "react-router";

vi.mock("../Typewriter", () => ({
  default: () => <span>Practice for the Arena</span>,
}));

vi.spyOn(Math, "random").mockReturnValue(0.5);

describe("DeveloperSection - Unit", () => {
  it("renders section", () => {
    render(
      <MemoryRouter>
        <DeveloperSection />
      </MemoryRouter>
    );

    expect(screen.getByText(/Practice for the Arena/i)).toBeInTheDocument();
  });

  it("renders CTA button", () => {
    render(
      <MemoryRouter>
        <DeveloperSection />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("link", { name: /let's practice/i })
    ).toBeInTheDocument();
  });

  it("renders developer section container", () => {
    render(
      <MemoryRouter>
        <DeveloperSection />
      </MemoryRouter>
    );

    expect(document.querySelector("#developer")).toBeInTheDocument();
  });
});