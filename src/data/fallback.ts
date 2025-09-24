export const initialDonateFiles = [
  {
    id: 'omori',
    size: 3232,
    name: "OMORI",
    type: "image/*",
    url: "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExb2lrd3U3ZDFlM3A3bnNwajI5MHpjemt2ZGNpZHV3djN1Y2doM3ZubyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xYGnFm4mVcMxYIVq3v/giphy.gif",
  },
]

export const fallbackEmoji = [{
  name: 'OMORI',
  path: initialDonateFiles[0].url,
  preview: initialDonateFiles[0].url,
  type: 'image/jpeg',
  size: 3434,
  binary: new Uint8Array(10)
}];

export const fallbackSound = [{
  name: 'OMORI',
  path: initialDonateFiles[0].url,
  preview: initialDonateFiles[0].url,
  type: 'image/jpeg',
  size: 3434,
  binary: new Uint8Array(10)
}];