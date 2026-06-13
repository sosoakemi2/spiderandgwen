import { render, screen } from "@testing-library/react";
import { TimelineEvents } from "@/components/timeline-events";

jest.mock("lucide-react", () => ({
  Gift: () => <span data-testid="gift-icon" />,
  Heart: () => <span data-testid="heart-icon" />,
  Clock: () => <span data-testid="clock-icon" />,
  MessageCircle: () => <span data-testid="message-circle-icon" />,
  Calendar: () => <span data-testid="calendar-icon" />,
}));

describe("TimelineEvents", () => {
  it("renders the section heading", () => {
    render(<TimelineEvents />);
    expect(screen.getByText("Primeiros Meses")).toBeInTheDocument();
  });

  it("renders the section subheading", () => {
    render(<TimelineEvents />);
    expect(
      screen.getByText("Descobrindo o amor a cada dia")
    ).toBeInTheDocument();
  });

  it("renders first conversation event", () => {
    render(<TimelineEvents />);
    expect(screen.getByText("PRIMEIRA CONVERSA")).toBeInTheDocument();
    expect(
      screen.getByText(/Conversamos por horas sobre tudo e nada/)
    ).toBeInTheDocument();
  });

  it("renders first gift event", () => {
    render(<TimelineEvents />);
    expect(
      screen.getByText("SEMANA 1 · PRIMEIRA CARTINHA")
    ).toBeInTheDocument();
    expect(screen.getByText("primeira cartinha")).toBeInTheDocument();
  });

  it('renders first "I love you" event', () => {
    render(<TimelineEvents />);
    expect(
      screen.getByText('SEMANA 3 · PRIMEIRO "EU TE AMO"')
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Eu sou completamente apaixonada por você/)
    ).toBeInTheDocument();
  });

  it("renders lucide icons", () => {
    render(<TimelineEvents />);
    expect(screen.getByTestId("message-circle-icon")).toBeInTheDocument();
    expect(screen.getByTestId("gift-icon")).toBeInTheDocument();
    expect(screen.getByTestId("heart-icon")).toBeInTheDocument();
  });

  it("renders timeline images", () => {
    render(<TimelineEvents />);
    const spiderManImg = screen.getByAltText("Spider-Man");
    expect(spiderManImg).toBeInTheDocument();
    expect(spiderManImg).toHaveAttribute("src", "/images/spiderman-2.png");
  });
});
