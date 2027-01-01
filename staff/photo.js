{
  const fallback = document.getElementById('ilyes-photo')
  const photo = new Image(104, 104)
  photo.alt = ''
  photo.referrerPolicy = 'no-referrer'
  photo.onload = () => fallback.replaceWith(photo)
  photo.src = 'https://aimora-access.ahmelkholy.workers.dev/staff/ilyes-berredjem/photo'
}
