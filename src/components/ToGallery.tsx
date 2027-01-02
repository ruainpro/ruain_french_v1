import { Link } from 'react-router-dom'
import { Bi } from '../lib/i18n'

/** Back from a poster page to the page that holds every picture and PDF */
export default function ToGallery() {
  return <p className="mb-3 print:hidden"><Link to="/my/gallery" className="font-semibold text-fr-link hover:underline">❮ <Bi en="Pictures and PDFs" np="चित्र र PDF" /></Link></p>
}
