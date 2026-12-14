(function (global) {
  "use strict";
  var VERSION = "1.0.0";
  var CSS = `
@font-face{font-family:IKCVazir;src:local("Vazirmatn"),local("Vazir");font-display:swap}
.ikc-root,.ikc-root *{box-sizing:border-box}
.ikc-root{font-family:IKCVazir,Vazirmatn,Tahoma,sans-serif;direction:rtl;color:#20242b;width:100%;max-width:340px;position:relative;font-size:14px}
.ikc-anchor{height:58px;border:1px solid #d8dce2;border-radius:10px;background:#fff;display:flex;align-items:center;padding:0 14px;gap:12px;cursor:pointer;box-shadow:0 2px 8px #1018280d;transition:border-color .2s,box-shadow .2s}
.ikc-anchor:hover{border-color:#aab2bf;box-shadow:0 3px 12px #10182812}
.ikc-check{width:23px;height:23px;border:1.7px solid #aeb5bf;border-radius:6px;display:grid;place-items:center;background:#fff;flex:none}
.ikc-label{font-size:14px;color:#303640;flex:1}
.ikc-brand{font-size:10px;color:#9299a4;direction:ltr;white-space:nowrap}
.ikc-panel{position:absolute;z-index:99999;right:0;top:calc(100% + 10px);width:min(330px,calc(100vw - 24px));padding:14px;border:1px solid #e0e4ea;border-radius:13px;background:#fff;box-shadow:0 14px 45px #10182826}
.ikc-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:11px}
.ikc-title{font-size:14px;font-weight:700}
.ikc-actions{display:flex;gap:5px}
.ikc-icon{width:30px;height:30px;border:0;border-radius:8px;background:#f2f4f7;color:#596273;display:grid;place-items:center;cursor:pointer}
.ikc-icon:hover{background:#e8ebf0}
.ikc-stage{width:100%;aspect-ratio:250/150;position:relative;overflow:hidden;border-radius:8px;background:#eef1f5;touch-action:none;user-select:none}
.ikc-bg{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}
.ikc-piece{position:absolute;left:0;top:0;width:24%;height:100%;object-fit:fill;pointer-events:none;filter:drop-shadow(0 1px 2px #0005)}
.ikc-track{height:44px;margin-top:12px;position:relative;border-radius:8px;background:#f0f2f5;border:1px solid #e1e5eb;touch-action:none;user-select:none}
.ikc-progress{position:absolute;right:auto;left:0;top:0;height:100%;width:0;background:#dcecff;border-radius:7px}
.ikc-handle{position:absolute;left:0;top:0;width:42px;height:42px;border-radius:7px;border:1px solid #d6dbe3;background:#fff;color:#4e5969;display:grid;place-items:center;box-shadow:0 1px 4px #10182820;cursor:grab;touch-action:none}
.ikc-handle:active{cursor:grabbing}
.ikc-hint{position:absolute;inset:0;display:grid;place-items:center;color:#8b929d;font-size:12px;pointer-events:none}
.ikc-status{min-height:20px;margin-top:9px;font-size:11px;color:#7a8492;text-align:center}
.ikc-root svg{width:17px;height:17px;display:block;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ikc-overlay{position:fixed;inset:0;z-index:99998;background:transparent}
@media(prefers-reduced-motion:no-preference){.ikc-anchor,.ikc-icon,.ikc-handle{transition:all .16s ease}}
`;
  var ICONS = {
    check:'<path d="m5 12 4 4L19 6"/>',
    arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    refresh:'<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M5.6 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.4-3"/>',
    close:'<path d="m18 6-12 12M6 6l12 12"/>'
  };
  function svg(name){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[name]||'')+'</svg>';}
  function dataUrl(value){
    if(typeof value==="string") return value.indexOf("data:")===0?value:"data:image/png;base64,"+value;
    if(value && value.type==="Buffer" && Array.isArray(value.data)) value=value.data;
    if(Array.isArray(value)) return "data:image/png;base64,"+btoa(value.map(function(n){return String.fromCharCode(n)}).join(""));
    return "";
  }
  function injectFont(base64){
    if(!base64 || injectFont.done) return;
    var style=document.createElement("style");
    style.textContent='@font-face{font-family:IKCVazir;src:url(data:font/ttf;base64,'+base64+') format("truetype");font-weight:100 900;font-display:swap}';
    document.head.appendChild(style); injectFont.done=true;
  }
  function IranKingCaptcha(options){
    if(!(this instanceof IranKingCaptcha)) return new IranKingCaptcha(options);
    this.options=Object.assign({create:"captcha/create",verify:"captcha/verify",theme:"light",language:"fa",label:"من ربات نیستم",challenge:"قطعه را در جای درست قرار دهید",success:"تأیید شد",error:"دوباره تلاش کنید",tolerance:7,credentials:"include",fontBase64:""},options||{});
    injectFont(this.options.fontBase64);
    this.verified=false; this.token=null; this.dragging=false; this.trail={x:[0],y:[0]};
  }
  IranKingCaptcha.prototype.mount=function(target){
    var el=typeof target==="string"?document.querySelector(target):target;
    if(!el) throw new Error("IranKingCaptcha: mount target not found");
    this.el=el; el.innerHTML="";
    var root=document.createElement("div"); root.className="ikc-root"; root.dir="rtl";
    root.innerHTML='<button type="button" class="ikc-anchor"><span class="ikc-check"></span><span class="ikc-label"></span><span class="ikc-brand">IranKingCaptcha</span></button>';
    root.querySelector(".ikc-label").textContent=this.options.label;
    root.querySelector(".ikc-anchor").addEventListener("click",this.open.bind(this));
    el.appendChild(root); this.root=root; return this;
  };
  IranKingCaptcha.prototype.open=function(){
    if(this.verified||this.panel) return;
    var self=this, panel=document.createElement("section"); panel.className="ikc-panel";
    panel.innerHTML='<div class="ikc-head"><span class="ikc-title"></span><span class="ikc-actions"><button type="button" class="ikc-icon ikc-reload" aria-label="بارگذاری مجدد">'+svg("refresh")+'</button><button type="button" class="ikc-icon ikc-close" aria-label="بستن">'+svg("close")+'</button></span></div><div class="ikc-stage"><img class="ikc-bg" draggable="false"><img class="ikc-piece" draggable="false"></div><div class="ikc-track"><div class="ikc-progress"></div><span class="ikc-hint"></span><button type="button" class="ikc-handle" aria-label="جابجایی قطعه">'+svg("arrow")+'</button></div><div class="ikc-status" role="status"></div>';
    panel.querySelector(".ikc-title").textContent=this.options.challenge;
    panel.querySelector(".ikc-hint").textContent="برای تکمیل، بکشید";
    this.root.appendChild(panel); this.panel=panel;
    panel.querySelector(".ikc-close").onclick=function(){self.close()};
    panel.querySelector(".ikc-reload").onclick=function(){self.load()};
    this.bindDrag(); this.load();
    this.outside=function(e){if(!self.root.contains(e.target))self.close()};
    setTimeout(function(){document.addEventListener("pointerdown",self.outside)},0);
  };
  IranKingCaptcha.prototype.close=function(){if(this.panel){this.panel.remove();this.panel=null}if(this.outside)document.removeEventListener("pointerdown",this.outside)};
  IranKingCaptcha.prototype.request=function(url,init){
    if(typeof url==="function") return Promise.resolve(url(init));
    return fetch(url,Object.assign({credentials:this.options.credentials},init||{})).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json()});
  };
  IranKingCaptcha.prototype.load=function(){
    var self=this; if(!this.panel)return;
    var status=this.panel.querySelector(".ikc-status"); status.textContent="در حال بارگذاری…";
    this.panel.querySelector(".ikc-handle").style.left="0px";
    this.panel.querySelector(".ikc-piece").style.left="5px";
    this.panel.querySelector(".ikc-progress").style.width="0";
    this.trail={x:[0],y:[0]};
    this.request(this.options.create,{method:"GET"}).then(function(data){
      self.captcha=data; var bg=data.background||data.data&&data.data.background, piece=data.slider||data.data&&data.data.slider;
      self.panel.querySelector(".ikc-bg").src=dataUrl(bg);
      self.panel.querySelector(".ikc-piece").src=dataUrl(piece);
      status.textContent="";
    }).catch(function(e){status.textContent="خطا در دریافت کپچا";if(self.options.onError)self.options.onError(e)});
  };
  IranKingCaptcha.prototype.bindDrag=function(){
    var self=this, handle=this.panel.querySelector(".ikc-handle"), track=this.panel.querySelector(".ikc-track");
    handle.addEventListener("pointerdown",function(e){if(!self.captcha)return;self.dragging=true;self.startX=e.clientX;self.startY=e.clientY;self.startLeft=parseFloat(handle.style.left)||0;self.trail={x:[0],y:[0]};handle.setPointerCapture(e.pointerId)});
    handle.addEventListener("pointermove",function(e){
      if(!self.dragging)return;
      var max=track.clientWidth-handle.offsetWidth, x=Math.max(0,Math.min(max,self.startLeft+e.clientX-self.startX)), y=e.clientY-self.startY;
      handle.style.left=x+"px";self.panel.querySelector(".ikc-progress").style.width=(x+handle.offsetWidth)+"px";
      var stage=self.panel.querySelector(".ikc-stage"), ratio=stage.clientWidth/track.clientWidth;
      self.panel.querySelector(".ikc-piece").style.left=(5+x*ratio*0.86)+"px";
      self.trail.x.push(x);self.trail.y.push(y);
    });
    handle.addEventListener("pointerup",function(){if(!self.dragging)return;self.dragging=false;self.submit()});
    handle.addEventListener("pointercancel",function(){if(self.dragging){self.dragging=false;self.load()}});
  };
  IranKingCaptcha.prototype.submit=function(){
    var self=this, track=this.panel.querySelector(".ikc-track"), handle=this.panel.querySelector(".ikc-handle");
    var x=(parseFloat(handle.style.left)||0)/(track.clientWidth-handle.offsetWidth)*225;
    var body={response:5+0.86*x,trail:this.trail};
    this.panel.querySelector(".ikc-status").textContent="در حال بررسی…";
    (typeof this.options.verify==="function" ? Promise.resolve(this.options.verify(body.response,body.trail)) : this.request(this.options.verify,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)})).then(function(result){
      if(result&&result.result==="success"&&result.token){
        self.verified=true;self.token=result.token;self.close();
        var check=self.root.querySelector(".ikc-check");check.innerHTML=svg("check");check.style.color="#16a36a";check.style.borderColor="#16a36a";
        self.root.querySelector(".ikc-label").textContent=self.options.success;
        if(self.options.onSuccess)self.options.onSuccess(result.token);
      }else{self.panel.querySelector(".ikc-status").textContent=self.options.error;setTimeout(function(){self.load()},650)}
    }).catch(function(e){self.panel.querySelector(".ikc-status").textContent="خطا در اعتبارسنجی";if(self.options.onError)self.options.onError(e)});
  };
  IranKingCaptcha.prototype.reset=function(){this.verified=false;this.token=null;if(this.root){this.root.querySelector(".ikc-check").innerHTML="";this.root.querySelector(".ikc-label").textContent=this.options.label}};
  IranKingCaptcha.prototype.destroy=function(){this.close();if(this.el)this.el.innerHTML="";this.el=null;this.root=null};
  IranKingCaptcha.render=function(target,options){return new IranKingCaptcha(options).mount(target)};
  IranKingCaptcha.version=VERSION;
  global.IranKingCaptcha=IranKingCaptcha;
})(typeof window!=="undefined"?window:this);
