/**
 * CLIENT-SIDE PDF EXPORT UTILITY
 * 
 * Uses jsPDF + html2canvas for client-side PDF generation
 * This is a fallback when server-side Puppeteer fails in serverless environments
 */

import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

export interface ClientPDFOptions {
  elementId?: string;
  element?: HTMLElement;
  filename?: string;
  title?: string;
  orientation?: 'portrait' | 'landscape';
  format?: 'a4' | 'letter';
  margin?: {
    top?: number;
    right?: number;
    bottom?: number;
    left?: number;
  };
  quality?: number;
  scale?: number;
}

/**
 * Export an HTML element as PDF using client-side generation
 */
export async function exportToPDFClient(options: ClientPDFOptions): Promise<void> {
  try {
    // Get the element to export
    let element: HTMLElement | null = null;
    
    if (options.element) {
      element = options.element;
    } else if (options.elementId) {
      element = document.getElementById(options.elementId);
    } else {
      throw new Error('Either element or elementId must be provided');
    }

    if (!element) {
      throw new Error(`Element not found: ${options.elementId || 'provided element'}`);
    }

    // Show loading indicator
    const originalDisplay = element.style.display;
    element.style.display = 'block';

    // Capture the element as canvas
    const canvas = await html2canvas(element, {
      scale: options.scale || 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
      width: element.scrollWidth,
      height: element.scrollHeight,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
    });

    // Restore original display
    element.style.display = originalDisplay;

    // Calculate PDF dimensions
    const imgWidth = canvas.width;
    const imgHeight = canvas.height;
    
    // A4 dimensions in mm
    const a4Width = 210;
    const a4Height = 297;
    const letterWidth = 216;
    const letterHeight = 279;
    
    const format = options.format || 'a4';
    const pdfWidth = format === 'a4' ? a4Width : letterWidth;
    const pdfHeight = format === 'a4' ? a4Height : letterHeight;
    
    // Calculate scaling to fit page
    const imgAspectRatio = imgWidth / imgHeight;
    const pdfAspectRatio = pdfWidth / pdfHeight;
    
    let finalWidth = pdfWidth;
    let finalHeight = pdfHeight;
    
    if (imgAspectRatio > pdfAspectRatio) {
      // Image is wider - fit to width
      finalHeight = pdfWidth / imgAspectRatio;
    } else {
      // Image is taller - fit to height
      finalWidth = pdfHeight * imgAspectRatio;
    }

    // Create PDF
    const pdf = new jsPDF({
      orientation: options.orientation || 'portrait',
      unit: 'mm',
      format: format,
    });

    // Add title if provided
    if (options.title) {
      pdf.setFontSize(16);
      pdf.text(options.title, 10, 10);
    }

    // Convert canvas to image
    const imgData = canvas.toDataURL('image/png', options.quality || 0.95);

    // Calculate margins
    const marginTop = (options.margin?.top || 10) + (options.title ? 10 : 0);
    const marginLeft = options.margin?.left || 10;
    const marginRight = options.margin?.right || 10;
    const marginBottom = options.margin?.bottom || 10;

    // Available space
    const availableWidth = pdfWidth - marginLeft - marginRight;
    const availableHeight = pdfHeight - marginTop - marginBottom;

    // Scale image to fit available space
    let scaledWidth = finalWidth;
    let scaledHeight = finalHeight;
    
    if (scaledWidth > availableWidth) {
      const scale = availableWidth / scaledWidth;
      scaledWidth = availableWidth;
      scaledHeight = scaledHeight * scale;
    }
    
    if (scaledHeight > availableHeight) {
      const scale = availableHeight / scaledHeight;
      scaledHeight = availableHeight;
      scaledWidth = scaledWidth * scale;
    }

    // Calculate number of pages needed
    const pagesNeeded = Math.ceil(imgHeight / (imgHeight * (scaledHeight / finalHeight)));
    
    // Add image to PDF (split across pages if needed)
    let yPosition = marginTop;
    let sourceY = 0;
    const sourceHeight = imgHeight / pagesNeeded;
    
    for (let page = 0; page < pagesNeeded; page++) {
      if (page > 0) {
        pdf.addPage();
        yPosition = marginTop;
      }

      // Calculate source rectangle for this page
      const currentSourceHeight = Math.min(sourceHeight, imgHeight - sourceY);
      const currentScaledHeight = (currentSourceHeight / imgHeight) * scaledHeight;

      // Create a temporary canvas for this page
      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = imgWidth;
      pageCanvas.height = currentSourceHeight;
      const pageCtx = pageCanvas.getContext('2d');
      
      if (pageCtx) {
        pageCtx.drawImage(
          canvas,
          0, sourceY, imgWidth, currentSourceHeight, // Source
          0, 0, imgWidth, currentSourceHeight // Destination
        );
        
        const pageImgData = pageCanvas.toDataURL('image/png', options.quality || 0.95);
        pdf.addImage(pageImgData, 'PNG', marginLeft, yPosition, scaledWidth, currentScaledHeight);
      }

      sourceY += currentSourceHeight;
    }

    // Save PDF
    const filename = options.filename || `mentark-report-${new Date().toISOString().split('T')[0]}.pdf`;
    pdf.save(filename);
  } catch (error) {
    console.error('Client-side PDF export failed:', error);
    throw error;
  }
}

/**
 * Export analytics page as PDF (client-side fallback)
 */
export async function exportAnalyticsPagePDF(
  elementId: string = 'results-content',
  options?: Partial<ClientPDFOptions>
): Promise<void> {
  return exportToPDFClient({
    elementId,
    filename: options?.filename || `mentark-analytics-${new Date().toISOString().split('T')[0]}.pdf`,
    title: options?.title || 'Mentark Analytics Report',
    ...options,
  });
}

/**
 * Export diagnostic results as PDF (client-side fallback)
 */
export async function exportDiagnosticPDF(
  elementId: string = 'results-content',
  examType: string = 'diagnostic',
  options?: Partial<ClientPDFOptions>
): Promise<void> {
  return exportToPDFClient({
    elementId,
    filename: options?.filename || `mentark-${examType}-results-${new Date().toISOString().split('T')[0]}.pdf`,
    title: options?.title || `Mentark ${examType.toUpperCase()} Diagnostic Report`,
    ...options,
  });
}
