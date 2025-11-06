// // app/course/[courseId]/mindmap/_components/exportPdf.js
// import jsPDF from "jspdf";

// /**
//  * Generate a clean PDF with jsPDF (text + simple pills).
//  * No html2canvas → no CSS color parsing → no lab() crash.
//  */
// export async function exportMindmapPdf(data) {
//   const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
//   const pageW = doc.internal.pageSize.getWidth();
//   const pageH = doc.internal.pageSize.getHeight();

//   const marginX = 36;
//   let y = 48;

//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(18);
//   doc.text("Mind Map", marginX, y);
//   y += 16;

//   doc.setFont("helvetica", "normal");
//   doc.setFontSize(11);

//   const drawPill = (text) => {
//     const padX = 8, padY = 5;
//     const w = doc.getTextWidth(text) + padX * 2;
//     const h = 18;
//     const x = doc.lastAutoTable ? marginX : doc.internal.getCurrentPageInfo().pageContext._x || marginX; // robust
//     doc.setFillColor(209, 244, 168); // greener-lime
//     doc.roundedRect(x, y - h + 4, w, h, 9, 9, "F");
//     doc.setTextColor(11, 15, 25);
//     doc.text(text, x + padX, y + 1);
//     doc.internal.getCurrentPageInfo().pageContext._x = x + w + 6; // track cursor
//   };

//   const newLine = () => {
//     y += 24;
//     doc.internal.getCurrentPageInfo().pageContext._x = marginX;
//     if (y > pageH - 80) {
//       doc.addPage();
//       y = 48;
//     }
//   };

//   // sections
//   (data.mindmap ?? []).forEach((sec) => {
//     // title
//     doc.setTextColor(0, 0, 0);
//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(13);
//     doc.text(sec.title || "", marginX, y);
//     y += 10;

//     // pills
//     doc.setFont("helvetica", "normal");
//     doc.setFontSize(10);
//     doc.internal.getCurrentPageInfo().pageContext._x = marginX;
//     (sec.subtopics ?? []).forEach((s, i) => {
//       const w = doc.getTextWidth(String(s)) + 16;
//       const cx = (doc.internal.getCurrentPageInfo().pageContext._x || marginX) + w;
//       if (cx > pageW - marginX) newLine();
//       drawPill(String(s));
//     });
//     newLine();
//   });

//   // Cheat cards section
//   newLine();
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(16);
//   doc.setTextColor(0, 0, 0);
//   doc.text("Cheat Cards", marginX, y);
//   y += 12;

//   doc.setFont("helvetica", "normal");
//   doc.setFontSize(11);
//   (data.cheatsheet ?? []).forEach((c) => {
//     // notched card imitation with two boxes
//     const cardW = pageW - marginX * 2;
//     const h = 60;
//     doc.setFillColor(240, 241, 245);
//     doc.roundedRect(marginX, y, cardW, h, 14, 14, "F");
//     // notch
//     doc.setFillColor(24, 216, 96); // lime notch
//     doc.triangle(marginX + cardW - 44, y, marginX + cardW, y, marginX + cardW, y + 44, "F");

//     // text
//     doc.setTextColor(0, 0, 0);
//     doc.setFont("helvetica", "bold"); doc.setFontSize(12);
//     doc.text(c.topic || "", marginX + 12, y + 18);
//     doc.setFont("helvetica", "normal"); doc.setFontSize(10);
//     doc.setTextColor(55, 65, 81);
//     doc.text(doc.splitTextToSize(c.summary || "", cardW - 24), marginX + 12, y + 36);

//     y += h + 10;
//     if (y > pageH - 80) { doc.addPage(); y = 48; }
//   });

//   doc.save("mindmap.pdf");
// }


//------------------------------------------


// import jsPDF from "jspdf";

// /**
//  * Create a clean PDF:
//  *  - Page 1: Section titles + wrapped subtopic pills (no overlap)
//  *  - Page 2: Simplified radial overview (center + dotted connectors + section labels)
//  */
// export async function exportMindmapPdf(data) {
//   const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
//   const pageW = doc.internal.pageSize.getWidth();
//   const pageH = doc.internal.pageSize.getHeight();

//   const marginX = 36;
//   const lineGap = 22;
//   let y = 56;

//   // ---------- Helpers ----------
//   const setRGB = (r, g, b) => doc.setTextColor(r, g, b);

//   const drawTitle = (txt) => {
//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(20);
//     setRGB(0, 0, 0);
//     doc.text(txt, marginX, y);
//     y += 20;
//   };

