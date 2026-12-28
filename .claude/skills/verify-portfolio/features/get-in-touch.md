# Get in touch

Every page ends with an email address that can be copied, the resume and the profile links.

## Sub-features

- `touch-copy` copies the email address and says so.
- `touch-resume` opens the resume as a PDF.
- `touch-profiles` links to LinkedIn and GitHub.

## How to get to it (user POV)

- Choose `Contact` in the header of the home page, or scroll to the bottom of any page.
- Choose `Read my resume` at the top of the home page.

## Driving it with control.mjs

- **Copy.** Run `$C open /`, `$C click button "Copy email"`, `$C see "Copied"`, `$C clipboard` and `$C shot get-in-touch/copied`. The clipboard has the address that the page shows.
- **Resume.** Run `$C link "Resume"` and `$C link "Read my resume"`. `status` is `200`, `type` is `application/pdf` and `opens` is `new tab`.
- **Profiles.** Run `$C link "LinkedIn"` and `$C link "GitHub"`. Each `href` is the right profile.
- **Other pages.** Run `$C open /playground`, `$C link "Resume"`, `$C scroll-to button "Copy email"` and `$C shot get-in-touch/playground`.

## Gotchas

- `Copied` changes back to `Copy email` after about two seconds.
- `link` doesn't open other sites, so it can't tell whether a profile page still exists.
- What the PDF says isn't checked. Open `public/resume.pdf` to read it.
