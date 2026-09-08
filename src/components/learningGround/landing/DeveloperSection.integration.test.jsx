import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import DeveloperSection from "./DeveloperSection";
import { MemoryRouter } from "react-router";

vi.mock("../Typewriter", () => ({
  default: () => <span>Practice for the Arena</span>,
}));

describe("DeveloperSection - Integration", () => {
  it("renders bubbles container", () => {
    render(
      <MemoryRouter>
        <DeveloperSection />
      </MemoryRouter>
    );

    const section = screen.getByText(/Developer/i).closest("section");

    expect(section).toBeInTheDocument();
    expect(section.querySelectorAll("span").length).toBeGreaterThan(0);
  });

  it("renders practice navigation link", () => {
    render(
      <MemoryRouter>
        <DeveloperSection />
      </MemoryRouter>
    );

    expect(
      screen.getByRole("link", { name: /let's practice/i })
    ).toHaveAttribute("href", "/7problem");
  });
});