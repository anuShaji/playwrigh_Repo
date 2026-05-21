
// Import the xlsx library
// This library is used to read and write Excel files
const XLSX = require('xlsx')

// Function to get data from a specific row and column
// Parameters:
// row    -> Excel row number (starting from 1)
// column -> Excel column number (starting from 1)
function getCellData(row, column) {

    // Read the Excel workbook/file
    // File path: TestData/ApplicationData.xlsx
    const workbook = XLSX.readFile('TestData/ApplicationData.xlsx')

    // Access the sheet named 'loginpage'
    // workbook.Sheets contains all sheets in the Excel file
    const sheet = workbook.Sheets['loginpage']  

    // Convert row and column numbers into Excel cell format
    // Example:
    // row = 1, column = 1  => A1
    // row = 2, column = 3  => C2
    //
    // encode_cell() uses zero-based indexing
    // so we subtract 1 from row and column
    const cellvalue = XLSX.utils.encode_cell({

        // Row index starts from 0 internally
        r: row - 1,

        // Column index starts from 0 internally
        c: column - 1
    })

    // Access the actual cell object from the sheet
    // Example: sheet['A1']
    const cell = sheet[cellvalue]

    // If cell exists, return the cell value
    // .v means the actual value stored inside the cell
    //
    // If cell does not exist, return undefined
    return cell ? cell.v : undefined
}

// Export the function
// So it can be used in another file
module.exports = { getCellData }

