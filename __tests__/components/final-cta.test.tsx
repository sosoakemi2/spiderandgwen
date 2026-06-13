import { render, screen, fireEvent } from "@testing-library/react";
import { FinalCta } from "@/components/final-cta";

jest.mock("lucide-react", () => ({
  ArrowRight: () => <span data-testid="arrow-right-icon" />,
}));

describe("FinalCta", () => {
  it("renders the heading text", () => {
    render(<FinalCta />);
    expect(
      screen.getByText("Vamos continuar escrevendo essa história")
    ).toBeInTheDocument();
  });

  it("renders the love message paragraph", () => {
    render(<FinalCta />);
    expect(
      screen.getByText(/Obrigada por ser a mulher da minha vida/)
    ).toBeInTheDocument();
  });

  it("renders the CTA button", () => {
    render(<FinalCta />);
    expect(
      screen.getByRole("button", { name: /Revisitar capítulos/i })
    ).toBeInTheDocument();
  });

  it("renders the footer dedication text", () => {
    render(<FinalCta />);
    expect(
      screen.getByText(/PÁGINA DEDICADA À MINHA PARCEIRA FAVORITA/)
    ).toBeInTheDocument();
  });

  it("scrolls to top when button is clicked", () => {
    const scrollIntoViewMock = jest.fn();
    const mockElement = { scrollIntoView: scrollIntoViewMock };
    jest.spyOn(document, "getElementById").mockReturnValue(mockElement as any);

    render(<FinalCta />);
    fireEvent.click(
      screen.getByRole("button", { name: /Revisitar capítulos/i })
    );

    expect(document.getElementById).toHaveBeenCalledWith("nossa-historia");
    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: "smooth" });

    jest.restoreAllMocks();
  });

  it("handles missing scroll target gracefully", () => {
    jest.spyOn(document, "getElementById").mockReturnValue(null);

    render(<FinalCta />);
    expect(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /Revisitar capítulos/i })
      );
    }).not.toThrow();

    jest.restoreAllMocks();
  });

  it("renders the heart SVG icon", () => {
    const { container } = render(<FinalCta />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });
});
