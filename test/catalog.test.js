import test from "node:test";
import assert from "node:assert/strict";
import { getCreationLink, listModels } from "../src/catalog.js";

test("filters available models", () => {
  const models = listModels("available");

  assert.equal(models.length, 1);
  assert.equal(models[0].name, "Lingbot Image");
});

test("returns the video creation link", () => {
  assert.equal(
    getCreationLink("video"),
    "https://lingbot.pro/create?mode=video",
  );
});
