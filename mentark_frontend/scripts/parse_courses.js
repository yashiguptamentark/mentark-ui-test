const fs = require('fs');
const path = require('path');

const inputFile = 'c:\\Users\\abhay\\OneDrive\\Desktop\\mentark_frontend\\abhay\\Mentark_All_15_Files_Combined.txt';
const outputFile = 'c:\\Users\\abhay\\OneDrive\\Desktop\\mentark_frontend\\src\\data\\course-content.ts';

const fileMappings = {
    'BSc Mathematics.docx': 'bsc-mathematics',
    'Computer Science.docx': 'bsc-computer-science',
    'BA (Mass Com).docx': 'ba-mass-communication',
    'B.A (Sociology) (1).docx': 'ba-sociology',
    'B.A (Psychology).docx': 'ba-psychology',
    'Mentark for B.Pharm (1).docx': 'bpharm',
    'B.A Political Science  (1).docx': 'ba-political-science',
    'Mentark for B.A (General) (1).docx': 'ba-general',
    'JEE Repeater.docx': 'jee-repeater',
    'JEE Fresher.docx': 'jee-fresher',
    'NEET Fresher.docx': 'neet-fresher',
    'NEET Repeater.docx': 'neet-repeater',
    'Mentark for B.com. graduates  (3).docx': 'bcom',
    'Mentark for BBA graduates (1).docx': 'bba',
    'BSc Biology.docx': 'bsc-biology'
};

try {
    const data = fs.readFileSync(inputFile, 'utf8');
    const sections = {};

    // Split by markers
    const parts = data.split(/===== START OF (.*?) =====/);

    // The split result will be [preamble, filename1, content1, filename2, content2, ...]
    for (let i = 1; i < parts.length; i += 2) {
        const filename = parts[i].trim();
        let content = parts[i + 1];

        // Remove the END OF marker
        const endMarkerIndex = content.indexOf(`===== END OF ${filename} =====`);
        if (endMarkerIndex !== -1) {
            content = content.substring(0, endMarkerIndex).trim();
        }

        const slug = fileMappings[filename];
        if (slug) {
            // Extract Title (first line usually)
            const lines = content.split('\n').map(l => l.trim()).filter(l => l.length > 0);
            const title = lines[0] || slug; // Fallback

            sections[slug] = {
                slug: slug,
                originalTitle: title,
                fullContent: content
            };
        } else {
            console.warn(`No mapping found for filename: ${filename}`);
        }
    }

    const outputContent = `export interface CourseContent {
    slug: string;
    originalTitle: string;
    fullContent: string;
}

export const COURSE_CONTENT: Record<string, CourseContent> = ${JSON.stringify(sections, null, 4)};
`;

    fs.writeFileSync(outputFile, outputContent);
    console.log(`Successfully wrote to ${outputFile}`);

} catch (err) {
    console.error('Error:', err);
}
