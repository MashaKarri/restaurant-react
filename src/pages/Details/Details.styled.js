import styled from "styled-components";

export const Wrapper = styled.section`
  max-width: 900px;
  margin: 50px auto;
  padding: 30px;
  font-family: "Philosopher", sans-serif;
`;

export const Image = styled.img`
  width: 100%;
  border-radius: 8px;
  margin-bottom: 25px;
`;

export const Title = styled.h1`
  font-family: "Kotta One", serif;
  font-size: 42px;
  margin-bottom: 20px;
`;

export const Description = styled.p`
  font-size: 19px;
  line-height: 1.6;
  color: grey;
  margin-bottom: 20px;
`;

export const Info = styled.p`
  font-size: 19px;
  margin-bottom: 10px;
`;

export const Ingredients = styled.ul`
  margin: 30px 0;
  padding-left: 20px;
`;

export const Ingredient = styled.li`
  margin-bottom: 10px;
  font-size: 19px;
`;

export const Button = styled.button`
  padding: 14px 28px;
  border: none;
  border-radius: 10px;
  background: #ff7f50;
  color: white;
  font-family: "Philosopher", sans-serif;
  font-size: 17px;
  cursor: pointer;

  &:hover {
    background: #ff6230;
  }
`;
