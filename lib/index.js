import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "清洁频率";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "clean_freq",
    description: "清洁频率：按参数返回居家清洁方案。",
    parameters: {"item":{"type":"string","description":"物品（床单被套/毛巾/枕套/沙发套/窗帘/地毯/空调滤网/洗衣机），默认床单"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const item = a.item || "床单";
  const rows = {
    "床单被套": { freq: "每周1次（夏季）/2周1次（冬季）", why: "螨虫滋生快" },
    "毛巾": { freq: "每周洗2-3次", why: "潮湿易滋生细菌" },
    "枕套": { freq: "每周1次", why: "脸接触，防痘痘" },
    "沙发套": { freq: "每季度1次", why: "灰尘螨虫积累" },
    "窗帘": { freq: "每半年1次", why: "吸灰吸味" },
    "地毯": { freq: "每周吸尘+每季度深洗", why: "螨虫过敏原重地" },
    "空调滤网": { freq: "每月清洗", why: "滤网脏影响健康和制冷" },
    "洗衣机": { freq: "每月自清洁", why: "内筒藏污" },
  };
  const r = rows[item] || rows["床单"];
  return { output: { item, freq: r.freq, why: r.why, note: "清洁频率原则：贴身的勤洗、吸灰的常清、藏菌的定期消毒。" } };
})(args),
  }));
}

export { apply, inject, name };