//   const ensureSpace = (need = 40) => {
//     if (y + need > pageH - 40) {
//       doc.addPage();
//       y = 56;
//     }
//   };

//   // pill flow layout
//   const pillsRow = (arr) => {
//     const padX = 10, padY = 6, h = 22, round = 11;
//     let x = marginX;
//     doc.setFont("helvetica", "normal");
//     doc.setFontSize(11);

//     arr.forEach((t, idx) => {
//       const txt = String(t);
//       const w = doc.getTextWidth(txt) + padX * 2;

//       // wrap to next line
//       if (x + w > pageW - marginX) {
//         y += lineGap;
//         ensureSpace(h + 10);
//         x = marginX;
//       }

//       // draw pill
//       doc.setFillColor(209, 244, 168);       // greener-lime
//       doc.roundedRect(x, y - h + 6, w, h, round, round, "F");
//       setRGB(11, 15, 25);
//       doc.text(txt, x + padX, y + 1);

//       x += w + 8;
//     });

//     y += lineGap;
//   };
//   // ---------- End helpers ----------

//   // Page 1: Mind Map title
//   drawTitle("Mind Map");
//   y += 4;

//   // Sections with wrapped pills
//   (data.mindmap ?? []).forEach((sec) => {
//     ensureSpace(50);
//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(14);
//     setRGB(0, 0, 0);
//     doc.text(sec.title || "", marginX, y);
//     y += 14;

//     pillsRow(sec.subtopics ?? []);
//     y += 6;
//   });

//   // Cheat Cards heading
//   ensureSpace(30);
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(18);
//   setRGB(0, 0, 0);
//   doc.text("Cheat Cards", marginX, y);
//   y += 16;

//   // Cheat cards as roomy notched boxes
//   (data.cheatsheet ?? []).forEach((c) => {
//     ensureSpace(80);
//     const cardW = pageW - marginX * 2;
//     const h = 70;

//     // base box
//     doc.setFillColor(240, 241, 245);
//     doc.roundedRect(marginX, y, cardW, h, 18, 18, "F");
//     // notch triangle
//     doc.setFillColor(24, 216, 96);
//     doc.triangle(marginX + cardW - 56, y, marginX + cardW, y, marginX + cardW, y + 56, "F");

//     setRGB(0, 0, 0);
//     doc.setFont("helvetica", "bold"); doc.setFontSize(12);
//     doc.text(c.topic || "", marginX + 14, y + 22);

//     doc.setFont("helvetica", "normal"); doc.setFontSize(10);
//     setRGB(55, 65, 81);
//     const wrapped = doc.splitTextToSize(c.summary || "", cardW - 28);
//     doc.text(wrapped, marginX + 14, y + 40);

//     y += h + 10;
//   });

//   // -------- Page 2: Radial Overview --------
//   doc.addPage();
//   // center + sections on a circle
//   const cx = pageW / 2;
//   const cy = pageH / 2;
//   const R = 190;

//   // center node
//   doc.setFillColor(0, 0, 0);
//   doc.roundedRect(cx - 45, cy - 16, 90, 32, 16, 16, "F");
//   doc.setFont("helvetica", "bold");
//   doc.setFontSize(12);
//   doc.setTextColor(255, 255, 255);
//   doc.text("Mind Map", cx, cy + 4, { align: "center" });

//   // sections
//   const sections = data.mindmap ?? [];
//   sections.forEach((sec, i) => {
//     const a = (2 * Math.PI * i) / Math.max(1, sections.length);
//     const x = cx + R * Math.cos(a);
//     const y2 = cy + R * Math.sin(a);

//     // dotted connector
//     doc.setDrawColor(100, 116, 139);
//     doc.setLineDash([2, 3], 0);
//     doc.line(cx, cy, x, y2);
//     doc.setLineDash(); // reset

//     // label box
//     const label = sec.title || "";
//     doc.setFont("helvetica", "normal");
//     doc.setFontSize(10);
//     const w = Math.min(doc.getTextWidth(label) + 14, 220);
//     const bx = x - w / 2;
//     const by = y2 - 14;
//     doc.setFillColor(238, 242, 255); // soft
//     doc.roundedRect(bx, by, w, 28, 10, 10, "F");
//     doc.setTextColor(17, 24, 39);
//     doc.text(doc.splitTextToSize(label, w - 14), bx + 7, by + 18);
//   });

//   doc.save("mindmap.pdf");
// }


//----------------------------------------

// app/course/[courseId]/mindmap/_components/exportPdf.js
console.log("🔥 ACTIVE PDF FILE LOADED");

import jsPDF from "jspdf";

