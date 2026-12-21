export async function createProductAdVideo({ image, images, title, description, regularPrice, offerPrice, duration = 10, script = "", voiceBlob, onProgress }) {
  const imageFiles = Array.isArray(images) && images.length ? images : (image ? [image] : []);
  if (!imageFiles.length) throw new Error("পণ্যের ছবি নির্বাচন করুন।");
  if (!voiceBlob) throw new Error("আগে AI বাংলা ভয়েস তৈরি করুন।");
  if (!("MediaRecorder" in window)) throw new Error("এই ব্রাউজারে ভিডিও তৈরি সমর্থিত নয়। Chrome দিয়ে চেষ্টা করুন।");

  const canvas = document.createElement("canvas");
  canvas.width = 720; canvas.height = 1280;
  const ctx = canvas.getContext("2d");
  const photos = await Promise.all(imageFiles.map(loadImage));
  const stream = canvas.captureStream(30);
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) throw new Error("এই ব্রাউজারে অডিও মিক্সিং সমর্থিত নয়। Chrome দিয়ে চেষ্টা করুন।");

  let audioContext;
  let audioStream;
  let voiceSource;
  try {
    audioContext = new AudioContextClass();
    await audioContext.resume();
    const voiceBuffer = await audioContext.decodeAudioData(await voiceBlob.arrayBuffer());
    const destination = audioContext.createMediaStreamDestination();
    const compressor = audioContext.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.knee.value = 16;
    compressor.ratio.value = 3;
    compressor.attack.value = 0.006;
    compressor.release.value = 0.22;
    compressor.connect(destination);

    const musicGain = audioContext.createGain();
    musicGain.gain.value = 0.045;
    musicGain.connect(compressor);
    const notes = [261.63,329.63,392,329.63,293.66,349.23,440,349.23];
    const requestedSeconds = Math.max(1, Number(duration) || 10);
    // Never truncate narration: the video runs at least as long as the complete generated voice.
    const totalSeconds = Math.max(requestedSeconds, voiceBuffer.duration);
    const start = audioContext.currentTime + 0.18;

    for (let t=0, i=0; t<totalSeconds; t+=0.32, i++) {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      osc.type = "sine";
      osc.frequency.value = notes[i % notes.length];
      gain.gain.setValueAtTime(0.0001, start+t);
      gain.gain.exponentialRampToValueAtTime(0.42, start+t+0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start+t+0.28);
      osc.connect(gain);
      gain.connect(musicGain);
      osc.start(start+t);
      osc.stop(start+t+0.3);
    }

    const voiceGain = audioContext.createGain();
    voiceGain.gain.value = 1.0;
    voiceGain.connect(compressor);
    voiceSource = audioContext.createBufferSource();
    voiceSource.buffer = voiceBuffer;
    voiceSource.connect(voiceGain);
    audioStream = destination.stream;
    audioStream.getAudioTracks().forEach(track => stream.addTrack(track));

    const mimeType = ["video/mp4;codecs=h264,aac","video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"].find(type => MediaRecorder.isTypeSupported(type)) || "";
    const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
    const chunks = [];
    recorder.ondataavailable = event => { if (event.data?.size) chunks.push(event.data); };
    const finished = new Promise((resolve, reject) => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: recorder.mimeType || "video/webm" }));
      recorder.onerror = () => reject(new Error("ভিডিও রেকর্ড করা যায়নি।"));
    });

    const totalMs = totalSeconds * 1000;
    const price = Number(offerPrice || regularPrice || 0);
    const oldPrice = Number(regularPrice || 0);
    const startedAt = performance.now();
    recorder.start(250);
    voiceSource.start(start);
    await new Promise(resolve => {
      const frame = now => {
        const elapsed = Math.min(now - startedAt, totalMs);
        const progress = elapsed / totalMs;
        const photoIndex = Math.min(photos.length - 1, Math.floor((elapsed / 1000) / Math.max(2, totalSeconds / photos.length)));
        drawFrame(ctx, photos[photoIndex], { title, description, price, oldPrice, progress, elapsed, script });
        onProgress?.(Math.round(progress * 100));
        if (elapsed < totalMs) requestAnimationFrame(frame);
        else { setTimeout(() => { recorder.stop(); resolve(); }, 220); }
      };
      requestAnimationFrame(frame);
    });

    const blob = await finished;
    stream.getTracks().forEach(track => track.stop());
    audioStream.getTracks().forEach(track => track.stop());
    await audioContext.close().catch(() => {});
    return { blob, extension: blob.type.includes("mp4") ? "mp4" : "webm", mimeType: blob.type };
  } catch (error) {
    stream.getTracks().forEach(track => track.stop());
    audioStream?.getTracks().forEach(track => track.stop());
    await audioContext?.close().catch(() => {});
    throw new Error(error instanceof Error ? error.message : "বাংলা ভয়েস ভিডিওতে যুক্ত করা যায়নি।");
  }
}
function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const url = URL.createObjectURL(source);
    image.onload = () => { URL.revokeObjectURL(url); resolve(image); };
    image.onerror = () => { URL.revokeObjectURL(url); reject(new Error("পণ্যের ছবিটি পড়া যায়নি।")); };
    image.src = url;
  });
}
function drawFrame(ctx, image, data) {
  const { title, description, price, oldPrice, progress } = data;
  const w = 720, h = 1280;
  const gradient = ctx.createLinearGradient(0,0,w,h);
  gradient.addColorStop(0,"#101c1a"); gradient.addColorStop(.55,"#172c27"); gradient.addColorStop(1,"#08110f");
  ctx.fillStyle = gradient; ctx.fillRect(0,0,w,h);
  ctx.fillStyle = "rgba(219,181,94,.12)"; ctx.beginPath(); ctx.arc(580,230,210+Math.sin(progress*8)*10,0,Math.PI*2); ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = "#e4c47c"; ctx.font = "600 25px sans-serif"; ctx.fillText("MS HABIB STORE",360,78);
  ctx.fillStyle = "#fff"; ctx.font = "bold 43px sans-serif";
  wrapText(ctx, String(title || "বিশেষ পণ্য"), 360, 155, 610, 52, 2);
  const maxW=560, maxH=580, scale=Math.min(maxW/image.width,maxH/image.height)*(1.02+progress*.09);
  const iw=image.width*scale, ih=image.height*scale;
  const x=(w-iw)/2, y=280+(maxH-ih)/2-Math.sin(progress*Math.PI)*22;
  ctx.save(); ctx.shadowColor="#0009"; ctx.shadowBlur=35; ctx.shadowOffsetY=18;
  roundedRect(ctx,x-16,y-16,iw+32,ih+32,30); ctx.fillStyle="#f7f5ee"; ctx.fill(); ctx.clip();
  ctx.drawImage(image,x,y,iw,ih); ctx.restore();
  ctx.fillStyle="#f0c76c"; roundedRect(ctx,70,900,580,78,24); ctx.fill();
  ctx.fillStyle="#17221d"; ctx.font="bold 32px sans-serif"; ctx.fillText(oldPrice>price ? "বিশেষ অফার চলছে!" : "এখনই অর্ডার করুন",360,950);
  ctx.fillStyle="#fff"; ctx.font="bold 47px sans-serif"; ctx.fillText("৳ "+Number(price).toLocaleString("en-US"),360,1050);
  if(oldPrice>price){ctx.fillStyle="#c9d4cc";ctx.font="27px sans-serif";ctx.fillText("আগের দাম: ৳ "+oldPrice.toLocaleString("en-US"),360,1094);ctx.strokeStyle="#f4c36b";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(205,1083);ctx.lineTo(515,1083);ctx.stroke();}
  ctx.fillStyle="#d5ded8";ctx.font="22px sans-serif";wrapText(ctx,String(description||""),360,1145,620,31,2);
  ctx.fillStyle="#e4c47c";ctx.font="bold 25px sans-serif";ctx.fillText("অর্ডার করতে MS HABIB STORE-এ যোগাযোগ করুন",360,1230);
  ctx.fillStyle="rgba(255,255,255,.35)";roundedRect(ctx,210,1250,300,7,4);ctx.fill();
  ctx.fillStyle="#e4c47c";roundedRect(ctx,210,1250,300*progress,7,4);ctx.fill();
}
function wrapText(ctx,text,x,y,maxWidth,lineHeight,maxLines=3){
  const words=text.split(/\s+/); let line="", lines=[];
  for(const word of words){const test=line?line+" "+word:word;if(ctx.measureText(test).width>maxWidth&&line){lines.push(line);line=word;}else line=test;}
  if(line)lines.push(line);
  lines.slice(0,maxLines).forEach((item,i)=>ctx.fillText(item,x,y+i*lineHeight));
}
function roundedRect(ctx,x,y,w,h,r){
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);
}
