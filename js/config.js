/* R.B Memorial Trust — Editable data: districts where the Trust works and verified impact figures. */
/* ===== EDIT THESE WITH THE TRUST'S REAL DATA ===== */
const ACTIVE_DISTRICTS = ["Lakhisarai"];
const IMPACT = {"Patients seen at the clinic":null,"Clinic days held":null,"Students supported":null,"Women supported":null,"Senior citizens supported":null,"Scholarships given":null,"Communities reached":null,"Volunteers involved":null,"Partner organisations":null};
/* ================================================= */

/* Contact form: enquiries are emailed to the Trust's inbox through Web3Forms (web3forms.com).
   The access key only lets the form send messages to that inbox; it is safe to publish. */
const ENQUIRY_EMAIL="info.rbmemorialtrust@gmail.com";
const ENQUIRY_ENDPOINT="https://api.web3forms.com/submit";
const ENQUIRY_KEY="7dd1b651-3d7e-4894-a50e-542ed6c8ea4d";

/* Share-a-memory form. Stories are emailed through Web3Forms (key above) and, once the Google
   Apps Script in tools/google-apps-script/ is set up, also saved to the Trust's Google Sheet.
   Paste the script's web-app URL here (ends in /exec). Leave empty to use email only. */
const STORIES_API="";
