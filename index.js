const xlsx = require("xlsx");
const fs = require("fs");

// Leer el archivo Excel
const workbook = xlsx.readFile("excel.xlsx");

// Obtener la primera hoja
const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];

// Convertir a JSON
const jsonData = xlsx.utils.sheet_to_json(sheet);

// Guardar como archivo JSON
fs.writeFileSync("archivo.json", JSON.stringify(jsonData, null, 4), "utf-8");

console.log("Conversión completada. Archivo guardado como archivo.json");
