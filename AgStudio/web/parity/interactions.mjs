// Web-specific interaction primitives mirroring AgStudio desktop contracts.

// Integration: import these into the existing web app; never parse text by regex for correlations.

function sameSpan(a,b) {
  return !!a && !!b && Number.isInteger(a.start) && Number.isInteger(a.end) &&
         a.start === b.start && a.end === b.end;
}

function resolveCorrelationSpans(selection, symbols, resolutions) {
  if (!selection || !Array.isArray(symbols) || !Array.isArray(resolutions)) return [];
  const accepted = new Set(["unique_prior_anchor","unique_prior_alias"]);
  let declaration = symbols.find(s => s.kind === "anchor" && sameSpan(s.span,selection));
  if (!declaration) {
    const resolution = resolutions.find(r =>
      sameSpan(r.reference?.span,selection) &&
      accepted.has(r.status) && r.candidates?.length === 1);
    if (resolution) {
      declaration = symbols.find(s =>
        ["anchor","alias"].includes(s.kind) && sameSpan(s.span,resolution.candidates[0]));
    }
  }
  if (!declaration) return [];
  const found = [declaration.span];
  for (const resolution of resolutions) {
    if (accepted.has(resolution.status) && resolution.candidates?.length === 1 &&
        sameSpan(resolution.candidates[0],declaration.span) &&
        resolution.reference?.span) found.push(resolution.reference.span);
  }
  return [...new Map(found.map(s=>[`${s.start}:${s.end}`,s])).values()]
    .sort((a,b)=>a.start-b.start || a.end-b.end);
}

function sourceSpansToUtf16(source, spans) {
  if (typeof source !== "string" || !Array.isArray(spans)) throw new TypeError("source and spans required");
  const points = Array.from(source);
  const offsets = new Array(points.length + 1);
  offsets[0] = 0;
  for (let i=0;i<points.length;i++) {
    // Browser editors normally normalize CRLF to LF; astral characters occupy two UTF-16 units.
    offsets[i+1] = offsets[i] + (points[i] === "\r" && points[i+1] === "\n" ? 0 : points[i].length);
  }
  return spans.map(span => {
    if (!span || !Number.isInteger(span.start) || !Number.isInteger(span.end) ||
        span.start < 0 || span.end <= span.start || span.end > points.length)
      throw new RangeError("invalid source code-point span");
    return {start:offsets[span.start],end:offsets[span.end]};
  });
}

class ReferencePulseController {
  constructor({paint, requestFrame, cancelFrame}) {
    if (![paint,requestFrame,cancelFrame].every(fn=>typeof fn==="function"))
      throw new TypeError("paint, requestFrame and cancelFrame are required");
    this.paint=paint; this.requestFrame=requestFrame; this.cancelFrame=cancelFrame;
    this.active=false; this.frame=null; this.spans=[]; this.startedAt=null;
  }
  start({source, analyzedSource, documentId, analyzedDocumentId, selectedSpan,
         symbols, resolutions, tabVisible=true, panelVisible=true,
         cyclesPerMinute=100, pulseRGBA=[255,255,255,66]}) {
    this.stop();
    const rgba=pulseRGBA;
    if (!tabVisible || !panelVisible || !documentId || documentId!==analyzedDocumentId ||
        source!==analyzedSource || !Number.isFinite(cyclesPerMinute) ||
        cyclesPerMinute<=0 || cyclesPerMinute>100 || !Array.isArray(rgba) || rgba.length!==4 ||
        rgba.some(c=>!Number.isFinite(c)||c<0||c>255) || rgba[3]===0) return [];
    const semantic=resolveCorrelationSpans(selectedSpan,symbols,resolutions);
    if (!semantic.length) return [];
    this.spans=sourceSpansToUtf16(source,semantic);
    this.active=true;
    const tick=timestamp=>{
      if (!this.active) return;
      if (this.startedAt===null) this.startedAt=timestamp;
      const elapsed=Math.max(0,timestamp-this.startedAt);
      const phase=elapsed*cyclesPerMinute*2*Math.PI/60000;
      const factor=(1-Math.cos(phase))/2;
      const alpha=Number((rgba[3]/255*factor).toFixed(6));
      this.paint(this.spans,`rgba(${rgba[0]}, ${rgba[1]}, ${rgba[2]}, ${alpha})`);
      this.frame=this.requestFrame(tick);
    };
    this.frame=this.requestFrame(tick);
    return this.spans;
  }
  stop() {
    const wasActive=this.active;
    this.active=false;
    if (this.frame!==null) this.cancelFrame(this.frame);
    this.frame=null; this.spans=[]; this.startedAt=null;
    if (wasActive) this.paint([],null);
  }
  dispose() { this.stop(); }
}

function clampMapScale(scale, viewportHeight, documentHeight) {
  const fit = Math.min(1,Math.max(1,viewportHeight)/Math.max(1,documentHeight));
  return Math.max(fit,Math.min(1,Number.isFinite(scale)?scale:fit));
}

class InferMapZoomController {
  constructor({viewportHeight,documentHeight,fitted=true,scale=1}) {
    this.viewportHeight=viewportHeight; this.documentHeight=documentHeight; this.fitted=!!fitted;
    this.scale=this.fitted?this.minimumScale:clampMapScale(scale,viewportHeight,documentHeight);
    this.fitted=this.fitted || this.scale<=this.minimumScale+1e-12;
  }
  get minimumScale() {
    return Math.min(1,Math.max(1,this.viewportHeight)/Math.max(1,this.documentHeight));
  }
  setGeometry(viewportHeight,documentHeight) {
    const oldFit=this.minimumScale;
    const oldScale=this.scale;
    this.viewportHeight=viewportHeight; this.documentHeight=documentHeight;
    this.scale=this.fitted ? this.minimumScale :
      clampMapScale(oldScale<1?oldScale*this.minimumScale/oldFit:oldScale,viewportHeight,documentHeight);
    this.fitted=this.scale<=this.minimumScale+1e-12;
    return this.scale;
  }
  setScale(next) {
    this.scale=clampMapScale(next,this.viewportHeight,this.documentHeight);
    this.fitted=this.scale<=this.minimumScale+1e-12;
    return this.scale;
  }
  zoomWheel({deltaY,deltaMode=0,inverted=false}) {
    if (!Number.isFinite(deltaY)) return this.scale;
    const pixels=deltaY*(deltaMode===1?16:deltaMode===2?this.viewportHeight:1);
    const steps=Math.max(-20,Math.min(20,(inverted?pixels:-pixels)/120));
    return this.setScale(this.scale*Math.pow(1.25,steps));
  }
  restore({scale,fitted}) {
    this.fitted=!!fitted;
    return this.setScale(this.fitted?this.minimumScale:scale);
  }
}

export {resolveCorrelationSpans,sourceSpansToUtf16,ReferencePulseController,clampMapScale,InferMapZoomController};

