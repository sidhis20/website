# Festivals of India — Static Site

This site lists six festivals (one per state). Clicking a card opens its image (hosted on Amazon S3) in a new tab.

## Files
- `index.html`
- `styles.css`
- `config.js`
- `script.js`

## Use
1. Open `index.html` in a browser.
2. Edit `config.js` and replace the sample `imageUrl` values with your S3 URLs.

Example in `config.js`:
```js
window.FESTIVALS = [
  { title: "Durga Puja", state: "West Bengal", imageUrl: "https://YOUR-BUCKET.s3.amazonaws.com/durga-puja.jpg" },
  { title: "Ganesh Chaturthi", state: "Maharashtra", imageUrl: "https://YOUR-BUCKET.s3.amazonaws.com/ganesh-chaturthi.jpg" },
  { title: "Pongal", state: "Tamil Nadu", imageUrl: "https://YOUR-BUCKET.s3.amazonaws.com/pongal.jpg" },
  { title: "Onam", state: "Kerala", imageUrl: "https://YOUR-BUCKET.s3.amazonaws.com/onam.jpg" },
  { title: "Bihu", state: "Assam", imageUrl: "https://YOUR-BUCKET.s3.amazonaws.com/bihu.jpg" },
  { title: "Hornbill Festival", state: "Nagaland", imageUrl: "https://YOUR-BUCKET.s3.amazonaws.com/hornbill.jpg" }
];
```

## S3 Setup (simple public demo)
1. Create S3 bucket (any region, ACLs disabled).
2. Disable "Block all public access" for demo (Permissions → Block public access).
3. Add bucket policy (replace bucket name):
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR-BUCKET/*"
    }
  ]
}
```
4. Upload images with correct `Content-Type` (image/jpeg or image/png).
5. Copy the object URL like `https://YOUR-BUCKET.s3.amazonaws.com/filename.jpg` and paste into `config.js`.

Tip: For production, prefer CloudFront + private bucket (OAC) instead of a public bucket.
