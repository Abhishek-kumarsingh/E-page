import * as FileSystem from 'expo-file-system';
import * as DocumentPicker from 'expo-document-picker';

/**
 * Parses a PDF file and extracts text content
 * @param uri The URI of the PDF file to parse
 * @returns An array of strings, each representing a page of content
 */
export async function parsePdf(uri: string): Promise<string[]> {
  try {
    // For demo purposes, we'll generate mock content since actual PDF parsing
    // in React Native requires native modules that aren't available in the web environment
    
    // In a real implementation, you would:
    // 1. Use a library like react-native-pdf-lib or pdf.js (web only)
    // 2. Convert the PDF to text
    // 3. Split the text into reasonable page sizes
    
    console.log('Processing PDF from:', uri);
    
    // Generate random page count based on file size
    // In a real implementation, this would be based on actual PDF content
    const fileInfo = await FileSystem.getInfoAsync(uri);
    // Handle the case where fileInfo.size might not exist
    const fileSize = 'size' in fileInfo ? fileInfo.size : 0;
    const fileSizeInMB = fileSize / (1024 * 1024);
    
    // Estimate ~1000 characters per KB of PDF (very rough estimate)
    // and ~1500 characters per page
    const estimatedTotalChars = fileSizeInMB * 1000 * 1024;
    const estimatedPageCount = Math.max(
      20, 
      Math.min(500, Math.round(estimatedTotalChars / 1500))
    );
    
    // Generate mock pages with literature-like content
    const pages = generateMockBookPages(estimatedPageCount);
    
    return pages;
  } catch (error) {
    console.error('Error parsing PDF:', error);
    throw new Error('Failed to parse PDF file');
  }
}

/**
 * Generates mock book content for demonstration purposes
 * @param pageCount Number of pages to generate
 * @returns Array of text strings representing pages
 */
function generateMockBookPages(pageCount: number): string[] {
  const loremIpsumParagraphs = [
    "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness. The sun cast long shadows across the quiet valley as birds sang their evening songs. In the distance, mountains rose like ancient guardians watching over the land. The old oak tree swayed gently in the breeze, its leaves whispering secrets only nature could understand.",
    
    "The small cottage stood at the edge of the forest, smoke curling from its chimney into the clear blue sky. Inside, a family gathered around the hearth, sharing stories of their day. The children's laughter echoed through the rooms, a melody of innocence and joy. Outside, the garden bloomed with colorful flowers, attracting butterflies and bees.",
    
    "The journey had been long and arduous, but at last they reached the summit. From there, they could see the entire kingdom spread out before them like a living map. Rivers snaked through valleys, villages dotted the countryside, and the castle stood proud in the distance. The travelers paused to catch their breath and admire the view before continuing their quest.",
    
    "In the ancient library, dusty tomes lined shelves that reached the ceiling. The scent of old paper and leather bindings filled the air as scholars pored over texts by candlelight. Knowledge from centuries past was preserved within these walls, waiting for curious minds to discover forgotten wisdom. The librarian moved silently between the stacks, a guardian of history.",
    
    "The market square buzzed with activity as vendors called out to passersby, praising their wares. Spices from distant lands filled baskets with vibrant colors and enticing aromas. Craftsmen displayed their handiwork—intricate jewelry, finely woven textiles, and sturdy tools. Children weaved through the crowd, playing games and stealing glances at sweet treats.",
    
    "As night fell, stars appeared one by one in the velvet sky. Crickets began their evening symphony, joined by the occasional hoot of an owl. A campfire crackled in the clearing, casting dancing shadows on the faces gathered around its warmth. Tales of adventure and mystery were shared in hushed tones as the forest listened in silence.",
    
    "The ocean stretched endlessly to the horizon, its surface glittering under the midday sun. Waves crashed against the rocky shore with rhythmic persistence, sculpting the coastline over countless years. Seabirds soared overhead, riding air currents with effortless grace. Salt spray hung in the air, refreshing and invigorating to those who walked along the beach.",
    
    "In the workshop, the craftsman bent over his work with intense concentration. Each movement was precise, the result of decades of practice and dedication to his art. Wood shavings curled at his feet as he shaped the material with loving care. What had once been a simple block was slowly transforming into something beautiful and meaningful.",
    
    "The castle halls echoed with footsteps as servants hurried about their duties. Tapestries depicting great battles and noble deeds adorned the stone walls, adding color to the otherwise austere surroundings. In the great hall, preparations for the evening feast were underway. Tables were arranged, silverware polished, and flowers placed in strategic locations.",
    
    "Through the mist, the outline of the ancient ruins became visible. Crumbling walls and toppled columns hinted at former glory now lost to time. Ivy crept over stone, reclaiming the structure for nature. Those who visited spoke in whispers, feeling the weight of history and the stories embedded in each weathered block. Scholars debated the purpose of the site, but some mysteries remained unsolved."
  ];

  const pages: string[] = [];
  
  // Create pages by combining paragraphs
  for (let i = 0; i < pageCount; i++) {
    // Use modulo to cycle through paragraphs for variety
    const paragraph1 = loremIpsumParagraphs[i % loremIpsumParagraphs.length];
    const paragraph2 = loremIpsumParagraphs[(i + 3) % loremIpsumParagraphs.length];
    
    // Combine paragraphs with some variation
    let pageContent = "";
    
    if (i % 4 === 0) {
      // Add a chapter heading on some pages
      pageContent += `Chapter ${Math.floor(i / 4) + 1}\n\n`;
    }
    
    pageContent += paragraph1 + "\n\n";
    
    // Sometimes add a second paragraph
    if (i % 3 !== 0) {
      pageContent += paragraph2;
    }
    
    pages.push(pageContent);
  }
  
  return pages;
}

/**
 * A more realistic implementation would use a library like pdf.js (web)
 * or a native module bridge for mobile.
 * 
 * For example with pdf.js (web only):
 * 
 * async function parsePdfWithPdfJs(uri) {
 *   // Load the PDF file
 *   const pdfData = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
 *   const loadingTask = pdfjsLib.getDocument({ data: atob(pdfData) });
 *   const pdf = await loadingTask.promise;
 *   
 *   // Extract text content from each page
 *   const pages = [];
 *   for (let i = 1; i <= pdf.numPages; i++) {
 *     const page = await pdf.getPage(i);
 *     const textContent = await page.getTextContent();
 *     const textItems = textContent.items.map(item => item.str);
 *     pages.push(textItems.join(' '));
 *   }
 *   
 *   return pages;
 * }
 */