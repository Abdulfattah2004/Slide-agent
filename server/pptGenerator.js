import PptxGenJS from "pptxgenjs";
console.log("pptGenerator.js loaded");


export async function createDeck(slideData, outputPath) {
  const pptx = new PptxGenJS();

  const slide = pptx.addSlide();
  slide.addText(slideData.title, { x: 0.5, y: 0.5, fontSize: 24, bold: true });
  slide.addText(slideData.content, { x: 0.5, y: 1.2, fontSize: 16, color: "363636", w: 8.0, h: 3.0 });

  await pptx.writeFile({ fileName: outputPath });
  console.log(`✅ PPTX saved to ${outputPath}`);
}
