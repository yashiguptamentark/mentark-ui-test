const fs = require('fs');
const path = require('path');

const contentFilePath = path.join('C:', 'Users', 'abhay', 'OneDrive', 'Desktop', 'mentark_frontend', 'abhay', 'Mentark_All_15_Files_Combined.txt');
const rawContent = fs.readFileSync(contentFilePath, 'utf8');

// Split by course delimiter
const parts = rawContent.split('===== START OF ').slice(1);

function extractSection(lines, startMarker, endMarker) {
    const startIndex = lines.findIndex(l => l.includes(startMarker));
    if (startIndex === -1) return [];

    let endIndex = -1;
    if (endMarker) {
        endIndex = lines.findIndex((l, i) => i > startIndex && l.includes(endMarker));
    }
    return lines.slice(startIndex + 1, endIndex !== -1 ? endIndex : undefined).filter(l => l.trim().length > 0);
}

function parseCourse(content, filename) {
    const lines = content.split('\n').map(l => l.trim()).filter(l => l.length > 0);

    let title = lines[0].replace('.docx', '').replace('=====', '').trim();
    if (title.includes('END OF')) return null;

    // Hookline/Intro
    const introStart = lines.findIndex(l => l.startsWith('You chose') || l.startsWith('You came to') || l.startsWith('Most people talk'));
    let hookline = "";
    let intro = "";

    if (introStart !== -1) {
        if (introStart > 0) hookline = lines[introStart - 1];
        if (!hookline || hookline.includes("START OF")) hookline = lines[introStart];

        const introEnd = lines.findIndex((l, i) => i > introStart && (l.startsWith('At some point') || l.startsWith('1.')));
        intro = lines.slice(introStart, introEnd !== -1 ? introEnd : introStart + 3).join('\n\n');
    }

    // Cards
    const cards = {
        psychologicalReality: "",
        educationTeaches: [],
        rarelyExplained: [],
        yearWiseJourney: []
    };

    const teachesStart = lines.findIndex(l => l.toLowerCase().includes('primarily teach') || l.toLowerCase().includes('it teaches'));
    const rarelyStart = lines.findIndex(l => l.includes('rarely explain'));

    if (teachesStart !== -1 && rarelyStart !== -1) {
        cards.educationTeaches = lines.slice(teachesStart + 1, rarelyStart).filter(l => !l.match(/^\d+\./) && l.length < 100);
        cards.rarelyExplained = lines.slice(rarelyStart + 1, rarelyStart + 10).filter(l => l.length < 100 && (l.startsWith('how') || l.startsWith('what') || l.startsWith('1') || l.startsWith('-')));
    }

    const actuallyStart = lines.findIndex(l => l.includes('What Is Actually Understood') || l.includes('What matters instead'));
    if (actuallyStart !== -1) {
        const endActual = lines.findIndex((l, i) => i > actuallyStart && l.match(/^\d+\./));
        cards.psychologicalReality = lines.slice(actuallyStart + 1, endActual !== -1 ? endActual : actuallyStart + 10).join('\n');
    }

    const years = [];
    lines.forEach((line, i) => {
        if (line.match(/Year \d/) || line.match(/5\.\d Year/)) {
            years.push({
                title: line,
                content: lines.slice(i + 1, i + 8).join('\n')
            });
        }
    });
    cards.yearWiseJourney = years;

    // Detect slug and theme
    let slug = 'unknown';
    const lowerTitle = filename.toLowerCase();

    if (lowerTitle.includes('math')) slug = 'bsc-mathematics';
    else if (lowerTitle.includes('computer')) slug = 'bsc-computer-science';
    else if (lowerTitle.includes('mass')) slug = 'ba-mass-communication';
    else if (lowerTitle.includes('socio')) slug = 'ba-sociology';
    else if (lowerTitle.includes('psych')) slug = 'ba-psychology';
    else if (lowerTitle.includes('pharm')) slug = 'bpharm';
    else if (lowerTitle.includes('pol')) slug = 'ba-political-science';
    else if (lowerTitle.includes('general')) slug = 'ba-general';
    else if (lowerTitle.includes('b.com') || lowerTitle.includes('commerce')) slug = 'bcom';
    else if (lowerTitle.includes('bba')) slug = 'bba';
    else if (lowerTitle.includes('bio') && !lowerTitle.includes('tech')) slug = 'bsc-biology';
    else if (lowerTitle.includes('neet') && lowerTitle.includes('fresher')) slug = 'neet-fresher';
    else if (lowerTitle.includes('neet') && lowerTitle.includes('repeater')) slug = 'neet-repeater';
    else if (lowerTitle.includes('jee') && lowerTitle.includes('fresher')) slug = 'jee-fresher';
    else if (lowerTitle.includes('jee') && lowerTitle.includes('repeater')) slug = 'jee-repeater';

    // Fallback based on content
    if (slug === 'unknown') {
        if (content.includes('Political Science')) slug = 'ba-political-science';
        if (content.includes('General')) slug = 'ba-general';
        if (title.includes('B.Pharm')) slug = 'bpharm';
        if (title.includes('Computer')) slug = 'bsc-computer-science';
    }

    // Theme Config
    let accentColor = "indigo";
    let animationType = "grid";

    switch (slug) {
        case 'bsc-mathematics': accentColor = "indigo"; animationType = "grid"; break;
        case 'bsc-computer-science': accentColor = "blue"; animationType = "nodes"; break;
        case 'ba-mass-communication': accentColor = "rose"; animationType = "flow"; break;
        case 'ba-sociology': accentColor = "teal"; animationType = "flow"; break;
        case 'ba-psychology': accentColor = "violet"; animationType = "flow"; break;
        case 'ba-political-science': accentColor = "slate"; animationType = "grid"; break;
        case 'bpharm': accentColor = "emerald"; animationType = "molecular"; break;
        case 'jee-fresher': case 'jee-repeater': accentColor = "blue"; animationType = "grid"; break;
        case 'neet-fresher': case 'neet-repeater': accentColor = "teal"; animationType = "molecular"; break;
        case 'bcom': accentColor = "slate"; animationType = "grid"; break;
        case 'bba': accentColor = "emerald"; animationType = "grid"; break;
        case 'bsc-biology': accentColor = "green"; animationType = "molecular"; break;
        case 'ba-general': accentColor = "neutral"; animationType = "abstract"; break;
    }

    return {
        slug,
        title: title.replace(/(Mentark for|Graduates|Start of|End of|\(1\)|\(3\)|.docx)/gi, '').trim(),
        hero: { hookline: hookline.replace(/=====/g, '').trim(), intro },
        cards,
        theme: { accentColor, animationType },
        navigation: { startAnalysisRoute: `/diagnostic/${slug}` }
    };
}

const parsedCourses = parts.map(part => {
    const endLine = part.indexOf('===== END OF');
    const content = part.substring(0, endLine);
    const filenameLine = part.split('\n')[0].replace('.docx', '').trim();
    return parseCourse(content, filenameLine);
}).filter(c => c !== null);

fs.writeFileSync('src/data/course-insights.json', JSON.stringify(parsedCourses, null, 2));
console.log('Successfully wrote src/data/course-insights.json with ' + parsedCourses.length + ' courses.');
