"use client";

import Link from "next/link";
import { useRef } from "react";

interface Announcement {
  _id: string;
  title: string;
  link?: string;
}

interface Props {
  items: Announcement[];
}

const ITEM_H = 52; // px — height of each row
const VISIBLE = 3; // rows visible at once

export default function NotificationsMarquee({ items }: Props) {
  const trackRef = useRef<HTMLUListElement>(null);

  function pause()  { if (trackRef.current) trackRef.current.style.animationPlayState = "paused";  }
  function resume() { if (trackRef.current) trackRef.current.style.animationPlayState = "running"; }

  if (items.length === 0) return null;

  // Duplicate so the loop is seamless (animation scrolls exactly -50%)
  const doubled = [...items, ...items];
  const containerH = ITEM_H * VISIBLE;
  const trackH     = ITEM_H * doubled.length;
  // Speed: slower for fewer items so it doesn't flash past
  const speed      = Math.max(6, items.length * 4);

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-md">
      {/* Header */}
      <div className="bg-[#1a2456] px-5 py-3 text-center">
        <h3 className="text-sm font-bold uppercase tracking-widest text-white">
          Notifications
        </h3>
      </div>

      {/* Scrolling window */}
      <div
        style={{ height: containerH }}
        className="relative overflow-hidden"
        onMouseEnter={pause}
        onMouseLeave={resume}
      >
        <ul
          ref={trackRef}
          style={{
            height: trackH,
            animation: `marquee-scroll ${speed}s linear infinite`,
          }}
          className="absolute inset-x-0 top-0 divide-y divide-stone-100"
        >
          {doubled.map((item, i) => (
            <li
              key={`${item._id}-${i}`}
              style={{ height: ITEM_H }}
              className="flex items-center px-4"
            >
              {item.link ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="line-clamp-2 text-sm leading-snug text-stone-700 hover:text-emerald-700"
                >
                  {item.title}
                </a>
              ) : (
                <Link
                  href="/notifications"
                  className="line-clamp-2 text-sm leading-snug text-stone-700 hover:text-emerald-700"
                >
                  {item.title}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <div className="bg-[#1a2456]">
        <Link
          href="/notifications"
          className="block py-2.5 text-center text-sm font-bold uppercase tracking-widest text-white hover:bg-white/10 transition"
        >
          Read More
        </Link>
      </div>
    </div>
  );
}
