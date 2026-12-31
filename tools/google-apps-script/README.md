# Share-a-memory stories: Google Sheet setup

Stories sent through the website's **Share a memory** form are always emailed to
info.rbmemorialtrust@gmail.com. With this one-time setup, they are also saved to a Google
Sheet, and any story marked **Approved = Yes** appears on the Stories of Ratan Babu page.

## One-time setup (about 5 minutes)

Sign in to Google as **info.rbmemorialtrust@gmail.com**, then:

1. Go to sheets.google.com and create a blank spreadsheet. Name it **RB Memorial – Stories**.
2. In the sheet, open **Extensions → Apps Script**.
3. Delete everything in the editor, paste the whole of `stories.gs`, and click **Save**.
4. Click **Deploy → New deployment**. Click the gear next to "Select type" and choose **Web app**.
   - Description: `Stories`
   - Execute as: **Me (info.rbmemorialtrust@gmail.com)**
   - Who has access: **Anyone**
5. Click **Deploy**, then **Authorize access**, choose the Trust's account, and allow it.
   If Google shows "Google hasn't verified this app", click **Advanced → Go to … (unsafe)**.
   This warning appears because the script is your own and hasn't been reviewed by Google.
6. Copy the **Web app URL** (it ends in `/exec`) and paste it into `STORIES_API` in
   `js/config.js`.

A **Stories** tab with column headings is created automatically when the first story arrives.

## Reviewing a story

1. Open the sheet. Each new story is a row with **Approved = No**.
2. Correct the **Title** or **Story** cells if needed. Leave a blank line between paragraphs
   (in a cell, press Ctrl + Enter for a new line).
3. Set **Approved** to **Yes**. The story appears on the website the next time the
   Stories page is opened.

To remove a story from the site, set **Approved** back to **No**.

Phone numbers and email addresses stay in the sheet and are never shown on the website.

## If you change the script later

Use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**, so the
web-app URL stays the same.
