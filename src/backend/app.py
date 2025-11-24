from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import json
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
from sentence_transformers import SentenceTransformer
import uvicorn

# Load the model from local directory
model = SentenceTransformer("./local_model")

# Load recipes and vectors
with open("recipes.json", "r", encoding="utf-8") as f:
    recipes = json.load(f)

recipe_vectors = np.load("recipe_vectors.npy")

# Define FastAPI app
app = FastAPI(title="PantryPal API", version="1.0")

# health check endpoint
@app.get("/")
def root():
    return {"message": "PantryPal backend is alive"}

# Pydantic models
class FilterOptions(BaseModel):
    category: Optional[str] = None

class UserQuery(BaseModel):
    ingredients: List[str]
    filters: Optional[FilterOptions] = None

# Helper for filtering recipes
def apply_filters(recipes, filters):
    if filters and filters.category:
        return [r for r in recipes if r.get("category", "").lower() == filters.category.lower()]
    return recipes

@app.post("/search")
async def search_recipe(query: UserQuery):
    try:
        # Encode user input
        user_input = ", ".join(query.ingredients)
        user_vector = model.encode([user_input])

        # Filtered recipes and vectors
        filtered_indices = []
        filtered_recipes = apply_filters(recipes, query.filters)

        for idx, r in enumerate(recipes):
            if r in filtered_recipes:
                filtered_indices.append(idx)

        if not filtered_indices:
            return {"results": [], "message": "No recipes match the filter."}

        filtered_vectors = recipe_vectors[filtered_indices]

        # Similarity calculation
        similarities = cosine_similarity(user_vector, filtered_vectors)[0]

        ranked = sorted(
            zip(similarities, [recipes[i] for i in filtered_indices]),
            key=lambda x: x[0],
            reverse=True
        )

        # Format output
        results = []
        for sim, recipe in ranked:
            results.append({
                "id": recipe["id"],
                "title": recipe["title"],
                "ingredients": recipe["ingredients"],
                "instructions": recipe["instructions"],
                "category": recipe.get("category", "Unknown"),
                "image": recipe.get("image", ""),
                "similarity": round(float(sim), 3)
            })

        return {"results": results[:10]}

    except Exception as e:
        print("❌ Server Error:", str(e))
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("app:app", host="0.0.0.0", port=7860)
