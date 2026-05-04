const { test, expect } = require('@playwright/test');
const xlsx = require('xlsx');
const fs = require('fs');

test.describe('Singlish to Sinhala Transliteration Accuracy', () => {
    const excelFile = 'IT23699212_Manual_Test_Cases.xlsx';

    if (!fs.existsSync(excelFile)) {
        console.error(`Error: ${excelFile} not found in the root directory.`);
        return;
    }

    const workbook = xlsx.readFile(excelFile);
    const sheetName = workbook.SheetNames[0];
    const testData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    testData.forEach((row) => {
        if (row['TC ID'] && row['TC ID'].startsWith('Neg')) {
            test(`Testing ${row['TC ID']}: ${row['Input']}`, async ({ page }) => {
                await page.goto('https://www.pixelssuite.com/chat-translator');
                const inputArea = page.locator('textarea');
                await inputArea.fill(row['Input'].toString());
                await page.waitForTimeout(2000); 
                const outputArea = page.locator('#output-text');
                const actualOutput = await outputArea.inputValue();
                expect(actualOutput).toBe(row['Expected output']);
            });
        }
    });
});