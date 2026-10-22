const fs = require('fs');
const { execSync } = require('child_process');

console.log("Combining files...");
const part1 = fs.readFileSync('java_full_solutions.md', 'utf8');
const part2 = fs.readFileSync('java_41_70.md', 'utf8');
const part3 = fs.readFileSync('java_71_85.md', 'utf8');

fs.writeFileSync('java_complete_solutions.md', part1 + '\n' + part2 + '\n' + part3);

console.log("Generating PDF...");
try {
    execSync('npx md-to-pdf java_complete_solutions.md', { stdio: 'inherit' });
    console.log("PDF generated successfully!");
} catch (e) {
    console.error("Error generating PDF:", e.message);
}
