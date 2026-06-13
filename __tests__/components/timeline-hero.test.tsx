import { render, screen, fireEvent } from "@testing-library/react";
import { TimelineHero } from "@/components/timeline-hero";

jest.mock("lucide-react", () => ({
  ArrowUpRight: () => <span data-testid="arrow-up-right-icon" />,
}));

describe("TimelineHero", () => {
  it("renders the section label", () => {
    render(<TimelineHero />);
    expect(screen.getByText("Linha do Tempo")).toBeInTheDocument();
  });

  it("renders the main heading", () => {
    render(<TimelineHero />);
    expect(
      screen.getByText("Fases favoritas da nossa jornada")
    ).toBeInTheDocument();
  });

  it("renders the subtext", () => {
    render(<TimelineHero />);
    expect(
      screen.getByText(
        /Cada momento com você é muito especial para mim/
      )
    ).toBeInTheDocument();
  });

  it("renders the scroll button", () => {
    render(<TimelineHero />);
    const button = screen.getByRole("button");
    expect(button).toBeInTheDocument();
  });

  it("scrolls to events section when button is clicked", () => {
    const scrollIntoViewMock = jest.fn();
    jest
      .spyOn(document, "getElementById")
      .mockReturnValue({ scrollIntoView: scrollIntoViewMock } as any);

    render(<TimelineHero />);
    fireEvent.click(screen.getByRole("button"));

    expect(document.getElementById).toHaveBeenCalledWith("timeline-eventos");
    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: "smooth" });

    jest.restoreAllMocks();
  });
});
