import { chromium, webkit } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";

const server = await preview({ preview: { host: "127.0.0.1", port: 4294 } });
try {
  for (const engine of [chromium, webkit]) {
    const mobile = engine === webkit;
    const browser = await engine.launch(mobile ? {} : { channel: "chrome" });
    try {
      const page = await browser.newPage({
        viewport: mobile ? { width: 390, height: 844 } : { width: 1250, height: 800 },
        isMobile: mobile, hasTouch: mobile, serviceWorkers: "block",
      });
      const errors = [];
      page.on("pageerror", e => errors.push(e.message));
      page.on("console", m => {
        if (/GL_INVALID|WebGL: INVALID|Shader Error|VALIDATE_STATUS/.test(m.text()))
          errors.push(m.text().slice(-500));
      });
      await page.addInitScript(() => {
        window.__HSL_REPLAY__ = true;
        const proto = WebGL2RenderingContext.prototype;
        const allocate = proto.texStorage2D, mip = proto.generateMipmap, bind = proto.bindTexture;
        let sheet;
        window.hd = { allocations: 0, mips: 0, rebind: false };
        proto.texStorage2D = function (target, levels, format, width, height) {
          if (width === 3072 && height === 3072 && target === this.TEXTURE_2D) {
            sheet = this.getParameter(this.TEXTURE_BINDING_2D);
            window.hd.allocations++;
          }
          return allocate.apply(this, arguments);
        };
        proto.generateMipmap = function (target) {
          if (sheet && target === this.TEXTURE_2D && this.getParameter(this.TEXTURE_BINDING_2D) === sheet)
            window.hd.mips++;
          return mip.apply(this, arguments);
        };
        proto.bindTexture = function (target, texture) {
          if (sheet && window.hd.mips && texture === sheet) window.hd.rebind = true;
          return bind.apply(this, arguments);
        };
      });
      for (const view of mobile ? ["wood"] : ["taivallahti", "wood", "brick", "panel"]) {
        await page.goto(server.resolvedUrls.local[0] + "?district=day&view=" + view);
        const expectHD = !mobile && view !== "taivallahti";
        if (expectHD) await page.waitForFunction(() => window.hd.rebind, null, {timeout: 15000});
        await page.waitForTimeout(expectHD ? 1000 : 4000);
        const info = await page.evaluate(() => ({
          ...window.hd, requests: performance.getEntriesByType("resource")
            .filter(r => r.name.endsWith("/facades-hd.webp")).length,
        }));
        console.log(engine.name(), view, info);
        assert.equal(info.requests, Number(expectHD));
        assert.equal(info.allocations, Number(expectHD));
        assert.equal(info.mips, Number(expectHD));
        assert.deepEqual(errors, []);
        await page.screenshot({path: "/tmp/close-" + engine.name() + "-" + view + ".jpg", quality: 97});
      }
    } finally { await browser.close(); }
  }
} finally { await server.close(); }
