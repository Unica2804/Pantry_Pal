import React, { useState } from 'react';
import {
  X,
  Tag,
  CheckCircle,
  AlertCircle,
  Target,
  Bookmark,
  BookmarkCheck,
} from 'lucide-react';
import { Recipe } from '../types';
import { getMissingIngredients } from '../utils/recipeUtils';

interface RecipeModalProps {
  recipe: Recipe;
  availableIngredients: string[];
  onClose: () => void;
  isBookmarked: boolean;
  onBookmarkToggle: (recipe: Recipe, isBookmarked: boolean) => void;
}

const RecipeModal: React.FC<RecipeModalProps> = ({
  recipe,
  availableIngredients,
  onClose,
  isBookmarked,
  onBookmarkToggle,
}) => {
  const [imageError, setImageError] = useState(false);
  const missingIngredients = getMissingIngredients(recipe, availableIngredients);

  const getSimilarityColor = (score: number) => {
    if (score >= 80) return 'text-green-400 bg-green-500/15 border-green-500/25';
    if (score >= 60) return 'text-yellow-400 bg-yellow-500/15 border-yellow-500/25';
    return 'text-red-400 bg-red-500/15 border-red-500/25';
  };

  const handleImageError = () => setImageError(true);

  const handleBookmarkClick = () => {
    onBookmarkToggle(recipe, isBookmarked);
  };

  const instructions = Array.isArray(recipe.instructions)
    ? recipe.instructions.filter(
        (step: string) =>
          step.trim() !== '' &&
          isNaN(Number(step.trim())) &&
          !/^STEP \d+$/i.test(step.trim())
      )
    : recipe.instructions
        .split('\r\n')
        .filter(
          (step: string) =>
            step.trim() !== '' &&
            isNaN(Number(step.trim())) &&
            !/^STEP \d+$/i.test(step.trim())
        );

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-stretch justify-center z-50 p-2 sm:p-4">
      <div className="bg-slate-800/70 backdrop-blur-md rounded-xl w-full max-w-6xl max-h-[95vh] sm:max-h-[90vh] overflow-y-auto border border-slate-700/50">
        <div className="sticky top-0 bg-slate-800/90 backdrop-blur-md border-b border-slate-700/50 px-3 sm:px-4 lg:px-6 py-3 sm:py-4 flex items-center justify-between gap-2 sm:gap-4 z-10 rounded-t-xl">
          <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white truncate flex-1 pr-2">
            {recipe.title}
          </h2>
          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            <button
              onClick={handleBookmarkClick}
              className={`p-1.5 sm:p-2 rounded-full transition-all duration-200 overflow-hidden min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center ${
                isBookmarked
                  ? 'bg-yellow-500/80 text-white hover:bg-yellow-600/80 shadow-lg shadow-yellow-500/20'
                  : 'bg-slate-700/40 text-slate-400 hover:bg-slate-600/40 hover:text-yellow-400'
              }`}
            >
              {isBookmarked ? <BookmarkCheck className="w-4 h-4 sm:w-5 sm:h-5" /> : <Bookmark className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 sm:p-2 rounded-full transition-colors text-slate-400 hover:bg-slate-700/40 hover:text-white overflow-hidden min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px] flex items-center justify-center"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>

        <div className="px-3 sm:px-4 lg:px-6 pb-4 sm:pb-6 pt-4 sm:pt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
            <div>
              {recipe.image && !imageError ? (
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  onError={handleImageError}
                  loading="lazy"
                  className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-lg"
                />
              ) : (
                <div className="w-full h-48 sm:h-56 md:h-64 bg-gradient-to-br from-slate-700/50 to-slate-800/50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Target className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 text-emerald-400 mx-auto mb-3" />
                    <p className="text-emerald-400 font-medium text-base sm:text-lg">{recipe.category}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3 sm:space-y-4">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-slate-400">
                <div className="flex items-center gap-1">
                  <Tag className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span>{recipe.category}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>{recipe.ingredients.length} ingredients</span>
                </div>
              </div>

              <div className="p-3 sm:p-4 bg-slate-700/30 rounded-lg border border-slate-600/40">
                <span
                  className={`inline-block px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium border ${getSimilarityColor(
                    recipe.similarityScore
                  )}`}
                >
                  {recipe.similarityScore}% Similarity Match
                </span>
                <p className="text-xs sm:text-sm text-slate-400 mt-2">
                  This recipe matches {recipe.similarityScore}% of your available ingredients.
                </p>
              </div>

              {isBookmarked && (
                <div className="p-2.5 sm:p-3 bg-yellow-500/15 border border-yellow-500/25 rounded-lg">
                  <div className="flex items-center gap-2 text-yellow-300">
                    <BookmarkCheck className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="text-xs sm:text-sm font-medium">Recipe Bookmarked</span>
                  </div>
                  <p className="text-xs text-yellow-400 mt-1">
                    This recipe has been saved to your bookmarks
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">Ingredients</h3>
              <ul className="space-y-1.5 sm:space-y-2">
                {recipe.ingredients.map((ingredient, index) => {
                  const hasIngredient = availableIngredients.some(
                    (available) =>
                      available.toLowerCase().includes(ingredient.toLowerCase()) ||
                      ingredient.toLowerCase().includes(available.toLowerCase())
                  );

                  return (
                    <li key={index} className="flex items-start gap-2">
                      {hasIngredient ? (
                        <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-green-400 flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`capitalize text-xs sm:text-sm leading-relaxed break-words ${
                          hasIngredient ? 'text-slate-300' : 'text-orange-400'
                        }`}
                      >
                        {ingredient}
                      </span>
                    </li>
                  );
                })}
              </ul>

              {missingIngredients.length > 0 && (
                <div className="mt-3 sm:mt-4 p-2.5 sm:p-3 bg-orange-500/15 border border-orange-500/25 rounded-lg">
                  <p className="font-medium text-orange-300 mb-1 text-sm">Missing Ingredients:</p>
                  <p className="text-xs sm:text-sm text-orange-400 break-words">{missingIngredients.join(', ')}</p>
                </div>
              )}
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">Instructions</h3>
              {instructions.length > 0 ? (
                <ol className="space-y-3 sm:space-y-4">
                  {instructions.map((instruction: string, index: number) => (
                    <li key={index} className="flex gap-3 sm:gap-4 items-start">
                      <span className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-sm sm:text-lg rounded-full flex items-center justify-center font-bold">
                        {index + 1}
                      </span>
                      <p className="text-slate-300 leading-relaxed text-xs sm:text-sm break-words">{instruction}</p>
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-slate-500 text-sm">No instructions available for this recipe.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;