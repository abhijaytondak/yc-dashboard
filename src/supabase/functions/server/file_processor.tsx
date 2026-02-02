/**
 * File Processing Module
 * Handles PPTX and Excel file parsing for audit comparison
 */

/**
 * Extract text from base64-encoded file content (for uploaded files)
 */
export async function extractTextFromBase64(
  base64: string,
  fileName: string
): Promise<string> {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const arrayBuffer = bytes.buffer;
  const nameLower = (fileName || "").toLowerCase();

  if (nameLower.endsWith(".pptx") || nameLower.endsWith(".ppt")) {
    const result = await extractPPTXContent(arrayBuffer);
    return result.fullText;
  }
  if (nameLower.endsWith(".xlsx") || nameLower.endsWith(".xls")) {
    const result = await extractExcelContent(arrayBuffer);
    return result.fullText;
  }
  return extractTextFromBinary(bytes);
}

/**
 * Download file from URL
 */
export async function downloadFile(url: string): Promise<ArrayBuffer> {
  try {
    console.log(`Downloading file from: ${url}`);
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`Failed to download file: ${response.status} ${response.statusText}`);
    }
    
    const arrayBuffer = await response.arrayBuffer();
    console.log(`Downloaded ${arrayBuffer.byteLength} bytes`);
    return arrayBuffer;
  } catch (error) {
    console.error(`Error downloading file from ${url}:`, error);
    throw new Error(`File download failed: ${error.message}`);
  }
}

/**
 * Extract text content from PPTX file
 * This is a simplified version - in production, use a proper PPTX parser
 */
export async function extractPPTXContent(arrayBuffer: ArrayBuffer): Promise<{
  slides: Array<{
    slideNumber: number;
    title: string;
    content: string;
    extractedData: Array<{ metric: string; value: string; context: string }>;
  }>;
  fullText: string;
}> {
  try {
    // For now, we'll use a simplified approach
    // In production, you'd use a library like 'pizzip' and 'docxtemplater' or similar
    
    // Convert ArrayBuffer to Uint8Array
    const uint8Array = new Uint8Array(arrayBuffer);
    
    // Simple text extraction (placeholder - in production use proper PPTX parser)
    // This is a basic implementation that looks for XML text
    const textDecoder = new TextDecoder('utf-8');
    let fullText = '';
    
    try {
      fullText = textDecoder.decode(uint8Array);
    } catch (e) {
      console.log('Binary file detected, using binary-to-text extraction');
      // Try to extract readable text from binary
      fullText = extractTextFromBinary(uint8Array);
    }
    
    // Extract slide-like content
    const slides = extractSlidesFromText(fullText);
    
    console.log(`Extracted ${slides.length} slides from PPTX`);
    
    return {
      slides,
      fullText: slides.map(s => s.content).join('\n\n')
    };
  } catch (error) {
    console.error('Error extracting PPTX content:', error);
    throw new Error(`PPTX extraction failed: ${error.message}`);
  }
}

/**
 * Extract text from binary data
 */
function extractTextFromBinary(uint8Array: Uint8Array): string {
  const chunks: string[] = [];
  let currentChunk = '';
  
  for (let i = 0; i < uint8Array.length; i++) {
    const byte = uint8Array[i];
    
    // Check if it's a printable ASCII character
    if (byte >= 32 && byte <= 126) {
      currentChunk += String.fromCharCode(byte);
    } else if (byte === 10 || byte === 13) {
      // Newline
      if (currentChunk.length > 2) {
        chunks.push(currentChunk);
      }
      currentChunk = '';
    } else {
      // Non-printable character
      if (currentChunk.length > 5) {
        chunks.push(currentChunk);
      }
      currentChunk = '';
    }
  }
  
  if (currentChunk.length > 2) {
    chunks.push(currentChunk);
  }
  
  return chunks.join(' ');
}

/**
 * Extract slide structure from text
 */
