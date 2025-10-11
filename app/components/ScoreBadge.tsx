import React from 'react';

interface ScoreBadgeProps {
    score: number;
}
interface Props {
    feedback: Feedback;  // Add this interface
}
const ScoreBadge: React.FC<ScoreBadgeProps> = ({ score }) => {
    // Determine badge color and text based on score
    const getBadgeStyles = () => {
        if (score > 70) {
            return {
                bg: 'bg-green-100',
                text: 'text-green-800',
                label: 'Strong'
            };
        } else if (score > 49) {
            return {
                bg: 'bg-yellow-100',
                text: 'text-yellow-800',
                label: 'Good Start'
            };
        } else {
            return {
                bg: 'bg-red-100',
                text: 'text-red-800',
                label: 'Needs Work'
            };
        }
    };

    const { bg, text, label } = getBadgeStyles();

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${bg} ${text}`}>
            {label}
        </span>
    );
};

export default ScoreBadge;