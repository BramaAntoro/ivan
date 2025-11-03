import { useState } from 'react';
import video1 from '../assets/videos/1761560868669.mp4';
import video2 from '../assets/videos/lv_0_20251029031829.mp4';
import video3 from '../assets/videos/VID-20250828-WA0042.mp4';
import video4 from '../assets/videos/VID-20250923-WA0071(1).mp4';
import video5 from '../assets/videos/VID-20250929-WA0065.mp4';
import video6 from '../assets/videos/VID-20250929-WA0069.mp4';
import video7 from '../assets/videos/VID-20251005-WA0077.mp4';
import video8 from '../assets/videos/VID-20251007-WA0040.mp4';
import video9 from '../assets/videos/VID-20251007-WA0041.mp4';
import video10 from '../assets/videos/VID-20251013-WA0014.mp4';
import video11 from '../assets/videos/VID-20251023-WA0016.mp4';
import video12 from '../assets/videos/VID-20251023-WA0017.mp4';
import video13 from '../assets/videos/VID-20251101-WA0000.mp4';

const portfolioItems = [
  { title: 'Video 1', videoUrl: video1, type: 'video' },
  { title: 'Video 2', videoUrl: video2, type: 'video' },
  { title: 'Video 3', videoUrl: video3, type: 'video' },
  { title: 'Video 4', videoUrl: video4, type: 'video' },
  { title: 'Video 5', videoUrl: video5, type: 'video' },
  { title: 'Video 6', videoUrl: video6, type: 'video' },
  { title: 'Video 7', videoUrl: video7, type: 'video' },
  { title: 'Video 8', videoUrl: video8, type: 'video' },
  { title: 'Video 9', videoUrl: video9, type: 'video' },
  { title: 'Video 10', videoUrl: video10, type: 'video' },
  { title: 'Video 11', videoUrl: video11, type: 'video' },
  { title: 'Video 12', videoUrl: video12, type: 'video' },
  { title: 'Video 13', videoUrl: video13, type: 'video' },
];

const VIDEOS_PER_PAGE = 4;

export const Portfolio = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(portfolioItems.length / VIDEOS_PER_PAGE);

  const handleNextPage = () => {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
  };

  const handlePrevPage = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  };

  const startIndex = (currentPage - 1) * VIDEOS_PER_PAGE;
  const selectedVideos = portfolioItems.slice(startIndex, startIndex + VIDEOS_PER_PAGE);

  return (
    <section id="portfolio" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Portofolio</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {selectedVideos.map((item, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden group">
              <video src={item.videoUrl} controls className="w-full"/>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-8">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className="px-4 py-2 mr-2 rounded-full font-semibold bg-gray-200 text-gray-700 disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="px-4 py-2 ml-2 rounded-full font-semibold bg-gray-200 text-gray-700 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
};