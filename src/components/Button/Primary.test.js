import { describe, it } from "vitest";
import { test } from '@applitools/eyes-playwright/fixture';

import "./Primary";

describe("Primary", () => {
  it("should render", () => {
    const root = document.getElementById("root");
    root.innerHTML = '<primary-button label="Test" />'
  })
});