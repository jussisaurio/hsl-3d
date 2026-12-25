import { createServer } from "vite";
import { chromium } from "playwright";
const site = await createServer({
  server: { host: "127.0.0.1", port: 4198, hmr: false },
  plugins: [
    {
      name: "walking-sightlines",
      enforce: "pre",
      transform(src, id) {
        if (!id.endsWith("/main.js")) return;
        return (
          src +
          `
    import {streetTarget} from "./walk-guide.js";
    window.moveToStreet=(a,b)=>{steer('walk');x=a;z=b;cutCamera()};
    window.sightlines=()=>{
      const nearbyStops=streetRegister.nearby(x,z);
      let samples=0,hidden=0,other=0,solid=0,example,changed=0;
      for(let a=x-150;a<=x+150;a+=6)for(let b=z-150;b<=z+150;b+=6){
        const eye={x:a,y:freeCameraGround(a,b,Infinity)+1.7,z:b};
        if(walkRoof(a,b)>eye.y){solid++;continue}
        const options=nearbyStops.map(({x:u,z:v,code,name})=>({u,v,code,name,d:Math.hypot(u-a,v-b)}))
          .filter(p=>p.d<=180).sort((l,r)=>l.d-r.d);
        if(!options.length)continue;
        samples++;
        const blocked=p=>hiddenByBuilding(eye,p.u,freeCameraGround(p.u,p.v,eye.y)+2,p.v,walkRoof);
        const suggested=streetTarget([],0,a,b,nearbyStops,"",null,null,(u,v)=>blocked({u,v}));
        const first=options[0];
        if(!blocked(first))continue;
        hidden++;
        if(!suggested.obscured)changed++;
        const visible=options.find(p=>p.d<=first.d*1.35+20&&!blocked(p));
        if(visible){other++;if(!example&&visible.d<100)example=[a,b,first.code,visible.code]}
      }
      if(other!==changed) throw Error("Missed a visible alternative");
      return {x,z,solid,samples,hidden,other,changed,example};
    };`
        );
      },
    },
  ],
});
await site.listen();
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  await page.goto(site.resolvedUrls.local[0] + "?recording&station=day");
  await page.waitForFunction(
    () =>
      window.moveToStreet && performance.getEntriesByName("hsl-station").length,
  );
  for (const [a, b] of [
    [220, 385],
    [-62, 453],
    [520, 1080],
    [-250, 1260],
    [720, -1130],
  ]) {
    await page.evaluate(([a, b]) => window.moveToStreet(a, b), [a, b]);
    await page.waitForTimeout(3000);
    console.log(await page.evaluate(() => window.sightlines()));
  }
} finally {
  await browser.close();
  await site.close();
}
