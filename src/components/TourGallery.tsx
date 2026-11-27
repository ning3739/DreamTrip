import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Img } from './Img'

/** Main photo with a thumbnail strip, as on cheekykiwitravel.com tour pages. */
export function TourGallery({ images, alt }: { images: string[]; alt: string }) {
  const [index, setIndex] = useState(0)
  const current = images[index] ?? images[0]
  if (!current) return null
  return (
    <div className="tg">
      <div className="tg-main">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={current} className="tg-frame" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <Img src={current} alt={`${alt} ${index + 1}`} />
          </motion.div>
        </AnimatePresence>
        <span className="tg-count">
          {index + 1} / {images.length}
        </span>
      </div>
      <div className="tg-thumbs" role="tablist" aria-label={alt}>
        {images.map((src, i) => (
          <button key={src} type="button" role="tab" aria-selected={i === index} aria-label={`${alt} ${i + 1}`} onClick={() => setIndex(i)}>
            <Img src={src} alt="" />
          </button>
        ))}
      </div>
    </div>
  )
}
