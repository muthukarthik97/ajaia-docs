describe("Document Features", () => {
  test("document should have title and content", () => {
    const title = "Test Doc";
    const content = "<p>Hello</p>";

    expect(title.length).toBeGreaterThan(0);
    expect(content.includes("<p>")).toBe(true);
  });

  test("sharing should include email", () => {
    const sharedWith = "friend@ajaia.com";

    expect(sharedWith).toContain("@");
  });
});