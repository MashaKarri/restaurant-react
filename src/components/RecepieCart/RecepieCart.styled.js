import styled from "styled-components";

export const Card = styled.li`
  list-style: none;
  font-family: "Philosopher", sans-serif;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
  transition: 0.3s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  }
`;

export const Image = styled.img`
  width: 100%;
  height: 280px;
  object-fit: cover;
`;

export const Title = styled.h2`
  font-family: "Kotta One", serif;
  font-size: 22px;
  margin: 20px;
`;

export const Text = styled.p`
  margin: 0 20px 12px;
  color: grey;
  font-size: 18px;
`;

export const Button = styled.button`
  margin: 20px;
  padding: 12px 20px;
  border: none;
  border-radius: 10px;
  background: #ff7f50;
  font-family: "Philosopher", sans-serif;
  font-size: 16px;
  color: white;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background: #ff6230;
  }
`;
