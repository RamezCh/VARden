// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { EnvVar } from "../lib/api";
import { ImportModal, type ImportSource } from "./ImportModal";

const source: ImportSource = {
  path: "/p/.env",
  parsed: {
    entries: [
      { key: "A", value: "1" },
      { key: "B", value: "2" },
    ],
    skipped: [],
  },
};

function props(vars: EnvVar[]) {
  return {
    source,
    vars,
    caseInsensitive: false,
    busy: false,
    onChooseFile: vi.fn(),
    onClose: vi.fn(),
    onImport: vi.fn(async () => true),
  };
}

describe("ImportModal", () => {
  it("keeps your selection when the variable list refreshes in the background", async () => {
    const user = userEvent.setup();
    const p = props([]);
    const { rerender } = render(<ImportModal {...p} />);
    await user.click(screen.getByRole("checkbox", { name: "Import B" }));
    expect(screen.getByRole("checkbox", { name: "Import B" })).not.toBeChecked();

    // The window regained focus: same variables, new array.
    rerender(<ImportModal {...p} vars={[]} />);
    expect(screen.getByRole("checkbox", { name: "Import B" })).not.toBeChecked();

    await user.click(screen.getByRole("button", { name: "Import 1 variable" }));
    expect(p.onImport).toHaveBeenCalledWith([{ key: "A", value: "1" }], "user", ".env");
  });

  it("won't save a multi-line value where startup files can't hold one", async () => {
    const user = userEvent.setup();
    const p = {
      ...props([]),
      multilineUser: false,
      source: { path: "/p/.env", parsed: { entries: [{ key: "CERT", value: "a\nb" }, { key: "A", value: "1" }], skipped: [] } },
    };
    render(<ImportModal {...p} />);
    expect(screen.getByRole("checkbox", { name: "Import CERT" })).toBeDisabled();
    expect(screen.getByText("Multi-line: Temporary only")).toBeInTheDocument();
    await user.click(screen.getByRole("radio", { name: "Temporary" }));
    expect(screen.getByRole("checkbox", { name: "Import CERT" })).toBeChecked();
  });
});