/**
 * Designed PDF:
 *  - Page 1..N: Mindmap Sections + wrapped subtopic pills
 *  - Next pages: "Cheat Cards" as alternating white/lime notched cards
 *  - Final page: simple radial overview (center bubble + dotted lines + section labels)
 */
export async function exportMindmapPdf(data) {
  const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const marginX = 40;
  const topY = 56;

  // ----- helpers -----
  const ensureSpace = (need = 60) => {
    if (cursor.y + need > pageH - 48) {
      doc.addPage();
      cursor.x = marginX;
      cursor.y = topY;
    }
  };

  const title = (text, size = 22, gap = 16) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(size);
    doc.setTextColor(0, 0, 0);
    doc.text(text, marginX, cursor.y);
    cursor.y += gap;
  };

  const subTitle = (text) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text(text, marginX, cursor.y);
    cursor.y += 14;
  };

  const pills = (items) => {
    // wrap pills across lines
    const padX = 10, h = 22, round = 11;
    let x = marginX;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);

    (items || []).forEach((t) => {
      const txt = String(t);
      const w = doc.getTextWidth(txt) + padX * 2;

      if (x + w > pageW - marginX) {
        cursor.y += 24;
        ensureSpace(h + 24);
        x = marginX;
      }

      doc.setFillColor(209, 244, 168); // lime pill
      doc.roundedRect(x, cursor.y - h + 6, w, h, round, round, "F");
      doc.setTextColor(11, 15, 25);
      doc.text(txt, x + padX, cursor.y + 1);
      x += w + 8;
    });

    cursor.y += 28;
  };

  let cursor = { x: marginX, y: topY };

  // ---------- Sections ----------
  title("Mind Map", 24, 22);
  (data.mindmap ?? []).forEach((sec) => {
    ensureSpace(70);
    subTitle(sec.title || "");
    pills(sec.subtopics ?? []);
  });

  // ---------- Cheat Cards (designed) ----------
  ensureSpace(40);
  title("Cheat Cards", 20, 18);

  (data.cheatsheet ?? []).forEach((c, i) => {
    ensureSpace(120);

    const cardW = pageW - marginX * 2;
    const h = 120; // taller, roomy
    const isLime = i % 2 === 1;

    // base box
    if (isLime) {
      doc.setFillColor(233, 252, 215); // #E9FCD7
    } else {
      doc.setFillColor(255, 255, 255); // white
    }
    doc.roundedRect(marginX, cursor.y, cardW, h, 22, 22, "F");

    // notch
    doc.setFillColor(24, 216, 96); // lime notch
    doc.triangle(marginX + cardW - 64, cursor.y, marginX + cardW, cursor.y, marginX + cardW, cursor.y + 64, "F");

    // content
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "bold"); doc.setFontSize(14);
    doc.text(c.topic || "", marginX + 16, cursor.y + 24);

    doc.setFont("helvetica", "normal"); doc.setFontSize(11);
    doc.setTextColor(55, 65, 81);
    const text = doc.splitTextToSize(c.summary || "", cardW - 32);
    doc.text(text, marginX + 16, cursor.y + 45);

    cursor.y += h + 14;
  });

  // ---------- Final Page: Radial Overview ----------
  doc.addPage();
  const cx = pageW / 2;
  const cy = pageH / 2;
  const R = 190;

  // center
  doc.setFillColor(0, 0, 0);
  doc.roundedRect(cx - 48, cy - 18, 96, 36, 18, 18, "F");
  doc.setFont("helvetica", "bold"); doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  doc.text("Mind Map", cx, cy + 4, { align: "center" });

  // sections around
  const secs = data.mindmap ?? [];
  secs.forEach((sec, i) => {
    const a = (2 * Math.PI * i) / Math.max(1, secs.length);
    const x = cx + R * Math.cos(a);
    const y = cy + R * Math.sin(a);

    // dotted line
    doc.setDrawColor(100, 116, 139);
    doc.setLineDash([2, 3], 0);
    doc.line(cx, cy, x, y);
    doc.setLineDash();

    // label
    const label = sec.title || "";
    doc.setFont("helvetica", "normal"); doc.setFontSize(10);
    const w = Math.min(doc.getTextWidth(label) + 16, 240);
    doc.setFillColor(238, 242, 255);
    doc.roundedRect(x - w / 2, y - 14, w, 28, 10, 10, "F");
    doc.setTextColor(17, 24, 39);
    doc.text(doc.splitTextToSize(label, w - 12), x, y + 4, { align: "center" });
  });

  doc.save("mindmap.pdf");
}
