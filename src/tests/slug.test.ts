import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { describe, expect, it, vi } from "vitest";
import SlugPage from "../pages/ui/[slug].astro";
// @ts-expect-error Astro page modules expose getStaticPaths at runtime.
import { getStaticPaths } from "../pages/ui/[slug].astro";

vi.mock("astro:content", async () => {
  const { default: Content } = await import("../components/Breadcrumb.astro");
  return {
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
    render: async () => ({ Content }),
  };
});

type StaticPath = {
  params: { slug: string };
  props: {
    ui: {
      id: string;
      data: { title: string; description: string; tags: string[] };
    };
  };
};

describe("UI pattern page", () => {
  it("generates a static path for every catalog pattern", async () => {
    const paths: StaticPath[] = await getStaticPaths();
    const slugs = paths.map((path) => path.params.slug);

    expect(slugs).toEqual(["button", "table"]);
    for (const path of paths) {
      expect(path.props.ui.id).toBe(path.params.slug);
      expect(path.props.ui.data.title).toBeTruthy();
    }
  });

  it("renders the pattern title, description, and tags", async () => {
    const paths: StaticPath[] = await getStaticPaths();
    const button = paths.find((path) => path.params.slug === "button");
    expect(button).toBeDefined();

    const container = await AstroContainer.create();
    const result = await container.renderToString(SlugPage, {
      props: button?.props,
    });

    expect(result).toContain("Button");
    expect(result).toContain("A simple button ui");
    expect(result).toContain("button");
    expect(result).toContain("form");
  });
});
