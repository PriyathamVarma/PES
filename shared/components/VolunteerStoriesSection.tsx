"use client";

import { useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";

export type VolunteerStoryData = {
  _id: string;
  volunteerName: string;
  role?: string;
  videoId: string;
  description?: string;
};

interface Props {
  stories: VolunteerStoryData[];
}

function youtubeThumbnail(videoId: string) {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

function youtubeEmbed(videoId: string) {
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
}

export default function VolunteerStoriesSection({ stories }: Props) {
  const [activeId, setActiveId] = useState<string | null>(null);

  if (stories.length === 0) return null;

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Volunteer Experiences
          </h2>
          <div className="mt-3 mx-auto h-1 w-16 rounded-full bg-emerald-500" />
          <p className="mt-4 text-gray-500 max-w-xl mx-auto text-sm sm:text-base">
            Hear from our volunteers about their journey with Prakriti Environment Society.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stories.map((story) => (
            <button
              key={story._id}
              onClick={() => setActiveId(story.videoId)}
              className="group text-left rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              {/* Thumbnail */}
              <div className="relative w-full aspect-video bg-black overflow-hidden">
                <Image
                  src={youtubeThumbnail(story.videoId)}
                  alt={story.volunteerName}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Play overlay */}
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                  <span className="flex items-center justify-center w-14 h-14 rounded-full bg-white/90 shadow-lg">
                    <Play className="h-6 w-6 text-emerald-700 fill-emerald-700 ml-1" />
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 bg-white">
                <p className="font-semibold text-gray-900 text-sm">{story.volunteerName}</p>
                {story.role && (
                  <p className="text-xs text-emerald-600 font-medium mt-0.5">{story.role}</p>
                )}
                {story.description && (
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2">{story.description}</p>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setActiveId(null)}
        >
          <div
            className="relative w-full max-w-3xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={youtubeEmbed(activeId)}
              title="Volunteer story"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="w-full h-full rounded-xl"
            />
            <button
              onClick={() => setActiveId(null)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 flex items-center gap-1 text-sm"
            >
              <X className="h-5 w-5" /> Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
