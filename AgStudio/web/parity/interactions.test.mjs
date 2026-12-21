import test from "node:test";
import assert from "node:assert/strict";
import {resolveCorrelationSpans,sourceSpansToUtf16,ReferencePulseController,InferMapZoomController,clampMapScale} from "./interactions.mjs";

test("resolved symbolic references pulse by semantic identity, not substring",()=>{
  const src="[A]: value\r\nTask:\r\n- 🌍 [A] and [A]\r\n- [AB]";
  const points=Array.from(src);
  const spans=[];
  for(let i=0;i<points.length-2;i++)if(points.slice(i,i+3).join("")==="[A]")spans.push({start:i,end:i+3});
  const symbols=[{kind:"anchor",span:spans[0]}];
  const resolutions=spans.slice(1).map(span=>({reference:{span},status:"unique_prior_anchor",candidates:[spans[0]]}));
  assert.equal(resolveCorrelationSpans(spans[1],symbols,resolutions).length,3);
  assert.deepEqual(resolveCorrelationSpans({start:points.length-4,end:points.length},symbols,resolutions),[]);
  const display=sourceSpansToUtf16(src,spans);
  assert.equal(display.length,3);
  assert.ok(display[1].start!==spans[1].start);
});
test("pulse lifecycle uses animation frames and scheme speed/opacity without changing source",()=>{
  const src="[A]: value\nTask:\n- [A]";
  const first={start:0,end:3}, second={start:19,end:22};
  const symbols=[{kind:"anchor",span:first}];
  const resolutions=[{reference:{span:second},status:"unique_prior_anchor",candidates:[first]}];
  let id=0, frames=new Map(), draws=[];
  const controller=new ReferencePulseController({
    paint:(ranges,color)=>draws.push({ranges,color}),
    requestFrame:fn=>{frames.set(++id,fn);return id;},
    cancelFrame:key=>frames.delete(key)
  });
  const tick=time=>{const pending=[...frames.values()];frames.clear();for(const cb of pending)cb(time);};
  const params={source:src,analyzedSource:src,documentId:"x",analyzedDocumentId:"x",selectedSpan:first,
    symbols,resolutions,pulseRGBA:[255,255,255,66],cyclesPerMinute:100};
  assert.equal(controller.start(params).length,2);
  tick(0);assert.ok(draws.at(-1).color.endsWith(" 0)"));
  tick(300);assert.ok(draws.at(-1).color.includes("0.258824"));
  tick(600);assert.ok(draws.at(-1).color.endsWith(" 0)"));
  controller.start({...params,tabVisible:false});
  assert.equal(frames.size,0);
  assert.deepEqual(draws.at(-1).ranges,[]);
  assert.deepEqual(controller.start({...params,analyzedSource:"stale"}),[]);
  assert.deepEqual(controller.start({...params,cyclesPerMinute:0}),[]);
});
test("Infer Map clamps to fit and 1:1, including resize and restored state",()=>{
  const zoom=new InferMapZoomController({viewportHeight:300,documentHeight:1200});
  assert.equal(zoom.scale,0.25);
  assert.equal(zoom.zoomWheel({deltaY:1e9}),0.25);
  assert.equal(zoom.zoomWheel({deltaY:-1e9}),1);
  zoom.setScale(0.5);
  assert.ok(Math.abs(zoom.setGeometry(240,1200)-0.4)<1e-9);
  assert.equal(zoom.restore({fitted:true,scale:0}),0.2);
  assert.equal(new InferMapZoomController({viewportHeight:500,documentHeight:200}).scale,1);
  assert.equal(clampMapScale(-100,300,1200),0.25);
});
