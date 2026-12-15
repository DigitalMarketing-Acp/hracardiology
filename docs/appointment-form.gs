/**
 * Google Apps Script: receives the HRA website appointment form and emails it to the practice inbox.
 * Deploy as: Web app, Execute as "Me", Who has access "Anyone".
 */
var TO = "alignedcardiomarketing@gmail.com";

function esc(s) {
  return String(s == null ? "" : s)
    .slice(0, 600)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ success: ok })).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d._honey) return reply(true); // bot caught by the hidden field: pretend success
    if (!d.firstName || !d.lastName || !d.email || !d.phone) return reply(false);

    var html =
      "<h3>New appointment request</h3>" +
      "<table cellpadding='6' style='border-collapse:collapse;font-family:Arial,sans-serif'>" +
      "<tr><td><b>Name</b></td><td>" + esc(d.firstName) + " " + esc(d.lastName) + "</td></tr>" +
      "<tr><td><b>Email</b></td><td>" + esc(d.email) + "</td></tr>" +
      "<tr><td><b>Phone</b></td><td>" + esc(d.phone) + "</td></tr>" +
      "<tr><td><b>Message</b></td><td>" + esc(d.message) + "</td></tr>" +
      "</table>" +
      "<p style='color:#666'>Sent from the Heart Rhythm Associates website form.</p>";

    MailApp.sendEmail({
      to: TO,
      replyTo: String(d.email).slice(0, 200),
      subject: "HRA website: new appointment request",
      htmlBody: html,
    });
    return reply(true);
  } catch (err) {
    return reply(false);
  }
}
