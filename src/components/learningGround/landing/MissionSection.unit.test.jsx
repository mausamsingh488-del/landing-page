import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import MissionSection from "./MissionSection";
import { MemoryRouter } from "react-router";

/* mock Typewriter (if used anywhere globally) */
vi.mock("../Typewriter", () => ({
  default: () => <span>Typewriter</span>,
}));

describe("MissionSection - Unit", () => {
  it("renders mission section structure", () => {
    render(
      <MemoryRouter>
        <MissionSection />
      </MemoryRouter>
    );

expect(screen.getByText(/Our mission is to help you/i)).toBeInTheDocument();
    expect(screen.getByText(/Evolve/i)).toBeInTheDocument();
    expect(screen.getByText(/Join Our Team/i)).toBeInTheDocument();
  });

  it("renders developer credits text", () => {
    render(
      <MemoryRouter>
        <MissionSection />
      </MemoryRouter>
    );

    expect(screen.getByText(/SKy & Sujeet/i)).toBeInTheDocument();
  });

  it("renders CTA button", () => {
    render(
      <MemoryRouter>
        <MissionSection />
      </MemoryRouter>
    );

    expect(screen.getByRole("link", { name: /join our team/i })).toBeInTheDocument();
  });
});