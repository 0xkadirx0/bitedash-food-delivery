const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const out = path.join(root, "build", "pptx");

fs.rmSync(out, { recursive: true, force: true });
for (const directory of [
  "_rels",
  "docProps",
  "ppt",
  "ppt/_rels",
  "ppt/slides",
  "ppt/slides/_rels",
  "ppt/slideLayouts",
  "ppt/slideLayouts/_rels",
  "ppt/slideMasters",
  "ppt/slideMasters/_rels",
  "ppt/theme",
  "ppt/media"
]) {
  fs.mkdirSync(path.join(out, directory), { recursive: true });
}

const slides = [
  {
    title: "BiteDash",
    subtitle: "Online Food Delivery Web App",
    bullets: [
      "A responsive web app for browsing restaurants and ordering meals.",
      "Includes search, filters, cart, promo codes, checkout, and tracking.",
      "Built with modular JavaScript, validation, persistence, and tests."
    ]
  },
  {
    title: "Project Team",
    subtitle: "BiteDash Food Delivery",
    bullets: [
      "AbdulKader Barakat - 229913331",
      "Sami Atalay Serbet - 2309111039",
      "Fadel Sarraj - 220911541",
      "Abdulilah Al Rifai - 2309116154",
      "Ahmet Masri - 2309116264"
    ]
  },
  {
    title: "Problem",
    subtitle: "Food ordering needs speed and reliability",
    bullets: [
      "Customers need to compare restaurants quickly.",
      "The cart must calculate totals correctly before checkout.",
      "Checkout must prevent invalid orders and missing delivery details."
    ]
  },
  {
    title: "User Workflow",
    subtitle: "Browse, choose, checkout, track",
    bullets: [
      "Users search restaurants or meals and filter by cuisine.",
      "They add menu items to a restaurant-specific cart.",
      "They apply a promo code, enter delivery details, and place the order."
    ],
    image: "bitedash-desktop.png"
  },
  {
    title: "Technical Architecture",
    subtitle: "Separated UI from business logic",
    bullets: [
      "src/store.js owns restaurant data, cart rules, totals, promos, validation, and order creation.",
      "src/app.js renders the UI and handles user events.",
      "server.js serves the app locally with safe path resolution and security headers."
    ]
  },
  {
    title: "Robustness",
    subtitle: "Edge cases handled before they become bugs",
    bullets: [
      "Prevents empty carts, invalid menu IDs, weak phone numbers, and short addresses.",
      "Clamps quantities to a safe range from 1 to 10.",
      "Checks restaurant minimum order and promo-code minimum subtotal.",
      "Escapes user-controlled content before rendering it."
    ]
  },
  {
    title: "Testing And Documentation",
    subtitle: "Submission-ready project",
    bullets: [
      "Automated tests cover totals, promo discounts, validation, order creation, and invalid items.",
      "README includes screenshots, run steps, test steps, and technical explanation.",
      "The screenshots directory contains desktop and mobile captures of the running app."
    ],
    image: "bitedash-restaurants.png"
  },
  {
    title: "Future Work",
    subtitle: "How BiteDash could become production ready",
    bullets: [
      "Add user accounts, restaurant admin dashboard, and backend database.",
      "Integrate payment gateway and real courier tracking map.",
      "Add accessibility audits, CI tests, and deployment to a public hosting service."
    ]
  }
];

