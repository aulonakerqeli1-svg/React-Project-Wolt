import React, { useState } from 'react'
import ReactMarkdown from "react-markdown";
import apiKey from "../config/ai"
import axios from 'axios';

function Recipe() {
    const [loading, setLoading] = useState(false)
    const [recipe, setRecipe] = useState()

    const handleAIRecipe = async event => {
        event.preventDefault()

        if (loading) return;

        const prompt = `Generate recipe for '${event.target.elements.recipe.value}'`

        setLoading(true)

        try {
            const response = await axios.post(
                "https://api.openai.com/v1/responses",
                {
                    model: "gpt-4.1-mini",
                    input: prompt
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${apiKey}`
                    }
                }
            )

            const text = response.data.output[0].content[0].text;
            setRecipe(text);
        } catch (error) {
            console.log(error)
        }

        setLoading(false)
    }


    return (
        <>
            <main className=" bg-linear-to-r to-cyan-500 from-blue-600 py-12">
                <div className="container mx-auto flex flex-col justify-center items-start gap-20">
                    <h1 className="text-4xl font-bold text-white">
                        Generate Recipe with AI
                    </h1>
                </div>
            </main>

            <section className="py-20">
                <div className="container mx-auto">
                    <form method="POST" onSubmit={handleAIRecipe}>
                        <div className="flex items-center gap-6">
                            <input id="recipe" type="text" name="recipe" placeholder='ex. Tiramisu, Chicken Basquaise, Chakchouka, ...' required className="block w-full px-4 py-2 text-gray-700 bg-white border border-gray-200 rounded-md dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300 focus:outline-none focus:ring" />
                            <button disabled={loading} type="submit" className="px-8 py-2.5 leading-5 text-white transition-colors duration-300 transform bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600">Generate</button>
                        </div>
                    </form>
                    {loading && <p className='mt-12'>Please wait... <br /> AI is generating your receipe 😊</p>}
                </div>
            </section>

            {
                recipe &&
                <section className="py-20">
                    <div className="container mx-auto">
                        <ReactMarkdown>{recipe}</ReactMarkdown>
                    </div>
                </section>
            }
        </>
    )
}

export default Recipe