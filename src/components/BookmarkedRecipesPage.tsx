import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchBookmarkedRecipes } from '../lib/supabase';
import { Recipe, BookmarkedRecipe } from '../types';
import RecipeGrid from './RecipeGrid';
import BoltBadge from './BoltBadge';
import { Heart, ArrowLeft } from 'lucide-react';

interface BookmarkedRecipesPageProps {
  setCurrentView: (view: 'pantryPal' | 'bookmarkedRecipes') => void;
}

const convertToRecipe = (bookmark: BookmarkedRecipe): Recipe => ({
  id: bookmark.recipe_id,
  title: bookmark.title,
  ingredients: bookmark.ingredients,
  instructions: bookmark.instructions,
  category: bookmark.category || '',
  similarityScore: bookmark.similarity_score,
  image: bookmark.image || '',
  isBookmarked: true,
});

const BookmarkedRecipesPage: React.FC<BookmarkedRecipesPageProps> = ({ setCurrentView }) => {
  const { user } = useAuth();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookmarks = async () => {
      if (!user?.id) return;
      setLoading(true);
      setError(null);
      const { data, error } = await fetchBookmarkedRecipes(user.id);
      if (error) {
        setError('Failed to fetch bookmarked recipes.');
        setRecipes([]);
      } else if (data) {
        setRecipes(data.map(convertToRecipe));
      }
      setLoading(false);
    };
    fetchBookmarks();
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-indigo-900 p-4 sm:p-6 lg:p-8 relative overflow-hidden">
      {/* Ambient Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-32 sm:w-48 md:w-96 h-32 sm:h-48 md:h-96 bg-emerald-500/8 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-28 sm:w-40 md:w-80 h-28 sm:h-40 md:h-80 bg-violet-500/8 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 sm:w-32 md:w-64 h-24 sm:h-32 md:h-64 bg-cyan-500/8 rounded-full blur-3xl animate-pulse delay-2000"></div>
        <div className="absolute top-1/3 right-1/3 w-28 sm:w-36 md:w-72 h-28 sm:h-36 md:h-72 bg-pink-500/6 rounded-full blur-3xl animate-pulse delay-3000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 sm:mb-8 gap-4">
          <button
            className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium transition-colors order-1 sm:order-none min-h-[44px] px-2"
            onClick={() => setCurrentView('pantryPal')}
            aria-label="Back to Pantry Pal"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-sm sm:text-base">Back to Pantry Pal</span>
          </button>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-center flex items-center justify-center text-white order-2 sm:order-none flex-1 sm:flex-none">
            <Heart className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-red-400 mr-2" />
            <span className="hidden sm:inline">Bookmarked Recipes</span>
            <span className="sm:hidden">Bookmarks</span>
          </h1>
          <div className="w-32 hidden sm:block" /> {/* Spacer for alignment */}
        </div>
        {error && <p className="text-center text-red-400 mb-4 text-sm sm:text-base px-4 break-words">{error}</p>}
        <RecipeGrid
          recipes={recipes}
          availableIngredients={[]}
          loading={loading}
          showResults={true}
          bookmarkedRecipeIds={recipes.map(r => r.id)}
        />
      </div>

      {/* Bolt.new Badge */}
      <BoltBadge />
    </div>
  );
};

export default BookmarkedRecipesPage;