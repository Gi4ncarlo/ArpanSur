import { PDFDocument, rgb, StandardFonts, PDFPage } from 'pdf-lib';

interface LeadData {
  nombre: string;
  razon_social?: string;
  provincia: string;
  localidad: string;
  whatsapp: string;
}

interface QuoteParams {
  lead: LeadData;
  producto: string;
  precioBase: number;
  margen: number;
  logistica: number;
}

export async function generateQuotePDF({
  lead,
  producto,
  precioBase,
  margen,
  logistica
}: QuoteParams) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595.276, 841.89]);
  const { width, height } = page.getSize();

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontMono = await pdfDoc.embedFont(StandardFonts.Courier);

  const colorDark = rgb(0.12, 0.12, 0.12);
  const colorGray = rgb(0.46, 0.46, 0.46);
  const colorAccent = rgb(0.19, 0.26, 0.29); 

  // --- CÁLCULOS (INTERNOS) ---
  const precioConMargen = precioBase + (precioBase * (margen / 100));
  const precioFinal = precioConMargen + logistica;

  // Header
  page.drawRectangle({ x: 0, y: height - 120, width, height: 120, color: colorDark });
  page.drawText('ARPAN SUR', { x: 50, y: height - 60, size: 28, font: fontBold, color: rgb(1, 1, 1) });
  page.drawText('EQUIPAMIENTO PROFESIONAL PARA PANADERÍA', { x: 50, y: height - 85, size: 10, font: fontRegular, color: rgb(0.7, 0.7, 0.7) });
  page.drawText(`FECHA: ${new Date().toLocaleDateString('es-AR')}`, { x: width - 150, y: height - 60, size: 10, font: fontMono, color: rgb(0.9, 0.9, 0.9) });

  // Datos Cliente
  let currentY = height - 180;
  page.drawText('DATOS DEL CLIENTE', { x: 50, y: currentY, size: 9, font: fontBold, color: colorGray });
  
  currentY -= 25;
  page.drawText(lead.nombre.toUpperCase(), { x: 50, y: currentY, size: 16, font: fontBold, color: colorDark });

  if (lead.razon_social) {
    currentY -= 18;
    page.drawText(lead.razon_social.toUpperCase(), { x: 50, y: currentY, size: 10, font: fontRegular, color: colorGray });
  }

  currentY -= 25;
  // CAMBIO SOLICITADO: WA -> LOCALIDAD
  page.drawText('LOCALIDAD:', { x: 50, y: currentY, size: 10, font: fontBold });
  page.drawText(`${lead.localidad}, ${lead.provincia}`, { x: 120, y: currentY, size: 10, font: fontRegular, color: colorDark });
  
  // WhatsApp abajo de localidad
  currentY -= 18;
  page.drawText('CONTACTO:', { x: 50, y: currentY, size: 10, font: fontBold });
  page.drawText(lead.whatsapp, { x: 120, y: currentY, size: 10, font: fontRegular });

  // Divisor
  currentY -= 30;
  page.drawLine({ start: { x: 50, y: currentY }, end: { x: width - 50, y: currentY }, thickness: 1, color: rgb(0.9, 0.9, 0.9) });

  // Detalle Producto
  currentY -= 40;
  page.drawText('DETALLE DEL EQUIPAMIENTO', { x: 50, y: currentY, size: 9, font: fontBold, color: colorGray });

  currentY -= 35;
  page.drawRectangle({ x: 50, y: currentY - 45, width: width - 100, height: 55, color: rgb(0.97, 0.97, 0.97) });
  page.drawText(producto.toUpperCase(), { x: 70, y: currentY - 15, size: 15, font: fontBold, color: colorAccent });

  // Tabla Costos (Simplificada)
  currentY -= 110;
  const drawRow = (label: string, value: string, isTotal = false) => {
    page.drawText(label, { x: 50, y: currentY, size: isTotal ? 14 : 10, font: isTotal ? fontBold : fontRegular, color: colorDark });
    const textWidth = fontBold.widthOfTextAtSize(value, isTotal ? 14 : 10);
    page.drawText(value, { x: width - 50 - textWidth, y: currentY, size: isTotal ? 14 : 10, font: isTotal ? fontBold : fontRegular, color: isTotal ? colorAccent : colorDark });
    currentY -= 30;
  };

  // CAMBIO SOLICITADO: Precio base + margen = Valor del equipo
  drawRow('VALOR DEL EQUIPAMIENTO', `$ ${precioConMargen.toLocaleString('es-AR', { minimumFractionDigits: 0 })}`);
  drawRow('LOGÍSTICA Y DESPACHO', `$ ${logistica.toLocaleString('es-AR', { minimumFractionDigits: 0 })}`);
  
  currentY -= 10;
  page.drawLine({ start: { x: 300, y: currentY + 15 }, end: { x: width - 50, y: currentY + 15 }, thickness: 2, color: colorAccent });
  drawRow('VALOR FINAL COTIZADO', `$ ${precioFinal.toLocaleString('es-AR', { minimumFractionDigits: 2 })}`, true);

  // Condiciones
  currentY -= 60;
  page.drawText('CONDICIONES COMERCIALES', { x: 50, y: currentY, size: 9, font: fontBold, color: colorGray });
  const conditions = [
    `• Validez de la oferta: 7 días corridos a partir de la fecha.`,
    `• Forma de pago: Transferencia bancaria / Saldo anticipado (Contado).`,
    `• Los precios expresados están sujetos a modificaciones según fábrica.`,
    `• Entrega: Coordinada directamente con el asesor de zona según logística.`
  ];
  currentY -= 25;
  conditions.forEach(c => { page.drawText(c, { x: 50, y: currentY, size: 9, font: fontRegular }); currentY -= 18; });

  // Footer
  page.drawRectangle({ x: 0, y: 0, width, height: 40, color: colorDark });
  page.drawText('ARPAN SUR - DIVISIÓN INDUSTRIAL 2024', { x: width / 2 - 100, y: 15, size: 7, font: fontMono, color: rgb(0.6, 0.6, 0.6) });

  // Guardar y descargar
  const pdfBytes = await pdfDoc.save();
  
  // SOLUCIÓN AL ERROR DE BUILD: Asegurar tipo BlobPart compatible
  const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
  
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `Cotizacion_ArpanSur_${lead.nombre.replace(/\s+/g, '_')}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
}
