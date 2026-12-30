import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it, vi } from "vitest";
import NotFoundPage from "../pages/404.astro";
import AboutPage from "../pages/about.astro";
import IndexPage from "../pages/index.astro";

vi.mock("astro:content", () => ({
  getCollection: async () => [
    {
      id: "button",
      body: "```txtui id=button-basic\n[ Button ]\n```",
      data: {
        title: "Button",
        description: "A simple button ui",
        previewBlockId: "button-basic",
        tags: ["button", "form"],
      },
    },
    {
      id: "table",
      body: "```txtui id=table-basic\n| A | B |\n```",
      data: {
        title: "Table",
        description: "A simple table ui",
        previewBlockId: "table-basic",
        tags: ["table", "data-display"],
      },
    },
  ],
}));

describe("404 page", () => {
  it("shows a not found message with a link back home", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(NotFoundPage);

    expect(result).toContain("404");
    expect(result).toContain("Page not found.");
    expect(result).toContain('href="/"');
    expect(result).toContain("Back to home");
  });
});

describe("About page", () => {
  it("explains what txtui is and how to use it", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(AboutPage);

    expect(result).toContain("About");
    expect(result).toContain("catalog of plain text UI patterns");
    expect(result).toContain("Why txtui?");
    expect(result).toContain("How to use");
  });
});

describe("Index page", () => {
  it("lists catalog patterns with a tag filter", async () => {
    const container = await AstroContainer.create();
    const result = await container.renderToString(IndexPage);

    expect(result).toContain("Plain text UI patterns for AI agents");
    expect(result).toContain('id="ui-grid"');
    expect(result).toContain('href="/ui/button/"');
    expect(result).toContain('href="/ui/table/"');
    expect(result).not.toContain("No UI entries yet.");
  });
});
