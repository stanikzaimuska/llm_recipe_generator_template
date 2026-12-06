const express = require('express')
const router = express.Router()
const generateRecipe = require('../services/generate_recipe')


/// home page 
router.get('/', function(req, res, next){
    res.render('enter_ingredients')
})

router.post('/generate_recipe', function(req, res, next){
    let formData = req.body
     // "ingredients" matches the name="ingredients" in the form's textarea
    let userIngredients = formData.ingredients
    // Print what the user entered so we can check it in the terminal
    console.log('User entered:', userIngredients)

    // make a Gemini request
    // call the generate recipe function 
    
    // Ask the AI for a recipe. This takes time, so it returns a "promise".
    // .then() runs when the answer comes back.
    generateRecipe(userIngredients).then(recipeJSON => {
        // Show the recipe_result page and give it the data to fill in its blanks
    return res.render('recipe_result', {
        userIngredients: userIngredients,
        recipeJSON: recipeJSON
    })
    }).catch(err => {
        return next(err)
    })

})

module.exports = router // Make these routes available to server.js


