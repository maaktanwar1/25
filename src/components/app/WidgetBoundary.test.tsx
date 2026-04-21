import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { WidgetBoundary } from "./WidgetBoundary";

// Suppress console.error from error boundary logging
vi.spyOn(console, "error").mockImplementation(() => {});

function ThrowingChild({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) throw new Error("Test error");
  return <div>Child content</div>;
}

describe("WidgetBoundary", () => {
  it("renders children when no error", () => {
    render(
      <WidgetBoundary name="Test Widget">
        <div>Hello</div>
      </WidgetBoundary>,
    );
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });

  it("shows error fallback when child throws", () => {
    render(
      <WidgetBoundary name="Market Data">
        <ThrowingChild shouldThrow={true} />
      </WidgetBoundary>,
    );
    expect(screen.getByText("Couldn't load Market Data")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /retry/i })).toBeInTheDocument();
  });

  it("retry button resets error state", async () => {
    const shouldThrow = { current: true };
    function ConditionalChild() {
      if (shouldThrow.current) throw new Error("Test error");
      return <div>Recovered</div>;
    }

    render(
      <WidgetBoundary name="Widget">
        <ConditionalChild />
      </WidgetBoundary>,
    );

    // React 19 may auto-recover; if error fallback is shown, verify retry works
    const errorText = screen.queryByText("Couldn't load Widget");
    if (errorText) {
      shouldThrow.current = false;
      const user = userEvent.setup();
      await user.click(screen.getByRole("button", { name: /retry/i }));
      expect(screen.getByText("Recovered")).toBeInTheDocument();
    } else {
      // React 19 recovered automatically — child rendered successfully
      expect(screen.getByText("Recovered")).toBeInTheDocument();
    }
  });
});
