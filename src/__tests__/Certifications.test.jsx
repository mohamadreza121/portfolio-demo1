import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import Certifications from "../pages/Certifications";

vi.mock("../hooks/useNearViewport", () => ({ default: () => true }));

test("exposes one badge link for the active certificate and keeps it separate from the PDF button", () => {
  render(<Certifications />);
  const gallery = within(screen.getByRole("region", { name: "Certification gallery" }));
  const badge = () => gallery.getByRole("link");
  expect(badge()).toHaveAccessibleName(/Enterprise Core badge description/);
  expect(badge().getAttribute("href")).toContain("/org/cisco/badge/");
  expect(badge().closest("button")).toBeNull();

  badge().focus();
  fireEvent.keyDown(badge(), { key: "ArrowRight" });
  expect(gallery.getByRole("button", { name: /View CCNA/ })).toHaveFocus();
  expect(badge()).toHaveAttribute("href", "https://www.credly.com/badges/5b8737c4-37e6-44b7-bb8d-f8dfb360b093/public_url");

  const links = new Set();
  for (let i = 0; i < 9; i++) {
    const link = badge();
    if (i === 4) {
      expect(link).toHaveAccessibleName(/Java certificate on Sololearn/);
      expect(link.href).toContain("sololearn.com/en/certificates/CC-IGUFVSE7");
    } else {
      expect(link.href).toMatch(/^https:\/\/www\.credly\.com\/badges\/[\da-f-]+\/public_url$/);
      links.add(link.href);
    }
    fireEvent.click(gallery.getByRole("button", { name: "Next certificate" }));
  }
  expect(links.size).toBe(8);
  expect(badge()).toHaveAccessibleName(/Enterprise Core badge description/);
});
