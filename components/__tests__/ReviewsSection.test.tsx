import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";

import ReviewsSection from "../ReviewsSection";

describe("ReviewsSection", () => {
  it("renders with default props and matches snapshot", () => {
    const { container } = render(<ReviewsSection />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it("provides carousel controls and does not include external links", () => {
    const { container } = render(<ReviewsSection />);

    expect(screen.getByRole("button", { name: "Previous reviews" })).toBeDefined();
    expect(screen.getByRole("button", { name: "Next reviews" })).toBeDefined();
    expect(container.querySelectorAll("a")).toHaveLength(0);
  });
});
