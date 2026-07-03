/**
 * Google Apps Script for Sherlock Holmes Grammar Test
 * This script receives data from the web app and logs it to the sheet.
 * 
 * SETUP:
 * 1. Open Google Sheet
 * 2. Extensions > Apps Script
 * 3. Paste this code and click Deploy > New Deployment
 * 4. Select "Web App", Execute as "Me", Access "Anyone"
 */

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  
  // Headers (Run this once manually to set up)
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Full Name", "Roll Number", "Date", "Score", "Questions Attempted", "Test Status", "Attempt Number"]);
  }

  try {
    const data = JSON.parse(e.postData.contents);
    
    // Append the student's data
    sheet.appendRow([
      new Date(),
      data.fullName,
      data.rollNumber,
      data.testDate,
      data.score,
      data.questionsAnswered,
      data.status,
      data.attemptNumber
    ]);

    return ContentService.createTextOutput("Success").setMimeType(ContentService.MimeType.TEXT);
  } catch (err) {
    return ContentService.createTextOutput("Error: " + err.message).setMimeType(ContentService.MimeType.TEXT);
  }
}

// Enable CORS
function doOptions(e) {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT);
}
