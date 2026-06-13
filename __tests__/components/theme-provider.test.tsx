import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/components/theme-provider";

jest.mock("next-themes", () => ({
  ThemeProvider: ({ children, ...props }: any) => (
    <div data-testid="next-themes-provider" data-props={JSON.stringify(props)}>
      {children}
    </div>
  ),
}));

describe("ThemeProvider", () => {
  it("renders children", () => {
    render(
      <ThemeProvider>
        <p>Child content</p>
      </ThemeProvider>
    );
    expect(screen.getByText("Child content")).toBeInTheDocument();
  });

  it("passes props through to NextThemesProvider", () => {
    render(
      <ThemeProvider attribute="class" defaultTheme="dark">
        <p>Child</p>
      </ThemeProvider>
    );
    const provider = screen.getByTestId("next-themes-provider");
    const props = JSON.parse(provider.getAttribute("data-props") || "{}");
    expect(props.attribute).toBe("class");
    expect(props.defaultTheme).toBe("dark");
  });

  it("wraps children with NextThemesProvider", () => {
    render(
      <ThemeProvider>
        <span>Wrapped</span>
      </ThemeProvider>
    );
    const provider = screen.getByTestId("next-themes-provider");
    expect(provider).toContainElement(screen.getByText("Wrapped"));
  });
});
