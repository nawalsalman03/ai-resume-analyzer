import React from 'react';

interface Suggestion {
  type: 'good' | 'improve';
  tip: string;
}
interface Props {
    feedback: Feedback;  // Add this interface
}
interface ATSProps {
  score: number;
  suggestions: Suggestion[];
}

const ATS: React.FC<ATSProps> = ({ score, suggestions }) => {
  // Determine the background color and icon based on score
  const getScoreDetails = () => {
    if (score > 69) {
      return {
        bg: 'from-green-100',
        icon: '/icons/ats-good.svg',
        status: 'Good',
        description: 'Your resume is well-optimized for ATS systems.'
      };
    } else if (score > 49) {
      return {
        bg: 'from-yellow-100',
        icon: '/icons/ats-warning.svg',
        status: 'Needs Improvement',
        description: 'Your resume could use some optimization for better ATS performance.'
      };
    } else {
      return {
        bg: 'from-red-100',
        icon: '/icons/ats-bad.svg',
        status: 'Needs Work',
        description: 'Your resume needs significant optimization for ATS systems.'
      };
    }
  };

  const { bg, icon, status, description } = getScoreDetails();

  return (
    <div className={`bg-gradient-to-br ${bg} to-white rounded-2xl shadow-md p-6`}>
      {/* Header Section */}
      <div className="flex items-center gap-4 mb-6">
        <img src={icon} alt="ATS Status" className="w-12 h-12" />
        <div>
          <h2 className="text-2xl font-bold">ATS Score - {score}/100</h2>
          <p className="text-gray-600">{status}</p>
        </div>
      </div>

      {/* Description Section */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-2">ATS Optimization</h3>
        <p className="text-gray-600">
          {description} The following suggestions can help improve your resume's performance in Applicant Tracking Systems.
        </p>
      </div>

      {/* Suggestions List */}
      <div className="space-y-4 mb-6">
        {suggestions.map((suggestion, index) => (
          <div key={index} className="flex items-start gap-3">
            <img 
              src={suggestion.type === 'good' ? '/icons/check.svg' : '/icons/warning.svg'} 
              alt={suggestion.type === 'good' ? 'Good' : 'Needs Improvement'} 
              className="w-5 h-5 mt-0.5 flex-shrink-0"
            />
            <p className="text-gray-700">{suggestion.tip}</p>
          </div>
        ))}
      </div>

      {/* Closing Line */}
      <p className="text-sm text-gray-500 italic">
        {score < 100 
          ? 'Implement these suggestions to improve your resume\'s ATS compatibility.'
          : 'Great job! Your resume is well-optimized for ATS systems.'
        }
      </p>
    </div>
  );
};
export default ATS;