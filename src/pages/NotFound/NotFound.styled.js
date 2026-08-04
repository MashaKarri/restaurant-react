import styled from "styled-components";
import { Link } from "react-router-dom";

export const Wrapper = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

export const Title = styled.h1`
font-family: "Kotta One", serif;
  font-size: 80px;
  margin-bottom: 20px;
`;

export const StyledLink = styled(Link)`
  margin-top: 20px;
  padding: 12px 24px;
  background: #ff7f50;
  font-family: "Philosopher", sans-serif;
  color: white;
  text-decoration: none;
  border-radius: 10px;

  &:hover {
    background: #ff6230;
  }
`;
