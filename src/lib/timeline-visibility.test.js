import test from "node:test";
import assert from "node:assert/strict";

import { isTimelineEntryPast, isTimelineEntryVisible } from "./timeline-visibility.js";

test("future timeline entries stay locked until their start date", () => {
    const now = new Date("2026-09-05T12:00:00+08:00").getTime();
    const futureEntry = { startDate: "2026-09-10T15:25:00+08:00" };

    assert.equal(isTimelineEntryVisible(futureEntry, 1, now), false);
    assert.equal(isTimelineEntryVisible(futureEntry, 0, now), true);
});

test("entries without a start date remain visible", () => {
    const now = new Date("2026-09-05T12:00:00+08:00").getTime();
    const openEntry = { startDate: undefined };

    assert.equal(isTimelineEntryVisible(openEntry, 1, now), true);
});

test("timeline entries become past only after their end date", () => {
    const endDate = "2026-09-12T15:25:00+08:00";
    const endTime = Date.parse(endDate);

    assert.equal(isTimelineEntryPast(endDate, endTime - 1), false);
    assert.equal(isTimelineEntryPast(endDate, endTime), false);
    assert.equal(isTimelineEntryPast(endDate, endTime + 1), true);
});

test("missing and invalid end dates do not expire timeline entries", () => {
    assert.equal(isTimelineEntryPast(undefined), false);
    assert.equal(isTimelineEntryPast("invalid"), false);
});
