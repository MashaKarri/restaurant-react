import { useNavigate } from "react-router-dom";

import { Card, Image, Title, Text, Button } from "./RecepieCart.styled.js";

export const RecepieCart = ({ recepie }) => {
  const navigate = useNavigate();

  return (
    <Card>
      <Image src={recepie.image} alt={recepie.title} />

      <Title>{recepie.title}</Title>

      <Text>{recepie.category}</Text>

      <Text>{recepie.cookingTime} min</Text>

      <Button onClick={() => navigate(`/recepie/${recepie.id}`)}>
        See More
      </Button>
    </Card>
  );
};
