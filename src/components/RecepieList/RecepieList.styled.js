import styled from "styled-components";

export const List = styled.ul`
  max-width: 1400px;
  margin: 40px auto;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 30px;
`;
