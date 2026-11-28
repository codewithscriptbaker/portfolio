import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

import { AnimatePresence, AnimationProps, motion, wrap } from "framer-motion";
import { BiSolidLeftArrow } from "react-icons/bi";

import { classNames } from "@/utility/classNames";

const variant: AnimationProps["variants"] = {
  enter: (direction: number) => {
    return {
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    };
  },
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => {
    return {
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    };
  },
};

const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

export type CoroselProps = {
  aspectRatio: number;
  images: string[];
  alt?: string;
  activeIndex?: number;
  onIndexChange?: Dispatch<SetStateAction<number>>;
};

export default function Corosel({
  aspectRatio = 1,
  images,
  alt = "Project screenshot",
  activeIndex,
  onIndexChange,
}: CoroselProps) {
  const [[page, direction], setPage] = useState([activeIndex ?? 0, 0]);

  const imageIndex = wrap(0, images.length, page);

  useEffect(() => {
    if (activeIndex === undefined) return;
    if (activeIndex === imageIndex) return;
    setPage([activeIndex, activeIndex > imageIndex ? 1 : -1]);
  }, [activeIndex, imageIndex]);

  const goTo = (nextIndex: number, nextDirection: number) => {
    const normalized = wrap(0, images.length, nextIndex);
    setPage([normalized, nextDirection]);
    onIndexChange?.(normalized);
  };

  const paginate = (newDirection: number) => {
    goTo(page + newDirection, newDirection);
  };

  return (
    <div
      className="relative w-full overflow-hidden bg-muted dark:bg-zinc-950"
      style={{ aspectRatio }}
    >
      <AnimatePresence initial={false} custom={direction}>
        <motion.img
          key={page}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain object-top"
          src={images[imageIndex]}
          alt={`${alt} (${imageIndex + 1} of ${images.length})`}
          custom={direction}
          variants={variant}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.2 },
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={(e, { offset, velocity }) => {
            const swipe = swipePower(offset.x, velocity.x);
            if (swipe < -swipeConfidenceThreshold) {
              paginate(1);
            } else if (swipe > swipeConfidenceThreshold) {
              paginate(-1);
            }
          }}
        />
      </AnimatePresence>
      <div className="absolute bottom-0 flex h-10 w-full items-center justify-center gap-2 bg-gradient-to-t from-background/80 to-transparent">
        <button
          type="button"
          aria-label="Previous image"
          onClick={() => paginate(-1)}
          className="hidden h-4 w-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:inline-block"
        >
          <BiSolidLeftArrow className="fill-zinc-700 dark:fill-zinc-400" />
        </button>
        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to image ${index + 1}`}
            onClick={() => goTo(index, index > imageIndex ? 1 : -1)}
            className={classNames(
              "h-2 w-2 rounded-full transition-colors",
              index === imageIndex
                ? "bg-accent"
                : "bg-zinc-400 hover:bg-zinc-500 dark:bg-zinc-500",
            )}
          />
        ))}
        <button
          type="button"
          aria-label="Next image"
          onClick={() => paginate(1)}
          className="hidden h-4 w-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:inline-block"
        >
          <BiSolidLeftArrow className="rotate-180 fill-zinc-700 dark:fill-zinc-400" />
        </button>
      </div>
    </div>
  );
}
