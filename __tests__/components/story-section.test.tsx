import { render, screen, fireEvent } from "@testing-library/react";
import { StorySection } from "@/components/story-section";

jest.mock("lucide-react", () => ({
  ArrowUpRight: () => <span data-testid="arrow-up-right-icon" />,
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ fill, priority, ...props }: any) => <img {...props} />,
}));

describe("StorySection", () => {
  it("renders the chapter label", () => {
    render(<StorySection />);
    expect(screen.getByText("Capítulo Especial")).toBeInTheDocument();
  });

  it("renders the main heading", () => {
    render(<StorySection />);
    expect(screen.getByText("NOSSA HISTÓRIA")).toBeInTheDocument();
  });

  it("renders the description paragraph", () => {
    render(<StorySection />);
    expect(
      screen.getByText(/Fiz esta landing page para você/)
    ).toBeInTheDocument();
  });

  it("renders the CTA button", () => {
    render(<StorySection />);
    expect(
      screen.getByRole("button", { name: /Ver fases favoritas/i })
    ).toBeInTheDocument();
  });

  it("renders the couple illustration image", () => {
    render(<StorySection />);
    const img = screen.getByAltText("Ilustração do casal");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/images/couple.png");
  });

  it("scrolls to timeline when button is clicked", () => {
    const scrollIntoViewMock = jest.fn();
    jest
      .spyOn(document, "getElementById")
      .mockReturnValue({ scrollIntoView: scrollIntoViewMock } as any);

    render(<StorySection />);
    fireEvent.click(
      screen.getByRole("button", { name: /Ver fases favoritas/i })
    );

    expect(document.getElementById).toHaveBeenCalledWith("linha-do-tempo");
    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: "smooth" });

    jest.restoreAllMocks();
  });

  it("handles missing scroll target gracefully", () => {
    jest.spyOn(document, "getElementById").mockReturnValue(null);

    render(<StorySection />);
    expect(() => {
      fireEvent.click(
        screen.getByRole("button", { name: /Ver fases favoritas/i })
      );
    }).not.toThrow();

    jest.restoreAllMocks();
  });
});
