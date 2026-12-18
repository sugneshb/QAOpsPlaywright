import { test, expect } from '@playwright/test';
const ExcelJS = require('exceljs');

async function Exceltest(searchText,replaceText,filePath)
{

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(worksheet,searchText);
    const CellValue = worksheet.getCell(output.row,output.column); //row,column
    CellValue.value = replaceText;//replace the value of cell
    await workbook.xlsx.writeFile(filePath);
}
//making function to read excel file and return row and column number of the cell which we want to replace
async function readExcel(worksheet,searchText)
{
    const output = {row:-1,column:-1};
    await worksheet.eachRow((row,rowNumber) => //we can make function
    {
        row.eachCell((cell,colNumber)=>
        {
        //console.log(cell.value);
        if(cell.value === searchText)
        {
            console.log('Row Number: ' + rowNumber);
            output.row = rowNumber;
            console.log('Column Number: ' + colNumber);
            output.column = colNumber;
        
        }
        })
    
    })
    return output;
}
//Exceltest('Kivi','mama','C:\\Users\\S2184575\\Downloads\\download.xlsx'); //to forget to call the function it will not work

test('Upload download excel validation',async({page})=>{

    await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');
    await page.locator('h1').waitFor();
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    const download = await downloadPromise;

    const filePath = 'C:/Users/S2184575/Downloads/download.xlsx';
    await download.saveAs(filePath);
    await Exceltest('Kivi', 'mama', filePath);
    await page.locator('#fileinput').setInputFiles(filePath);
    //exact validation on Ui

})