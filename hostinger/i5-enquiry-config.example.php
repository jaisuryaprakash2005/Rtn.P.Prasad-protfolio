<?php
/**
 * Settings for the investor enquiry form on Hostinger.
 *
 * Copy this file to i5-enquiry-config.php and upload it ONE FOLDER ABOVE public_html,
 * i.e. /home/<user>/domains/i5prasad.com/i5-enquiry-config.php, so the web can never serve it.
 * Never commit the real file. Configure at least one delivery channel (email or webhook).
 */
return [
    // Email through Resend (https://resend.com)
    'RESEND_API_KEY' => 're_xxxxxxxxxxxxxxxxxxxxxxxx',
    // comma-separated recipients
    'IR_NOTIFY_TO' => 'you@example.com',
    // a sender on a domain verified in Resend; leave empty to send from onboarding@resend.dev,
    // which Resend only delivers to the address the Resend account was created with
    'IR_NOTIFY_FROM' => '',

    // Optional: webhook delivery (CRM, Google Apps Script → Sheet, Zapier, Make…)
    'IR_WEBHOOK_URL' => '',
    'IR_WEBHOOK_SECRET' => '',

    // Optional: Cloudflare Turnstile secret (pair it with VITE_TURNSTILE_SITE_KEY at build time)
    'TURNSTILE_SECRET_KEY' => '',

    // Optional: extra origins allowed to post; the site's own domain (with and without www) is always allowed
    'IR_ALLOWED_ORIGINS' => '',
];
