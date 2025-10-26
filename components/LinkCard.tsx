
import React from 'react';
import { ExternalLinkIcon } from './icons';

interface LinkCardProps {
  name: string;
  url: string;
  description: string;
}

export const LinkCard: React.FC<LinkCardProps> = ({ name, url, description }) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block p-6 bg-gray-800/50 border border-gray-700 rounded-lg shadow-lg transition-all duration-300 hover:bg-gray-800 hover:border-blue-500 hover:shadow-blue-500/20 transform hover:-translate-y-1"
    >
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-xl font-semibold text-gray-50 group-hover:text-blue-400 transition-colors duration-300">{name}</h2>
        <ExternalLinkIcon className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors duration-300" />
      </div>
      <p className="text-gray-400 leading-relaxed">{description}</p>
    </a>
  );
};
