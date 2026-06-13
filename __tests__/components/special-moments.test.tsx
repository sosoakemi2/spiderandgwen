import { render, screen, fireEvent } from "@testing-library/react";
import { SpecialMoments } from "@/components/special-moments";

jest.mock("lucide-react", () => ({
  ArrowUpRight: () => <span data-testid="arrow-up-right-icon" />,
  Music: () => <span data-testid="music-icon" />,
}));

describe("SpecialMoments", () => {
  it("renders the section header", () => {
    render(<SpecialMoments />);
    expect(screen.getByText("MOMENTOS ESPECIAIS")).toBeInTheDocument();
    expect(
      screen.getByText("Cenas que quero guardar para sempre")
    ).toBeInTheDocument();
  });

  it("renders all four moment cards", () => {
    render(<SpecialMoments />);
    expect(screen.getByText("Nosso primeiro beijo")).toBeInTheDocument();
    expect(
      screen.getByText(/Nosso primeiro.*eu te amo/)
    ).toBeInTheDocument();
    expect(screen.getByText("Cartinhas")).toBeInTheDocument();
    expect(screen.getByText("Nossos dates")).toBeInTheDocument();
  });

  it("renders moment categories", () => {
    render(<SpecialMoments />);
    expect(screen.getAllByText("Primeiros Momentos")).toHaveLength(2);
    expect(screen.getByText("Pequenos Gestos")).toBeInTheDocument();
    expect(screen.getByText("Nossos Dias Juntos")).toBeInTheDocument();
  });

  it("renders the Spotify music link", () => {
    render(<SpecialMoments />);
    const spotifyLink = screen.getByRole("link", {
      name: /Primeira música que eu escutei pensando em você/i,
    });
    expect(spotifyLink).toBeInTheDocument();
    expect(spotifyLink).toHaveAttribute(
      "href",
      "https://open.spotify.com/intl-pt/track/2o2xhyri4aJUtgMGkf5P0J?si=8d5f8d76c5e54b34"
    );
    expect(spotifyLink).toHaveAttribute("target", "_blank");
    expect(spotifyLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders the 'Ouvir no Spotify' text", () => {
    render(<SpecialMoments />);
    expect(screen.getByText("Ouvir no Spotify")).toBeInTheDocument();
  });

  it("renders the floating action button", () => {
    render(<SpecialMoments />);
    const fab = screen.getByRole("button");
    expect(fab).toBeInTheDocument();
  });

  it("scrolls to final section when FAB is clicked", () => {
    const scrollIntoViewMock = jest.fn();
    jest
      .spyOn(document, "getElementById")
      .mockReturnValue({ scrollIntoView: scrollIntoViewMock } as any);

    render(<SpecialMoments />);
    fireEvent.click(screen.getByRole("button"));

    expect(document.getElementById).toHaveBeenCalledWith("final");
    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: "smooth" });

    jest.restoreAllMocks();
  });

  it("renders each moment's description text", () => {
    render(<SpecialMoments />);
    expect(
      screen.getByText(/Lembro que eu estava muito nervosa/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Aquele dia foi perfeito, meu amor/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Eu amo quando você escreve para mim/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Eu definitivamente amo passar o dia com você/)
    ).toBeInTheDocument();
  });
});
