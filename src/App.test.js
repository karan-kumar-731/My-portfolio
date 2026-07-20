import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the hero name", () => {
  render(<App />);
  const name = screen.getByRole("heading", { name: /Karan Kumar/i });
  expect(name).toBeInTheDocument();
});
