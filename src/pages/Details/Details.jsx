import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchRecepieById } from "../../api/api";

import {
  Wrapper,
  Image,
  Title,
  Description,
  Info,
  Ingredients,
  Ingredient,
  Button,
} from "./Details.styled.js";

export default function Details() {
  const { id } = useParams();
  const [recipe, setRecepie] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    async function getRecepies() {
      const data = await fetchRecepieById(id);
      setRecepie(data);
    }

    getRecepies();
  }, [id]);

  if (!recipe) {
    return <h2>Loading...</h2>;
  }

  return (
    <Wrapper>
      <Image src={recipe.image} alt={recipe.title} />

      <Title>{recipe.title}</Title>

      <Description>{recipe.description}</Description>

      <Info>Category: {recipe.category}</Info>

      <Info>Cooking time: {recipe.cookingTime} min</Info>

      <Info>⭐ {recipe.rating}</Info>

      <Ingredients>
        {recipe.ingredients.map((item) => (
          <Ingredient key={item}>{item}</Ingredient>
        ))}
      </Ingredients>

      <Button onClick={() => navigate("/")}>Back to Home</Button>
    </Wrapper>
  );
}
