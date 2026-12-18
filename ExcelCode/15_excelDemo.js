const ExcelJS = require('exceljs');

async function Exceltest(searchText,replaceText,filePath)
{

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await readExcel(worksheet,searchText);
    /*worksheet.eachRow((row,rowNumber) => //we can make function
    {
        row.eachCell((cell,colNumber)=>
        {
        //console.log(cell.value);
        if(cell.value ==='iphone')
        {
            console.log('Row Number: ' + rowNumber);
            output.row = rowNumber;
            console.log('Column Number: ' + colNumber);
            output.column = colNumber;
        
        }
        })
    
    })*/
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
Exceltest('Apple','iphone','C:\\Users\\S2184575\\Downloads\\download.xlsx'); //to forget to call the function it will not work

// another way to read excel file

/*const workbook = new ExcelJS.Workbook();
workbook.xlsx.readFile('C:\\Users\\S2184575\\Downloads\\download.xlsx').then(function()
{
const worksheet = workbook.getWorksheet('Sheet1');
worksheet.eachRow((row,rowNumber) =>
{
    row.eachCell((cell,colNumber)=>
    {
        console.log(cell.value);
    })
    
})

});*/