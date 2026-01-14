function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
      .setTitle('IT Service Satisfaction Survey')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// ฟังก์ชันดึงรายชื่อหน่วยงานมาแสดงใน Dropdown
function getDepartments() {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('Settings');
    const lastRow = sheet.getLastRow();
    if (lastRow === 0) return ["ไม่มีข้อมูลหน่วยงาน"];
    
    const data = sheet.getRange(1, 1, lastRow, 1).getValues();
    return data.map(r => r[0]).filter(r => r !== "");
  } catch (e) {
    return ["เกิดข้อผิดพลาดในการโหลด"];
  }
}

// ฟังก์ชันบันทึกข้อมูลเมื่อกดปุ่มจรวด
function doPost(formData) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName('Data');
    
    sheet.appendRow([
      new Date(),
      formData.department,
      formData.q1,
      formData.q2,
      formData.q3,
      formData.comment
    ]);
    
    return "Success";
  } catch (e) {
    return "Error: " + e.toString();
  }
}