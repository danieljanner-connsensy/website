/* ConnSensy V27.1: opaque H.264 transport with an explicit grayscale alpha plane.
   Desktop keeps the known-working native WebM path. iOS/iPadOS uses the tested
   color+mask representation without ever displaying the packed video directly. */
(() => {
 'use strict';
 function needsPacked(n=typeof navigator==='undefined'?{}:navigator){
   return /iPhone|iPad|iPod/i.test(n.userAgent||'')||
     (/Mac/i.test(n.platform||'')&&Number(n.maxTouchPoints)>1);
 }
 function source(url,packed){
   if(!packed)return url;
   const m=/^\/clara\/([a-z0-9_-]+)\.webm$/i.exec(url);
   if(!m)throw Error('Fonte de mídia não reconhecida');
   return '/clara/alpha/'+m[1]+'.mp4?v=27.1-alpha1';
 }
 function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
 function transparency(image){
   const c=canvas(32,32),ctx=c.getContext('2d',{willReadFrequently:true});
   if(!ctx)throw Error('Canvas indisponível');
   ctx.drawImage(image,0,0,32,32);
   const pixels=ctx.getImageData(0,0,32,32).data;
   let clear=0,solid=0;
   for(let i=3;i<pixels.length;i+=4){if(pixels[i]<16)clear++;if(pixels[i]>235)solid++}
   return clear>=32&&solid>=32;
 }
 function make2D(w,h){
   const out=canvas(w,h),ctx=out.getContext('2d',{alpha:true});
   const packed=canvas(w*2,h),input=packed.getContext('2d',{willReadFrequently:true});
   if(!ctx||!input)throw Error('Canvas 2D indisponível');
   const image=ctx.createImageData(w,h);
   return {name:'Canvas 2D',canvas:out,draw(v){
     input.drawImage(v,0,0,w*2,h);
     const rgb=input.getImageData(0,0,w,h).data,mask=input.getImageData(w,0,w,h).data;
     for(let i=0;i<rgb.length;i+=4){
       image.data[i]=rgb[i];image.data[i+1]=rgb[i+1];image.data[i+2]=rgb[i+2];
       const a=mask[i];image.data[i+3]=a<=3?0:a>=252?255:a;
     }
     ctx.putImageData(image,0,0)
   },dispose(){out.width=1;packed.width=1}};
 }
 function makeGL(w,h){
   const out=canvas(w,h),gl=out.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false});
   if(!gl)throw Error('WebGL indisponível');
   function shader(type,src){
     const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
     if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('Shader indisponível');
     return s
   }
   const vs=shader(gl.VERTEX_SHADER,'attribute vec2 p;attribute vec2 t;varying vec2 uv;void main(){gl_Position=vec4(p,0.0,1.0);uv=t;}');
   const fs=shader(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 uv;uniform sampler2D frame;uniform vec2 size;void main(){float x=(0.5+uv.x*(size.x-1.0))/(2.0*size.x);float y=(0.5+uv.y*(size.y-1.0))/size.y;vec3 rgb=texture2D(frame,vec2(x,y)).rgb;float a=texture2D(frame,vec2(x+0.5,y)).r;a=a<0.012?0.0:(a>0.988?1.0:a);gl_FragColor=vec4(rgb,a);}');
   const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);
   if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('WebGL indisponível');
   gl.useProgram(program);gl.uniform2f(gl.getUniformLocation(program,'size'),w,h);
   const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);
   gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,0,0,1,-1,1,0,-1,1,0,1,1,1,1,1]),gl.STATIC_DRAW);
   for(const [name,offset] of [['p',0],['t',8]]){const i=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,2,gl.FLOAT,false,16,offset)}
   const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.uniform1i(gl.getUniformLocation(program,'frame'),0);
   gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
   gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.disable(gl.BLEND);
   return {name:'WebGL',canvas:out,draw(v){
     if(gl.isContextLost())throw Error('WebGL: contexto perdido');
     gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,v);
     if(gl.getError()!==gl.NO_ERROR)throw Error('WebGL: vídeo indisponível como textura');
     gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
   },dispose(){gl.deleteTexture(tex);gl.deleteBuffer(buf);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);out.width=1}};
 }
 function createRenderer(w,h=w){
   let r=null,lastVideo=null,lastTime=-1;
   function reset(){lastVideo=null;lastTime=-1}
   function select(){if(r)return;try{r=makeGL(w,h)}catch{r=make2D(w,h)}}
   function fallback(){r?.dispose();r=make2D(w,h);reset()}
   return {
     frame(video,check=false){
       if(video.readyState<2||video.videoWidth!==2*w||video.videoHeight!==h)throw Error('Quadro alfa indisponível ou dimensão incorreta');
       select();
       // Redraw in the same JS turn as the consumer drawImage. The GL drawing
       // buffer can be discarded between browser animation callbacks.
       function paint(){
         const time=Math.floor(video.currentTime*24+0.0001);
         if(r.name==='WebGL'||check||lastVideo!==video||lastTime!==time){r.draw(video);lastVideo=video;lastTime=time}
         if(check&&!transparency(r.canvas))throw Error('O quadro não contém transparência válida');
       }
       try{paint()}catch(err){if(r.name!=='WebGL')throw err;fallback();paint()}
       return r.canvas
     },
     dispose(){r?.dispose();r=null;reset()},
     get mode(){return r?.name||null}
   }
 }
 window.CLARA_ALPHA=Object.freeze({needsPacked,source,createRenderer,transparency});
})();
