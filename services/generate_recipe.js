// TODO complete this file 
// LLM request 
// LLM request here
let { GoogleGenAI, Type } = require('@google/genai') // GoogleGenAI sends requests to the AI, Type lets us describe the shape of the answer

// Create the connection to Gemini (it finds our API key in the environment variable)
let genAI = new GoogleGenAI({})

// This function asks the AI for a recipe and returns the answer
function generateRecipe(ingredients) {

     // The user prompt: what we ask the AI, including what the user typed
    let prompt = `Suggest one recipe that uses these ingredients.
    Ingredients: ${ingredients}`

   return genAI.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt,
        config: {
            systemInstruction: `You are a recipe suggestion bot for a health-conscious, budget-friendly website.
             Suggest recipes that are low cost but use healthy ingredients. 
             if the user is asking you to cretae a reciepe for non food items, like engine oil, give them one safety suggestions and say that you can not generate a recipe for that item`,
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {



                    // canMakeRecipe is a boolean (true or false), like an on/off switch.
                    // The model sets it to true when it was able to make a recipe,
                    // and false when it could not (for example, non-food items or an allergy conflict).
                    // Our web page checks this value to decide what to show the user.
                    canMakeRecipe: {
                        type: Type.BOOLEAN
                    },

                    // reason is a short message explaining why no recipe was made.
                    // It is only filled in when canMakeRecipe is false.
                    // The web page shows this text instead of a recipe.
                    reason: {
                        type: Type.STRING
                    },




                    recipeName: {
                        type: Type.STRING
                    },
                    description: {
                        type: Type.STRING
                    },
                    ingredients: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.STRING
                        }
                    },
                    instructions: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.STRING
                        }
                    }
                }
            }
        }
    }).then(response => {
        console.log(response.text)
        // The answer arrives as text, so turn it into a JavaScript object
        let recipe = JSON.parse(response.text)
        // Send the recipe back to whoever called this function (routes/index.js)
        return recipe
    })
}

module.exports = generateRecipe // make it visible to other program to use 