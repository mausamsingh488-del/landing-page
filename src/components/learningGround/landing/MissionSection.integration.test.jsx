import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import MissionSection from "./MissionSection";
import { MemoryRouter } from "react-router";

window.scrollTo = vi.fn();

describe("MissionSection - Integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders bubbles container", () => {
    render(
      <MemoryRouter>
        <MissionSection />
      </MemoryRouter>
    );

    const section = screen.getByText(/Our mission is to help you/i).closest("section");
    expect(section).toBeInTheDocument();

    // bubble container exists (no need to test randomness)
    expect(section.querySelector("div")).toBeTruthy();
  });

  it("renders evolve link correctly", () => {
    render(
      <MemoryRouter>
        <MissionSection />
      </MemoryRouter>
    );

    expect(screen.getByText("Evolve")).toBeInTheDocument();
  });

  it("clicking CTA navigates via link (NavLink)", () => {
    render(
      <MemoryRouter>
        <MissionSection />
      </MemoryRouter>
    );

    const btn = screen.getByRole("link", { name: /join our team/i });
    expect(btn).toHaveAttribute("href", "/join/team");
  });
});