function extractSlidesFromText(text: string): Array<{
  slideNumber: number;
  title: string;
  content: string;
  extractedData: Array<{ metric: string; value: string; context: string }>;
}> {
  const slides: Array<any> = [];
  
  // Look for slide indicators or split by paragraphs
  const paragraphs = text.split(/\n{2,}/).filter(p => p.trim().length > 10);
  
  let slideNumber = 1;
  for (const paragraph of paragraphs) {
    // Extract potential metrics (numbers with labels)
    const extractedData = extractMetrics(paragraph);
    
    // Try to find a title (usually the first line or sentence)
    const lines = paragraph.split('\n').filter(l => l.trim());
    const title = lines[0]?.trim().substring(0, 100) || `Slide ${slideNumber}`;
    
    slides.push({
      slideNumber,
      title,
      content: paragraph.trim(),
      extractedData
    });
    
    slideNumber++;
  }
  
  // If no slides found, create at least one
  if (slides.length === 0) {
    slides.push({
      slideNumber: 1,
      title: 'Document Content',
      content: text.substring(0, 5000), // Limit to first 5000 chars
      extractedData: extractMetrics(text)
    });
  }
  
  return slides.slice(0, 50); // Limit to 50 slides max
}

/**
 * Extract metrics from text (numbers with labels)
 */
function extractMetrics(text: string): Array<{ metric: string; value: string; context: string }> {
  const metrics: Array<any> = [];
  
  // Pattern to match things like "Revenue: $1.2M" or "Growth Rate: 15%"
  const patterns = [
    /([A-Za-z][A-Za-z\s]{2,30}):\s*([0-9.,]+[%$MmBbKk]*)/g,
    /([A-Za-z][A-Za-z\s]{2,30})\s+([0-9.,]+[%$MmBbKk]*)/g,
  ];
  
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(text)) !== null) {
      const metric = match[1].trim();
      const value = match[2].trim();
      
      // Get context (surrounding text)
      const contextStart = Math.max(0, match.index - 50);
      const contextEnd = Math.min(text.length, match.index + match[0].length + 50);
      const context = text.substring(contextStart, contextEnd).trim();
      
      metrics.push({ metric, value, context });
    }
  }
  
  return metrics;
}

/**
 * Extract data from Excel file
 */
export async function extractExcelContent(arrayBuffer: ArrayBuffer): Promise<{
  sheets: Array<{
    sheetName: string;
    data: Array<Array<string>>;
    extractedData: Array<{ metric: string; value: string; cell: string }>;
  }>;
  fullText: string;
}> {
  try {
    // For now, simplified extraction
    // In production, use a library like 'xlsx' or 'exceljs'
    
    const uint8Array = new Uint8Array(arrayBuffer);
    const textDecoder = new TextDecoder('utf-8');
    let fullText = '';
    
    try {
      fullText = textDecoder.decode(uint8Array);
    } catch (e) {
      fullText = extractTextFromBinary(uint8Array);
    }
    
    // Extract sheet-like content
    const sheets = extractSheetsFromText(fullText);
    
    console.log(`Extracted ${sheets.length} sheets from Excel`);
    
    return {
      sheets,
      fullText: sheets.map(s => s.data.flat().join(' ')).join('\n\n')
    };
  } catch (error) {
    console.error('Error extracting Excel content:', error);
    throw new Error(`Excel extraction failed: ${error.message}`);
  }
}

/**
 * Extract sheet structure from text
 */
