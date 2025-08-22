export interface Recipe {
    id: string;
    title: string;
    description: string;
    cookTime: number | null; // Cooking time in minutes
    prepTime: number | null
    ingredients: Ingredients[];  // Array of ingredients 
    instructions: Instructions[]; // Array of cooking instructions
    imageUrl?: string;      // Optional field for recipe image
    createdAt?: Date;       // Optional field for creation date
    updatedAt?: Date;       // Optional field for last update date
}

interface Ingredients {
    item: string,
    quantity: string | null,
    unit: string | null,
    ingredientOrder: number,
    foodIngredientId: string | null,
    foodPartId: string | null
}

interface Instructions {
    step: number,
    text: string,
    instructionOrder: number
}
