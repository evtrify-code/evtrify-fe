import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const html = (route) => readFileSync(`.next/server/app/${route}.html`, "utf8");

test("account deletion renders the guide and retention periods", () => {
  for (const text of ["Delete your Evtrify account and data", "Option 1: Delete in the app", "Option 2: Request deletion by email", "within 7 days", "within 30 days", "up to 6 years", "up to 24 months", "up to 12 months", "Delete some data without closing your account"]) {
    assert.ok(html("delete-account").includes(text), text);
  }
});

test("public legal pages are discoverable and cross-linked", () => {
  for (const route of ["index", "privacy", "delete-account"]) {
    assert.match(html(route), /href="\/privacy"/);
    assert.match(html(route), /href="\/delete-account"/);
  }
  assert.match(html("delete-account"), /href="\/"/);
  assert.match(html("delete-account"), /href="mailto:privacy@evtrify\.com\?subject=Delete%20my%20account"/);
  assert.match(html("delete-account"), /href="https:\/\/evtrify\.com\/privacy"/);
});

test("privacy policy covers website and app data with consistent retention", () => {
  for (const text of ["Evtrify Limited", "Google Forms", "Paystack", "Location:", "charging sessions", "Nigeria Data Protection Act 2023", "Nigeria Data Protection Commission", "within 30 days", "up to 6 years", "up to 24 months", "up to 12 months", "within 7 days", "privacy@evtrify.com"]) {
    assert.ok(html("privacy").includes(text), text);
  }
});
