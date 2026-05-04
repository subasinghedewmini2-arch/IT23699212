const { test, expect } = require('@playwright/test');
const xlsx = require('xlsx');

test('Automated Excel Test Cases', async ({ page }) => {
    // 1. Read the Excel File
    const workbook = xlsx.readFile('IT23699212_Manual_Test_Cases.xlsx');
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);

    for (const row of data) {
        // 2. Filter for Negative cases
        if (row['TC ID'] && row['TC ID'].startsWith('Neg')) {
            
            await test.step(`Testing TC: ${row['TC ID']}`, async () => {
                await page.goto('https://www.pixelssuite.com/chat-translator');

                // 3. Fill Input from Excel
                await page.locator('textarea').fill(row['Input'].toString());

                // 4. Wait for the engine to translate
                await page.waitForTimeout(2000); 

                // 5. Verify Output against Excel
                const actual = await page.locator('#output-text').inputValue();
                expect(actual).toBe(row['Expected output']);
            });
        }
    }
});