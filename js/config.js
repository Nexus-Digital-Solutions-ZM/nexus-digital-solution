/* ============================================================
   NEXUS DIGITAL SOLUTIONS — shared site configuration
   Single source of truth for values used by more than one script.
   Loaded synchronously in <head> on pages that contain forms.
   ============================================================ */
window.NEXUS = {
  // Formspree endpoint used by BOTH the contact form and the consultation wizard.
  // Submissions are told apart by the hidden "form_type" field + subject line.
  formEndpoint: 'https://formspree.io/f/mkoynllz'
};
