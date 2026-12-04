import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { questSchema, questSignupOutcome } from "./quest-schema";

describe("Quest Ethiopian signup", () => {
  it("normalizes local 09 numbers to Ethiopian country code", () => {
    assert.equal(questSchema.parse({ name: "Guest", phone: "0911234567" }).phone, "+251 911 234 567");
  });
  it("normalizes local 07 numbers to Ethiopian country code", () => {
    assert.equal(questSchema.parse({ name: "Guest", phone: "0712345678" }).phone, "+251 712 345 678");
  });
  it("accepts the +251 international form", () => {
    assert.equal(questSchema.parse({ name: "Guest", phone: "+251911234567" }).phone, "+251 911 234 567");
  });
  it("rejects foreign country codes", () => {
    assert.equal(questSchema.safeParse({ name: "Guest", phone: "+14155550100" }).success, false);
  });
});

describe("Quest duplicate phone outcome", () => {
  it("blocks every repeat registration from showing a reward", () => {
    assert.equal(questSignupOutcome({ already: true, rewardsEnabled: true }), "duplicate");
  });
  it("detects a repeat registration even when rewards are switched off", () => {
    assert.equal(questSignupOutcome({ already: true, rewardsEnabled: false }), "duplicate");
  });
  it("allows a first registration to reach the reward screen", () => {
    assert.equal(questSignupOutcome({ already: false, rewardsEnabled: true }), "reward");
  });
});