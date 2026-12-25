/* Worksheet exports preserve the user's text, including unknowns and markup.
   No browser dependency; live layout and native print are checked separately. */
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const app = fs.readFileSync(path.join(__dirname, "../assets/js/app.js"), "utf8");
const source = app.slice(app.indexOf("function wireLoadBrief()"), app.indexOf("function init()"));

function setup(clipboard) {
  function element() {
    return { value: "", textContent: "", disabled: false, listeners: {},
      addEventListener(name, fn) { this.listeners[name] = fn; },
      click() { if (!this.disabled && this.listeners.click) this.listeners.click(); },
      focus() { this.focused = true; }, select() { this.selected = true; }, remove() {} };
  }
  const ids = Object.fromEntries(["text", "status", "copy", "download", "print"].map(id => ["brief-" + id, element()]));
  ids["brief-text"].value = "Load brief";
  const children = [], classes = new Set(), events = {}, blobs = [];
  let printCalls = 0;
  vm.runInNewContext(source + "\nwireLoadBrief();", {
    navigator: { clipboard }, Blob,
    URL: { createObjectURL(blob) { blobs.push(blob); return "blob:brief"; }, revokeObjectURL() {} },
    setTimeout(fn) { fn(); },
    window: { print() { printCalls++; }, addEventListener(name, fn) { events[name] = fn; } },
    document: {
      getElementById(id) { return ids[id]; }, createElement: element,
      body: { appendChild(el) { children.push(el); }, classList: {
        add(name) { classes.add(name); }, remove(name) { classes.delete(name); }
      } }
    }
  });
  return { ids, children, classes, events, blobs, printCalls: () => printCalls };
}

async function main() {
  let copied;
  const s = setup({ writeText: async text => { copied = text; } });
  const text = "Factory — forecast\n<unknown> & 'unconfirmed'\nOwner: utilities team\n";
  s.ids["brief-text"].value = text;
  s.ids["brief-text"].listeners.input();
  s.ids["brief-copy"].click();
  await Promise.resolve();
  assert.equal(copied, text);
  assert.equal(s.ids["brief-status"].textContent, "Brief copied.");
  s.ids["brief-download"].click();
  assert.equal(await s.blobs[0].text(), text);
  assert.equal(s.children[1].download, "load-brief.txt");
  s.ids["brief-print"].click();
  assert.equal(s.children[0].textContent, text);
  assert.equal(s.printCalls(), 1);
  assert.ok(s.classes.has("printing-brief"));
  s.events.afterprint();
  assert.equal(s.children[0].textContent, "");
  assert.ok(!s.classes.has("printing-brief"));

  s.ids["brief-text"].value = " \n\t";
  s.ids["brief-text"].listeners.input();
  ["copy", "download", "print"].forEach(id => {
    assert.equal(s.ids["brief-" + id].disabled, true);
    s.ids["brief-" + id].click();
  });
  assert.equal(s.blobs.length, 1);
  assert.equal(s.printCalls(), 1);

  for (const clipboard of [undefined, { writeText: () => Promise.reject(new Error("denied")) }]) {
    const fallback = setup(clipboard);
    fallback.ids["brief-copy"].click();
    await Promise.resolve();
    assert.ok(fallback.ids["brief-text"].focused && fallback.ids["brief-text"].selected);
    assert.match(fallback.ids["brief-status"].textContent, /Automatic copy is unavailable/);
  }
  console.log("brief.test.js: exact text exports, print cleanup, empty state and clipboard fallback passed");
}
main().catch(error => { console.error(error); process.exitCode = 1; });