function extractSheetsFromText(text: string): Array<{
  sheetName: string;
  data: Array<Array<string>>;
  extractedData: Array<{ metric: string; value: string; cell: string }>;
}> {
  const sheets: Array<any> = [];
  
  // Simple sheet extraction - in production use proper Excel parser
  const lines = text.split('\n').filter(l => l.trim().length > 0);
  
  const data: Array<Array<string>> = [];
  for (const line of lines.slice(0, 100)) { // Limit to 100 rows
    const cells = line.split(/\t|,/).map(c => c.trim());
    if (cells.length > 0) {
      data.push(cells);
    }
  }
  
  // Extract metrics from data
  const extractedData: Array<any> = [];
  for (let i = 0; i < data.length; i++) {
    for (let j = 0; j < data[i].length; j++) {
      const cell = data[i][j];
      
      // Check if it's a number or metric
      if (cell && /[0-9.,]+[%$MmBbKk]*/.test(cell)) {
        const metric = (j > 0 ? data[i][0] : `Row ${i + 1}`) || `Cell ${String.fromCharCode(65 + j)}${i + 1}`;
        extractedData.push({
          metric,
          value: cell,
          cell: `${String.fromCharCode(65 + j)}${i + 1}`
        });
      }
    }
  }
  
  sheets.push({
    sheetName: 'Sheet1',
    data,
    extractedData: extractedData.slice(0, 100) // Limit to 100 metrics
  });
  
  return sheets;
}

/**
 * Process file based on type
 */
export async function processFile(url: string, fileType: 'pptx' | 'xlsx' | 'auto'): Promise<{
  type: string;
  content: any;
  fullText: string;
}> {
  const arrayBuffer = await downloadFile(url);
  
  // Auto-detect file type if needed
  let detectedType = fileType;
  if (fileType === 'auto') {
    const urlLower = url.toLowerCase();
    if (urlLower.includes('.pptx') || urlLower.includes('.ppt')) {
      detectedType = 'pptx';
    } else if (urlLower.includes('.xlsx') || urlLower.includes('.xls')) {
      detectedType = 'xlsx';
    } else {
      // Default to text extraction
      detectedType = 'pptx';
    }
  }
  
  if (detectedType === 'pptx') {
    const pptxContent = await extractPPTXContent(arrayBuffer);
    return {
      type: 'pptx',
      content: pptxContent,
      fullText: pptxContent.fullText
    };
  } else {
    const excelContent = await extractExcelContent(arrayBuffer);
    return {
      type: 'xlsx',
      content: excelContent,
      fullText: excelContent.fullText
    };
  }
}

/**
 * Build comparison units from processed files
 */
export function buildComparisonUnits(
  deckData: any,
  sourceData: any
): {
  comparison_units: Array<{
    metric_name: string;
    deck_data: { value: string; slide_number: number; context: string };
    source_data: { value: string; file: string; sheet: string; cell: string };
    tolerance_pct: number;
  }>;
} {
  const comparisonUnits: Array<any> = [];
  
  if (deckData.type === 'pptx' && sourceData.type === 'xlsx') {
    // Match metrics from deck to source
    const deckMetrics = deckData.content.slides.flatMap((slide: any) =>
      slide.extractedData.map((metric: any) => ({
        ...metric,
        slideNumber: slide.slideNumber,
        slideTitle: slide.title
      }))
    );
    
    const sourceMetrics = sourceData.content.sheets.flatMap((sheet: any) =>
      sheet.extractedData.map((metric: any) => ({
        ...metric,
        sheetName: sheet.sheetName
      }))
    );
    
    // Try to match metrics by name
    for (const deckMetric of deckMetrics) {
      // Find similar metric in source
      const sourceMetric = sourceMetrics.find((sm: any) =>
        sm.metric.toLowerCase().includes(deckMetric.metric.toLowerCase()) ||
        deckMetric.metric.toLowerCase().includes(sm.metric.toLowerCase())
      );
      
      if (sourceMetric) {
        comparisonUnits.push({
          metric_name: deckMetric.metric,
          deck_data: {
            value: deckMetric.value,
            slide_number: deckMetric.slideNumber,
            context: deckMetric.context
          },
          source_data: {
            value: sourceMetric.value,
            file: 'Financial Model',
            sheet: sourceMetric.sheetName,
            cell: sourceMetric.cell
          },
          tolerance_pct: 5.0 // Default 5% tolerance
        });
      }
    }
  }
  
  console.log(`Built ${comparisonUnits.length} comparison units`);
  
  return { comparison_units: comparisonUnits };
}
