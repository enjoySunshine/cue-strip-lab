import assert from "node:assert";
import {it} from "vitest";
import {interpolateString} from "d3-interpolate";

// 播出稿（收场稿 b）决定所有非数字文字；数字从开场稿 a 起走，五档 0、0.25、0.5、0.75、1。
const stops = [0, 0.25, 0.5, 0.75, 1];

it("字幕条：框名取收场稿，框宽从 12 走到 48，上边距恒为 8px", () => {
  const f = interpolateString("左框 12px 上 8px", "右框 48px 上 8px");
  assert.deepStrictEqual(stops.map(f), [
    "右框 12px 上 8px",
    "右框 21px 上 8px",
    "右框 30px 上 8px",
    "右框 39px 上 8px",
    "右框 48px 上 8px"
  ]);
});

it("比分：队名取收场稿蓝方，比分从 12 走到 18，每档 1.5，尾数恒为 3", () => {
  const f = interpolateString("红方12比3", "蓝方18比3");
  assert.deepStrictEqual(stops.map(f), [
    "蓝方12比3",
    "蓝方13.5比3",
    "蓝方15比3",
    "蓝方16.5比3",
    "蓝方18比3"
  ]);
});

it("镜号：幕号取收场稿幕B，镜号 3 走到 9，镜宽 120 走到 360", () => {
  const f = interpolateString("幕A 第3镜 宽120", "幕B 第9镜 宽360");
  assert.deepStrictEqual(stops.map(f), [
    "幕B 第3镜 宽120",
    "幕B 第4.5镜 宽180",
    "幕B 第6镜 宽240",
    "幕B 第7.5镜 宽300",
    "幕B 第9镜 宽360"
  ]);
});

it("三行在同一档各自停在收场稿数值，恒定数字不带 .0", () => {
  const box = interpolateString("左框 12px 上 8px", "右框 48px 上 8px");
  const score = interpolateString("红方12比3", "蓝方18比3");
  const shot = interpolateString("幕A 第3镜 宽120", "幕B 第9镜 宽360");
  assert.strictEqual(box(1), "右框 48px 上 8px");
  assert.strictEqual(score(1), "蓝方18比3");
  assert.strictEqual(shot(1), "幕B 第9镜 宽360");
  assert.strictEqual(box(0.5), "右框 30px 上 8px"); // 8 不写成 8.0
  assert.strictEqual(score(0.25), "蓝方13.5比3");   // 3 不写成 3.0
});
