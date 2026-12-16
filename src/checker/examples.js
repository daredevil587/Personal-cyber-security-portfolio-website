// Invented emails. The addresses use reserved example domains or look-alikes.
export const examples = [
  {
    id: "paypal",
    label: "Fake PayPal alert",
    sender: "PayPal <security@paypa1.com>",
    subject: "Urgent: verify your account",
    body: "Your account has been limited. Verify your account immediately at http://paypal.com.secure-login.example/verify or it will be closed.",
    note: "Look at the sender again. The last letter of “paypal” is the number 1.",
  },
  {
    id: "document",
    label: "Link in disguise",
    sender: "Document Centre <share@files.example>",
    subject: "Document shared with you",
    body: "Please view the document and sign in to continue: https://google.com:443@evil.example/login",
    note: "Browsers treat everything before the @ as a username, so this “Google” link opens evil.example.",
  },
  {
    id: "google",
    label: "Real Google alert",
    sender: "Google <no-reply@accounts.google.com>",
    subject: "Security alert",
    body: "We noticed a new sign-in to your Google Account on a Windows device. If this was you, you don't need to do anything. https://myaccount.google.com/notifications",
    dmarcPass: true,
    note: "The wording looks suspicious, but the mail provider confirmed Google really sent it, so the score drops by 30.",
  },
  {
    id: "parcel",
    label: "A scam it misses",
    sender: "Royal Mail <info@parcel-fees.example>",
    subject: "Parcel held",
    body: "Your parcel is held. Pay the 1.99 fee to release your delivery: https://parcel-fees.example/pay",
    note: "This is a scam and the checker gets it wrong. Short, calm messages give it very little to go on.",
  },
];
