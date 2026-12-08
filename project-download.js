const projectFiles = [
  "index.html", "codes.html", "style.css", "courses.js", "app.js",
  "codes.js", "project-download.js", "README.md"
];

function crc32(bytes) {
  let checksum = 0xffffffff;
  for (const byte of bytes) {
    checksum ^= byte;
    for (let bit = 0; bit < 8; bit++) {
      checksum = (checksum >>> 1) ^ ((checksum & 1) ? 0xedb88320 : 0);
    }
  }
  return (checksum ^ 0xffffffff) >>> 0;
}

function createZip(files) {
  const encoder = new TextEncoder();
  const records = [];
  const directory = [];
  let offset = 0;
  let directoryLength = 0;

  for (const { name, bytes } of files) {
    const filename = encoder.encode(name);
    const checksum = crc32(bytes);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(12, 33, true);
    local.setUint32(14, checksum, true);
    local.setUint32(18, bytes.length, true);
    local.setUint32(22, bytes.length, true);
    local.setUint16(26, filename.length, true);
    records.push(local.buffer, filename, bytes);

    const central = new DataView(new ArrayBuffer(46));
    central.setUint32(0, 0x02014b50, true);
    central.setUint16(4, 20, true);
    central.setUint16(6, 20, true);
    central.setUint16(14, 33, true);
    central.setUint32(16, checksum, true);
    central.setUint32(20, bytes.length, true);
    central.setUint32(24, bytes.length, true);
    central.setUint16(28, filename.length, true);
    central.setUint32(42, offset, true);
    directory.push(central.buffer, filename);
    offset += local.byteLength + filename.length + bytes.length;
    directoryLength += central.byteLength + filename.length;
  }

  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, directoryLength, true);
  end.setUint32(16, offset, true);
  return new Blob([...records, ...directory, end.buffer], { type: "application/zip" });
}

function downloadFile(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.getElementById("download-project").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  const status = document.getElementById("project-status");
  if (location.protocol === "file:") {
    status.textContent = "أنت تشغّل الملفات محليًا. تعمل إعادة تنزيل الحزمة عند فتح الموقع عبر HTTPS أو خادم محلي.";
    return;
  }
  button.disabled = true;
  status.textContent = "جارٍ تجهيز الملفات…";
  try {
    const files = await Promise.all(projectFiles.map(async (name) => {
      const response = await fetch("./" + name, { cache: "no-cache" });
      if (!response.ok) throw new Error(name);
      return { name, bytes: new Uint8Array(await response.arrayBuffer()) };
    }));
    files.push({ name: ".nojekyll", bytes: new Uint8Array() });
    downloadFile(createZip(files), "masar-code-github.zip");
    status.textContent = "حزمة المشروع جاهزة.";
  } catch {
    status.textContent = "تعذّر تجهيز الحزمة. أعد المحاولة بعد التحقق من الاتصال.";
  } finally {
    button.disabled = false;
  }
});
