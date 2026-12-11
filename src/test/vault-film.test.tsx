import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { VaultFilm } from "@/components/site/VaultFilm";

describe("VaultFilm playback", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    // Framer Motion observes reveal sections; jsdom does not provide this browser API.
    vi.stubGlobal("IntersectionObserver", class {
      observe() {}
      unobserve() {}
      disconnect() {}
    });
  });

  it("starts narration only after the visitor presses play", async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    render(<VaultFilm src="/film.mp4" poster="/poster.jpg" captions="/captions.vtt" />);

    const video = document.querySelector("video");
    expect(video).not.toHaveAttribute("autoplay");
    expect(video).not.toHaveAttribute("controls");
    expect(play).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Play the 41-second VaultDesk film with narration" }));

    await waitFor(() => expect(play).toHaveBeenCalledOnce());
    expect(video).toHaveAttribute("controls");
  });
});