function esc(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function textShape(id, x, y, cx, cy, text, size, bold = false, color = "1F252D") {
  return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="Text ${id}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></p:spPr><p:txBody><a:bodyPr wrap="square"/><a:lstStyle/><a:p><a:r><a:rPr lang="en-US" sz="${size}"${bold ? ' b="1"' : ""}><a:solidFill><a:srgbClr val="${color}"/></a:solidFill></a:rPr><a:t>${esc(text)}</a:t></a:r></a:p></p:txBody></p:sp>`;
}

function bulletShape(id, x, y, cx, cy, bullets) {
  return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="Bullets ${id}"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></p:spPr><p:txBody><a:bodyPr wrap="square"/><a:lstStyle/>${bullets.map((bullet) => `<a:p><a:pPr marL="342900" indent="-171450"><a:buChar char="•"/></a:pPr><a:r><a:rPr lang="en-US" sz="2350"><a:solidFill><a:srgbClr val="1F252D"/></a:solidFill></a:rPr><a:t>${esc(bullet)}</a:t></a:r></a:p>`).join("")}</p:txBody></p:sp>`;
}

function imageShape(id, relId, x, y, cx, cy) {
  return `<p:pic><p:nvPicPr><p:cNvPr id="${id}" name="Screenshot ${id}"/><p:cNvPicPr/><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="${relId}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>`;
}

function slideXml(slide) {
  const hasImage = Boolean(slide.image);
  const bulletWidth = hasImage ? 4500000 : 10400000;
  const shapes = [
    textShape(2, 520000, 360000, 11200000, 620000, slide.title, 4300, true, "D14D2F"),
    textShape(3, 540000, 1020000, 10400000, 420000, slide.subtitle, 2200, false, "66717F"),
    bulletShape(4, 620000, 1780000, bulletWidth, 4300000, slide.bullets)
  ];
  if (hasImage) shapes.push(imageShape(5, "rId2", 5560000, 1740000, 6100000, 3600000));
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:bg><p:bgPr><a:solidFill><a:srgbClr val="F8FAF7"/></a:solidFill></p:bgPr></p:bg><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>${shapes.join("")}</p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sld>`;
}

function slideRels(slide) {
  const imageRel = slide.image ? `<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/${slide.image}"/>` : "";
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>${imageRel}</Relationships>`;
}

slides.forEach((slide, index) => {
  fs.writeFileSync(path.join(out, "ppt", "slides", `slide${index + 1}.xml`), slideXml(slide));
  fs.writeFileSync(path.join(out, "ppt", "slides", "_rels", `slide${index + 1}.xml.rels`), slideRels(slide));
});

for (const image of ["bitedash-desktop.png", "bitedash-restaurants.png"]) {
  const source = path.join(root, "screenshots", image);
  if (fs.existsSync(source)) fs.copyFileSync(source, path.join(out, "ppt", "media", image));
}

fs.writeFileSync(path.join(out, "[Content_Types].xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>${slides.map((_, index) => `<Override PartName="/ppt/slides/slide${index + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join("")}<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/></Types>`);

fs.writeFileSync(path.join(out, "_rels", ".rels"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/></Relationships>`);

fs.writeFileSync(path.join(out, "ppt", "_rels", "presentation.xml.rels"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${slides.map((_, index) => `<Relationship Id="rId${index + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${index + 1}.xml"/>`).join("")}<Relationship Id="rId${slides.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/><Relationship Id="rId${slides.length + 2}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="theme/theme1.xml"/></Relationships>`);

fs.writeFileSync(path.join(out, "ppt", "presentation.xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId${slides.length + 1}"/></p:sldMasterIdLst><p:sldIdLst>${slides.map((_, index) => `<p:sldId id="${256 + index}" r:id="rId${index + 1}"/>`).join("")}</p:sldIdLst><p:sldSz cx="12192000" cy="6858000" type="screen16x9"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>`);

fs.writeFileSync(path.join(out, "ppt", "slideMasters", "slideMaster1.xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst></p:sldMaster>`);
fs.writeFileSync(path.join(out, "ppt", "slideMasters", "_rels", "slideMaster1.xml.rels"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/></Relationships>`);
fs.writeFileSync(path.join(out, "ppt", "slideLayouts", "slideLayout1.xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank" preserve="1"><p:cSld name="Blank"><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`);
fs.writeFileSync(path.join(out, "ppt", "slideLayouts", "_rels", "slideLayout1.xml.rels"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/></Relationships>`);
fs.writeFileSync(path.join(out, "ppt", "theme", "theme1.xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="BiteDash"><a:themeElements><a:clrScheme name="BiteDash"><a:dk1><a:srgbClr val="1F252D"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="66717F"/></a:dk2><a:lt2><a:srgbClr val="F8FAF7"/></a:lt2><a:accent1><a:srgbClr val="D14D2F"/></a:accent1><a:accent2><a:srgbClr val="2F8F5B"/></a:accent2><a:accent3><a:srgbClr val="246B9F"/></a:accent3><a:accent4><a:srgbClr val="F2B84B"/></a:accent4><a:accent5><a:srgbClr val="B73535"/></a:accent5><a:accent6><a:srgbClr val="DFE5EC"/></a:accent6><a:hlink><a:srgbClr val="246B9F"/></a:hlink><a:folHlink><a:srgbClr val="2F8F5B"/></a:folHlink></a:clrScheme><a:fontScheme name="BiteDash"><a:majorFont><a:latin typeface="Aptos Display"/></a:majorFont><a:minorFont><a:latin typeface="Aptos"/></a:minorFont></a:fontScheme><a:fmtScheme name="BiteDash"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>`);
fs.writeFileSync(path.join(out, "docProps", "core.xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>BiteDash Food Delivery</dc:title><dc:creator>Abdul</dc:creator><cp:lastModifiedBy>Abdul</cp:lastModifiedBy><dcterms:created xsi:type="dcterms:W3CDTF">2026-05-11T00:00:00Z</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">2026-05-11T00:00:00Z</dcterms:modified></cp:coreProperties>`);
fs.writeFileSync(path.join(out, "docProps", "app.xml"), `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes"><Application>Codex</Application><PresentationFormat>On-screen Show (16:9)</PresentationFormat><Slides>${slides.length}</Slides></Properties>`);

function crc32(buffer) {
  let table = crc32.table;
  if (!table) {
    table = Array.from({ length: 256 }, (_, index) => {
      let value = index;
      for (let bit = 0; bit < 8; bit += 1) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
      return value >>> 0;
    });
    crc32.table = table;
  }
  let checksum = 0xffffffff;
  for (const byte of buffer) checksum = table[(checksum ^ byte) & 0xff] ^ (checksum >>> 8);
  return (checksum ^ 0xffffffff) >>> 0;
}

function listFiles(directory, prefix = "") {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolute = path.join(directory, entry.name);
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    return entry.isDirectory() ? listFiles(absolute, relative) : [{ absolute, relative }];
  });
}

function uint16(value) {
  const buffer = Buffer.alloc(2);
  buffer.writeUInt16LE(value);
  return buffer;
}

function uint32(value) {
  const buffer = Buffer.alloc(4);
  buffer.writeUInt32LE(value >>> 0);
  return buffer;
}

function createZip(sourceDirectory, destinationFile) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  for (const file of listFiles(sourceDirectory)) {
    const name = Buffer.from(file.relative.replace(/\\/g, "/"));
    const data = fs.readFileSync(file.absolute);
    const checksum = crc32(data);
    const localHeader = Buffer.concat([uint32(0x04034b50), uint16(20), uint16(0), uint16(0), uint16(0), uint16(0), uint32(checksum), uint32(data.length), uint32(data.length), uint16(name.length), uint16(0), name]);
    localParts.push(localHeader, data);
    const centralHeader = Buffer.concat([uint32(0x02014b50), uint16(20), uint16(20), uint16(0), uint16(0), uint16(0), uint16(0), uint32(checksum), uint32(data.length), uint32(data.length), uint16(name.length), uint16(0), uint16(0), uint16(0), uint16(0), uint32(0), uint32(offset), name]);
    centralParts.push(centralHeader);
    offset += localHeader.length + data.length;
  }
  const centralDirectory = Buffer.concat(centralParts);
  const localDirectory = Buffer.concat(localParts);
  const endRecord = Buffer.concat([uint32(0x06054b50), uint16(0), uint16(0), uint16(centralParts.length), uint16(centralParts.length), uint32(centralDirectory.length), uint32(localDirectory.length), uint16(0)]);
  fs.writeFileSync(destinationFile, Buffer.concat([localDirectory, centralDirectory, endRecord]));
}

createZip(out, path.join(root, "presentation.pptx"));
console.log(`Built BiteDash presentation.pptx with ${slides.length} slides.`);
